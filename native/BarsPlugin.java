package app.masir.mobile;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.annotation.ActivityCallback;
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
            a.setDuration(180);
            a.addUpdateListener(v -> w.setStatusBarColor((int) v.getAnimatedValue()));
            a.start();
            w.setNavigationBarColor(bottom);
            w.getDecorView().setBackgroundColor(top);
            c.setAppearanceLightStatusBars(!darkTop);
            c.setAppearanceLightNavigationBars(!darkBottom);
        });
        call.resolve();
    }

    /* بستن کامل: پخش متوقف و برنامه از فهرست اخیر برداشته می‌شود */
    @PluginMethod
    public void quit(PluginCall call) {
        call.resolve();
        getActivity().runOnUiThread(() -> {
            getContext().stopService(new Intent(getContext(), PlayerService.class));
            getActivity().finishAndRemoveTask();
            new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(
                    () -> android.os.Process.killProcess(android.os.Process.myPid()), 500);
        });
    }

    @PluginMethod
    public void saveFile(PluginCall call) {
        Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType("application/json");
        i.putExtra(Intent.EXTRA_TITLE, call.getString("name", "masir-backup.json"));
        startActivityForResult(call, i, "saved");
    }

    @ActivityCallback
    private void saved(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Intent data = result.getData();
        if (result.getResultCode() != Activity.RESULT_OK || data == null || data.getData() == null) {
            call.reject("cancelled");
            return;
        }
        try (java.io.OutputStream out = getContext().getContentResolver().openOutputStream(data.getData())) {
            out.write(call.getString("text", "").getBytes(java.nio.charset.StandardCharsets.UTF_8));
            call.resolve();
        } catch (Exception e) {
            call.reject("write failed");
        }
    }
}
