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
    /* رنگ نوار بالا و پایین گوشی، همرنگ صفحه‌ی فعلی */
    @PluginMethod
    public void tint(PluginCall call) {
        final int top = Color.parseColor(call.getString("top", "#F6F0E4"));
        final int bottom = Color.parseColor(call.getString("bottom", "#F6F0E4"));
        final boolean darkTop = Boolean.TRUE.equals(call.getBoolean("darkTop", false));
        final boolean darkBottom = Boolean.TRUE.equals(call.getBoolean("darkBottom", false));
        getActivity().runOnUiThread(() -> {
            Window w = getActivity().getWindow();
            WindowInsetsControllerCompat c = WindowCompat.getInsetsController(w, w.getDecorView());
            android.animation.ValueAnimator a = android.animation.ValueAnimator.ofArgb(w.getStatusBarColor(), top);
            a.setDuration(320);
            a.addUpdateListener(v -> w.setStatusBarColor((int) v.getAnimatedValue()));
            a.start();
            w.setNavigationBarColor(bottom);
            w.getDecorView().setBackgroundColor(top);
            c.setAppearanceLightStatusBars(!darkTop);
            c.setAppearanceLightNavigationBars(!darkBottom);
        });
        call.resolve();
    }
}
