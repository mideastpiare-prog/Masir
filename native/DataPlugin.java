package app.masir.mobile;

import android.app.usage.NetworkStats;
import android.app.usage.NetworkStatsManager;
import android.content.Context;
import android.net.ConnectivityManager;
import android.os.Process;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/* مصرف اینترنت خود برنامه از آمار اندروید (برای برنامه‌ی خود مجوز نمی‌خواهد) */
@CapacitorPlugin(name = "DataUsage")
public class DataPlugin extends Plugin {
    private long sum(int type, long from, long to) throws Exception {
        NetworkStatsManager m = (NetworkStatsManager) getContext().getSystemService(Context.NETWORK_STATS_SERVICE);
        NetworkStats s = m.queryDetailsForUid(type, null, from, to, Process.myUid());
        NetworkStats.Bucket b = new NetworkStats.Bucket();
        long total = 0;
        while (s.hasNextBucket()) {
            s.getNextBucket(b);
            total += b.getRxBytes() + b.getTxBytes();
        }
        s.close();
        return total;
    }

    @PluginMethod
    public void usage(PluginCall call) {
        new Thread(() -> {
            try {
                long now = System.currentTimeMillis();
                java.util.Calendar c = java.util.Calendar.getInstance();
                c.set(java.util.Calendar.HOUR_OF_DAY, 0);
                c.set(java.util.Calendar.MINUTE, 0);
                c.set(java.util.Calendar.SECOND, 0);
                c.set(java.util.Calendar.MILLISECOND, 0);
                long[] from = {c.getTimeInMillis(), now - 7L * 86400000, now - 30L * 86400000};
                String[] keys = {"day", "week", "month"};
                JSObject r = new JSObject();
                for (int i = 0; i < 3; i++) {
                    r.put(keys[i] + "Wifi", sum(ConnectivityManager.TYPE_WIFI, from[i], now + 3600000));
                    r.put(keys[i] + "Mobile", sum(ConnectivityManager.TYPE_MOBILE, from[i], now + 3600000));
                }
                call.resolve(r);
            } catch (Exception e) {
                call.reject(e.getMessage());
            }
        }).start();
    }
}
