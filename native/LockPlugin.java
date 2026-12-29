package app.masir.mobile;

import android.app.Activity;
import android.app.KeyguardManager;
import android.content.Context;
import android.content.Intent;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.os.Build;
import android.os.CancellationSignal;

import androidx.activity.result.ActivityResult;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

/* تأیید هویت با قفل خود گوشی؛ برنامه هیچ رمز یا اثر انگشتی نمی‌بیند */
@CapacitorPlugin(name = "Lock")
public class LockPlugin extends Plugin {
    private KeyguardManager keyguard() {
        return (KeyguardManager) getContext().getSystemService(Context.KEYGUARD_SERVICE);
    }

    private void done(PluginCall call, boolean ok) {
        JSObject r = new JSObject();
        r.put("ok", ok);
        call.resolve(r);
    }

    @PluginMethod
    public void available(PluginCall call) {
        done(call, keyguard().isDeviceSecure());
    }

    @PluginMethod
    public void unlock(PluginCall call) {
        final boolean bioOnly = Boolean.TRUE.equals(call.getBoolean("bioOnly", false));
        if (Build.VERSION.SDK_INT < 29) {
            if (bioOnly) { done(call, false); return; }
            @SuppressWarnings("deprecation")
            Intent i = keyguard().createConfirmDeviceCredentialIntent("مسیر", "برای ورود تأیید کنید");
            if (i == null) done(call, false);
            else startActivityForResult(call, i, "confirmed");
            return;
        }
        getActivity().runOnUiThread(() -> {
            BiometricPrompt.Builder b = new BiometricPrompt.Builder(getContext())
                    .setTitle("مسیر")
                    .setSubtitle("برای ورود تأیید کنید");
            if (bioOnly) {
                b.setNegativeButton("ورود با رمز", getContext().getMainExecutor(), (d, w) -> done(call, false));
            } else if (Build.VERSION.SDK_INT >= 30) {
                b.setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_WEAK
                        | BiometricManager.Authenticators.DEVICE_CREDENTIAL);
            } else {
                b.setDeviceCredentialAllowed(true);
            }
            b.build().authenticate(new CancellationSignal(), getContext().getMainExecutor(),
                    new BiometricPrompt.AuthenticationCallback() {
                        @Override
                        public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult result) {
                            done(call, true);
                        }

                        @Override
                        public void onAuthenticationError(int code, CharSequence message) {
                            done(call, false);
                        }
                    });
        });
    }

    @ActivityCallback
    private void confirmed(PluginCall call, ActivityResult result) {
        if (call != null) done(call, result.getResultCode() == Activity.RESULT_OK);
    }
}
