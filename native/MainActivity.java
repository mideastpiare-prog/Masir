package app.masir.mobile;

import android.os.Bundle;
import android.webkit.WebSettings;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(SoundPickerPlugin.class);
        registerPlugin(DownloaderPlugin.class);
        registerPlugin(BarsPlugin.class);
        registerPlugin(OfflinePlugin.class);
        registerPlugin(DataPlugin.class);
        registerPlugin(LockPlugin.class);
        registerPlugin(PlayerPlugin.class);
        super.onCreate(savedInstanceState);
        // رنگ نوار بالا از همان لحظه‌ی اول، پیش از بارگذاری صفحه
        boolean night = (getResources().getConfiguration().uiMode & 48) == 32;
        int bar = android.graphics.Color.parseColor(night ? "#111813" : "#F7F2E7");
        getWindow().setStatusBarColor(bar);
        getWindow().getDecorView().setBackgroundColor(bar);
        androidx.core.view.WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView()).setAppearanceLightStatusBars(!night);
        // برنامه کش وب نگه نمی‌دارد؛ فقط صوت‌های ذخیره‌شده روی گوشی می‌مانند
        getBridge().getWebView().getSettings().setCacheMode(WebSettings.LOAD_NO_CACHE);
        getBridge().getWebView().clearCache(true);
    }

    @Override
    public void onDestroy() {
        if (getBridge() != null) getBridge().getWebView().clearCache(true);
        super.onDestroy();
    }
}
