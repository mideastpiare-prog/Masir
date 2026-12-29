f = "android/app/src/main/AndroidManifest.xml"
s = open(f, encoding="utf-8").read()
perms = "".join('    <uses-permission android:name="android.permission.%s" />\n' % p
                for p in ("FOREGROUND_SERVICE", "FOREGROUND_SERVICE_MEDIA_PLAYBACK", "WAKE_LOCK"))
service = ('    <service android:name=".PlayerService" android:exported="false" '
           'android:foregroundServiceType="mediaPlayback" />\n    </application>')
assert "</application>" in s
s = s.replace("</application>", service, 1).replace("</manifest>", perms + "</manifest>", 1)
open(f, "w", encoding="utf-8").write(s)
