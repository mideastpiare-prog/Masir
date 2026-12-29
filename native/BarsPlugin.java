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
