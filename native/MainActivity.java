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
