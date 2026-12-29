package app.masir.mobile;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/* صوت‌های ذخیره‌شده برای پخش آفلاین، حداکثر ۱۰۰ مگابایت؛ قدیمی‌ترها حذف می‌شوند */
@CapacitorPlugin(name = "Offline")
public class OfflinePlugin extends Plugin {
    private static final long MAX = 100L * 1024 * 1024;
    private final ExecutorService queue = Executors.newSingleThreadExecutor();

    private File dir() {
        File d = new File(getContext().getFilesDir(), "fav");
        d.mkdirs();
        return d;
    }

    private static String name(String id) throws Exception {
        StringBuilder s = new StringBuilder();
        for (byte b : MessageDigest.getInstance("MD5").digest(id.getBytes("UTF-8"))) s.append(String.format("%02x", b & 0xff));
        return s + ".mp3";
    }

    @PluginMethod
    public void save(PluginCall call) {
        queue.execute(() -> {
            File part = new File(dir(), "download.part");
            HttpURLConnection c = null;
            try {
                File out = new File(dir(), name(call.getString("id")));
                c = (HttpURLConnection) new URL(call.getString("url")).openConnection();
                c.setUseCaches(false);
                c.setConnectTimeout(20000);
                c.setReadTimeout(30000);
                if (c.getResponseCode() != 200) throw new Exception("HTTP " + c.getResponseCode());
                long total = 0;
                try (InputStream in = c.getInputStream(); OutputStream os = new FileOutputStream(part)) {
                    byte[] buf = new byte[32768];
                    for (int n; (n = in.read(buf)) > 0; ) {
                        total += n;
                        if (total > MAX) throw new Exception("too big");
                        os.write(buf, 0, n);
                    }
                }
                if (!part.renameTo(out)) throw new Exception("rename failed");

                JSArray removed = new JSArray();
                File[] files = dir().listFiles((d, f) -> f.endsWith(".mp3"));
                Arrays.sort(files, (a, b) -> Long.compare(a.lastModified(), b.lastModified()));
                long size = 0;
                for (File f : files) size += f.length();
                for (File f : files) {
                    if (size <= MAX) break;
                    if (f.equals(out)) continue;
                    long len = f.length();
                    if (f.delete()) { size -= len; removed.put(f.getAbsolutePath()); }
                }
                JSObject r = new JSObject();
                r.put("path", out.getAbsolutePath());
                r.put("removed", removed);
                call.resolve(r);
            } catch (Exception e) {
                call.reject(e.getMessage());
            } finally {
                part.delete();
                if (c != null) c.disconnect();
            }
        });
    }

    @PluginMethod
    public void remove(PluginCall call) {
        queue.execute(() -> {
            try { new File(dir(), name(call.getString("id"))).delete(); call.resolve(); }
            catch (Exception e) { call.reject(e.getMessage()); }
        });
    }
}
