package app.masir.mobile;

import android.app.DownloadManager;
import android.content.Context;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Downloader")
public class DownloaderPlugin extends Plugin {
    @PluginMethod
    public void save(PluginCall call) {
        try {
            String name = call.getString("name", "masir.mp3");
            DownloadManager.Request r = new DownloadManager.Request(Uri.parse(call.getString("url")));
            r.setTitle(name);
            r.setMimeType("audio/mpeg");
            r.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            if (Build.VERSION.SDK_INT >= 29) r.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, "Masir/" + name);
            else r.setDestinationInExternalFilesDir(getContext(), Environment.DIRECTORY_MUSIC, name);
            ((DownloadManager) getContext().getSystemService(Context.DOWNLOAD_SERVICE)).enqueue(r);
            call.resolve();
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }
}
