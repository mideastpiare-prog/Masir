package app.masir.mobile;

import android.content.Intent;

import androidx.core.content.ContextCompat;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONObject;

import java.util.ArrayList;

@CapacitorPlugin(name = "Player")
public class PlayerPlugin extends Plugin {
    @Override
    public void load() {
        PlayerService.listener = event -> notifyListeners("player", state(event));
    }

    private JSObject state(String event) {
        PlayerService s = PlayerService.instance;
        JSObject r = new JSObject();
        r.put("event", event);
        r.put("url", s == null ? "" : s.url());
        r.put("playing", s != null && s.playing());
        r.put("position", s == null ? 0 : s.position() / 1000.0);
        r.put("duration", s == null ? 0 : s.duration() / 1000.0);
        return r;
    }

    private ArrayList<PlayerService.Track> tracks(PluginCall call) {
        ArrayList<PlayerService.Track> list = new ArrayList<>();
        JSArray a = call.getArray("items", new JSArray());
        for (int i = 0; i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            if (o != null) list.add(new PlayerService.Track(o.optString("url"), o.optString("title"), o.optString("by")));
        }
        return list;
    }

    private void main(PluginCall call, Runnable r) {
        getActivity().runOnUiThread(() -> {
            r.run();
            call.resolve();
        });
    }

    @PluginMethod
    public void play(PluginCall call) {
        main(call, () -> {
            PlayerService.queue = tracks(call);
            PlayerService.index = call.getInt("index", 0);
            ContextCompat.startForegroundService(getContext(),
                    new Intent(getContext(), PlayerService.class).setAction("load"));
        });
    }

    /* فهرست تازه، بدون قطع صوت فعلی */
    @PluginMethod
    public void queue(PluginCall call) {
        main(call, () -> {
            PlayerService s = PlayerService.instance;
            if (s == null) return;
            String now = s.url();
            ArrayList<PlayerService.Track> list = tracks(call);
            for (int i = 0; i < list.size(); i++) {
                if (list.get(i).url.equals(now)) {
                    PlayerService.queue = list;
                    PlayerService.index = i;
                    return;
                }
            }
        });
    }

    @PluginMethod
    public void control(PluginCall call) {
        main(call, () -> {
            PlayerService.loop = call.getBoolean("loop", PlayerService.loop);
            PlayerService.muted = call.getBoolean("muted", PlayerService.muted);
            PlayerService s = PlayerService.instance;
            if (s == null) return;
            s.volume();
            String a = call.getString("action", "");
            if (a.equals("pause")) s.pause();
            else if (a.equals("resume")) s.resume();
            else if (a.equals("seek")) s.seek((int) (call.getDouble("position", 0.0) * 1000));
        });
    }

    @PluginMethod
    public void state(PluginCall call) {
        getActivity().runOnUiThread(() -> call.resolve(state("state")));
    }
}
