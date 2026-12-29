package app.masir.mobile;

import android.graphics.Color;
import android.view.Window;

import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Bars")
public class BarsPlugin extends Plugin {
    private boolean saved, lightStatus, lightNav;
    private int status, nav;
    private boolean kept, oldLightStatus, oldLightNav;
    private int oldStatus, oldNav;
    private android.graphics.drawable.Drawable oldBack;

    /* رنگ نوارهای گوشی در صفحه‌ی قرآن، هماهنگ با خود صفحه */
    @PluginMethod
    public void reader(PluginCall call) {
        final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(() -> {
            Window w = getActivity().getWindow();
            WindowInsetsControllerCompat c = WindowCompat.getInsetsController(w, w.getDecorView());
            if (on) {
                if (!kept) {
                    kept = true;
                    oldStatus = w.getStatusBarColor();
                    oldNav = w.getNavigationBarColor();
                    oldLightStatus = c.isAppearanceLightStatusBars();
                    oldLightNav = c.isAppearanceLightNavigationBars();
                    oldBack = w.getDecorView().getBackground();
                }
                int blue = Color.parseColor("#3B5998");
                w.setStatusBarColor(blue);
                w.setNavigationBarColor(Color.parseColor("#DCDEE3"));
                w.getDecorView().setBackgroundColor(blue);
                c.setAppearanceLightStatusBars(false);
                c.setAppearanceLightNavigationBars(true);
            } else if (kept) {
                kept = false;
                w.setStatusBarColor(oldStatus);
                w.setNavigationBarColor(oldNav);
                w.getDecorView().setBackground(oldBack);
                c.setAppearanceLightStatusBars(oldLightStatus);
                c.setAppearanceLightNavigationBars(oldLightNav);
            }
        });
        call.resolve();
    }

    @PluginMethod
    public void dark(PluginCall call) {
        final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(() -> {
            Window w = getActivity().getWindow();
            WindowInsetsControllerCompat c = WindowCompat.getInsetsController(w, w.getDecorView());
            if (on && !saved) {
                saved = true;
                status = w.getStatusBarColor();
                nav = w.getNavigationBarColor();
                lightStatus = c.isAppearanceLightStatusBars();
                lightNav = c.isAppearanceLightNavigationBars();
            }
            if (!saved) return;
            w.setStatusBarColor(on ? Color.BLACK : status);
            w.setNavigationBarColor(on ? Color.BLACK : nav);
            w.getDecorView().setBackgroundColor(on ? Color.BLACK : Color.parseColor("#F6F0E4"));
            c.setAppearanceLightStatusBars(!on && lightStatus);
            c.setAppearanceLightNavigationBars(!on && lightNav);
            if (!on) saved = false;
        });
        call.resolve();
    }
}
