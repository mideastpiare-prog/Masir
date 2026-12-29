package app.masir.mobile;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(SoundPickerPlugin.class);
        registerPlugin(DownloaderPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
