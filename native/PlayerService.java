package app.masir.mobile;

import android.app.*;
import android.content.*;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.media.*;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.net.Uri;
import android.os.*;

import java.util.ArrayList;

/* پخش صوت در پس‌زمینه، با کنترل از نوتیفیکیشن */
public class PlayerService extends Service {
    public static class Track {
        final String url, title, by;
        Track(String u, String t, String b) { url = u; title = t; by = b; }
    }
    public interface Listener { void onState(String event); }

    static ArrayList<Track> queue = new ArrayList<>();
    static int index = 0;
    static boolean loop, muted;
    static PlayerService instance;
    static Listener listener;

    private MediaPlayer mp;
    private MediaSession session;
    private Bitmap cover;
    private AudioManager audio;
    private AudioFocusRequest focus;
    private boolean ready, wantPlay, resumeAfterFocus;
    private final Handler handler = new Handler(Looper.getMainLooper());

    private final Runnable tick = new Runnable() {
        public void run() {
            if (playing()) emit("time");
            handler.postDelayed(this, 500);
        }
    };

    private final BroadcastReceiver noisy = new BroadcastReceiver() {
        public void onReceive(Context c, Intent i) { pause(); }
    };

    private final AudioManager.OnAudioFocusChangeListener onFocus = change -> {
        if (change == AudioManager.AUDIOFOCUS_GAIN) {
            if (resumeAfterFocus) resume();
        } else {
            boolean was = wantPlay;
            pause();
            resumeAfterFocus = was && change != AudioManager.AUDIOFOCUS_LOSS;
        }
    };

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
        cover = BitmapFactory.decodeResource(getResources(), R.drawable.masir_cover);
        audio = (AudioManager) getSystemService(AUDIO_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel("player", "پخش صوت", NotificationManager.IMPORTANCE_LOW);
            getSystemService(NotificationManager.class).createNotificationChannel(ch);
        }
        session = new MediaSession(this, "masir");
        session.setCallback(new MediaSession.Callback() {
            @Override public void onPlay() { resume(); }
            @Override public void onPause() { pause(); }
            @Override public void onSkipToNext() { skip(1); }
            @Override public void onSkipToPrevious() { skip(-1); }
            @Override public void onSeekTo(long pos) { seek((int) pos); }
            @Override public void onStop() { quit(); }
            @Override public void onCustomAction(String a, Bundle e) { quit(); }
        });
        session.setActive(true);
        registerReceiver(noisy, new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY));
        handler.post(tick);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        show();
        String a = intent == null ? null : intent.getAction();
        if ("load".equals(a)) load(index);
        else if ("toggle".equals(a)) { if (wantPlay) pause(); else resume(); }
        else if ("next".equals(a)) skip(1);
        else if ("prev".equals(a)) skip(-1);
        else if ("quit".equals(a)) quit();
        return START_NOT_STICKY;
    }

    private Track track() {
        return index >= 0 && index < queue.size() ? queue.get(index) : null;
    }

    boolean playing() { return mp != null && ready && mp.isPlaying(); }
    int position() { return mp != null && ready ? mp.getCurrentPosition() : 0; }
    int duration() { return mp != null && ready ? Math.max(0, mp.getDuration()) : 0; }
    String url() { Track t = track(); return t == null ? "" : t.url; }

    void load(int i) {
        if (i < 0 || i >= queue.size()) return;
        index = i;
        release();
        wantPlay = true;
        Track t = track();
        mp = new MediaPlayer();
        mp.setAudioAttributes(new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_MEDIA)
                .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build());
        mp.setWakeMode(getApplicationContext(), PowerManager.PARTIAL_WAKE_LOCK);
        mp.setOnPreparedListener(p -> {
            ready = true;
            volume();
            if (wantPlay) resume(); else update("pause");
        });
        mp.setOnCompletionListener(p -> {
            if (loop) { p.seekTo(0); p.start(); update("play"); }
            else if (index + 1 < queue.size()) load(index + 1);
            else { wantPlay = false; update("ended"); }
        });
        mp.setOnErrorListener((p, what, extra) -> {
            wantPlay = false;
            ready = false;
            update("error");
            return true;
        });
        emit("track");
        update("waiting");
        try {
            mp.setDataSource(this, Uri.parse(t.url));
            mp.prepareAsync();
        } catch (Exception e) {
            wantPlay = false;
            update("error");
        }
    }

    private boolean takeFocus() {
        if (Build.VERSION.SDK_INT >= 26) {
            if (focus == null) focus = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                    .setOnAudioFocusChangeListener(onFocus, handler).build();
            return audio.requestAudioFocus(focus) == AudioManager.AUDIOFOCUS_REQUEST_GRANTED;
        }
        return audio.requestAudioFocus(onFocus, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN)
                == AudioManager.AUDIOFOCUS_REQUEST_GRANTED;
    }

    void resume() {
        wantPlay = true;
        resumeAfterFocus = false;
        if (mp == null) { load(index); return; }
        if (!ready || !takeFocus()) return;
        mp.start();
        update("play");
    }

    void pause() {
        wantPlay = false;
        resumeAfterFocus = false;
        if (playing()) mp.pause();
        update("pause");
    }

    void seek(int ms) {
        if (mp != null && ready) { mp.seekTo(ms); update("time"); }
    }

    void skip(int d) {
        int i = index + d;
        if (i >= 0 && i < queue.size()) load(i);
    }

    void volume() {
        if (mp != null) mp.setVolume(muted ? 0 : 1, muted ? 0 : 1);
    }

    private void emit(String event) {
        if (listener != null) listener.onState(event);
    }

    private void update(String event) {
        Track t = track();
        if (t != null) {
            session.setMetadata(new MediaMetadata.Builder()
                    .putString(MediaMetadata.METADATA_KEY_TITLE, t.title)
                    .putString(MediaMetadata.METADATA_KEY_ARTIST, t.by.isEmpty() ? "مسیر" : t.by)
                    .putBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART, cover)
                    .putLong(MediaMetadata.METADATA_KEY_DURATION, duration()).build());
        }
        session.setPlaybackState(new PlaybackState.Builder()
                .setActions(PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_PLAY_PAUSE
                        | PlaybackState.ACTION_SKIP_TO_NEXT | PlaybackState.ACTION_SKIP_TO_PREVIOUS
                        | PlaybackState.ACTION_SEEK_TO | PlaybackState.ACTION_STOP)
                .addCustomAction("quit", "بستن", R.drawable.ic_p_close)
                .setState(playing() ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED, position(), 1f)
                .build());
        show();
        emit(event);
    }

    private Notification.Action action(int icon, String label, String a) {
        PendingIntent p = PendingIntent.getService(this, a.hashCode(),
                new Intent(this, PlayerService.class).setAction(a),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Action.Builder(icon, label, p).build();
    }

    private void show() {
        Track t = track();
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(this, "player") : new Notification.Builder(this);
        b.setSmallIcon(R.drawable.ic_stat_masir)
                .setContentTitle(t == null ? "مسیر" : t.title)
                .setContentText(t == null || t.by.isEmpty() ? "مسیر" : t.by)
                .setLargeIcon(cover)
                .setColor(0xFF04584A)
                .setShowWhen(false)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setOngoing(wantPlay)
                .setOnlyAlertOnce(true)
                .setContentIntent(PendingIntent.getActivity(this, 0,
                        new Intent(this, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),
                        PendingIntent.FLAG_IMMUTABLE))
                .addAction(action(R.drawable.ic_p_prev, "قبلی", "prev"))
                .addAction(action(wantPlay ? R.drawable.ic_p_pause : R.drawable.ic_p_play,
                        wantPlay ? "توقف" : "پخش", "toggle"))
                .addAction(action(R.drawable.ic_p_next, "بعدی", "next"))
                .addAction(action(R.drawable.ic_p_close, "بستن", "quit"))
                .setStyle(new Notification.MediaStyle()
                        .setMediaSession(session.getSessionToken())
                        .setShowActionsInCompactView(0, 1, 2));
        if (Build.VERSION.SDK_INT >= 26) b.setColorized(true);
        startForeground(41, b.build());
    }

    private void release() {
        ready = false;
        if (mp != null) { mp.release(); mp = null; }
    }

    void quit() {
        wantPlay = false;
        release();
        emit("pause");
        stopForeground(true);
        stopSelf();
    }

    @Override
    public void onTaskRemoved(Intent root) {
        if (!wantPlay) quit();
    }

    @Override
    public void onDestroy() {
        handler.removeCallbacks(tick);
        unregisterReceiver(noisy);
        release();
        session.release();
        instance = null;
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) { return null; }
}
