package com.polemarxos.gyros;

import android.Manifest;
import android.app.Activity;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.IOException;
import java.util.Collections;

/** Shows the game (the files of web/) in a WebView. The page has its own https address, but every file of it comes from inside the app. */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/index.html";
    static volatile boolean front;
    private volatile String go = "";      // what the tapped notification asks the page to open
    private WebView web;
    private FrameLayout root;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        // the screen stays on while the game is in front; Android lets go of this by itself when it is left
        getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(0xe8, 0x44, 0x3a));
        View foot = new View(this);
        foot.setBackgroundColor(Color.rgb(0xff, 0xf6, 0xe2));
        root.addView(foot, new FrameLayout.LayoutParams(-1, 0, android.view.Gravity.BOTTOM));
        setContentView(root);
        // room for the clock at the top, the navigation bar at the bottom and the keyboard
        root.setOnApplyWindowInsetsListener((v, in) -> {
            int l, t, r, b;
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                l = i.left; t = i.top; r = i.right; b = i.bottom;
            } else { l = in.getSystemWindowInsetLeft(); t = in.getSystemWindowInsetTop(); r = in.getSystemWindowInsetRight(); b = in.getSystemWindowInsetBottom(); }
            if (web != null) {
                FrameLayout.LayoutParams p = (FrameLayout.LayoutParams) web.getLayoutParams();
                p.setMargins(l, t, r, b);
                web.setLayoutParams(p);
            }
            ViewGroup.LayoutParams f = foot.getLayoutParams();
            f.height = b;
            foot.setLayoutParams(f);
            return in;
        });
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        else root.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::back);
        if (state == null) asked(getIntent());
        Notes.channel(this);
        new Thread(() -> Updater.tidy(getApplicationContext())).start();
        Kept.snap(this);     // before the WebView opens its storage
        open();
    }

    private void asked(android.content.Intent in) { String s = in == null ? null : in.getStringExtra("go"); if (s != null && !s.isEmpty()) go = s; }
    @Override protected void onNewIntent(android.content.Intent in) { super.onNewIntent(in); asked(in); }

    private void open() {
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(0xe8, 0x44, 0x3a));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.addJavascriptInterface(new Droid(), "Droid");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) {
                if (!HOST.equals(q.getUrl().getHost())) return null;
                String p = q.getUrl().getPath();
                p = p == null || p.length() < 2 ? "index.html" : p.substring(1);
                try { return new WebResourceResponse(mime(p), p.endsWith(".jpg") || p.endsWith(".png") ? null : "utf-8", getAssets().open(p)); }
                catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", Collections.emptyMap(), new java.io.ByteArrayInputStream(new byte[0])); }
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) { return !HOST.equals(q.getUrl().getHost()); }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {   // the system took the page's memory back: open it again
                if (v == web) { root.removeView(v); v.destroy(); open(); root.requestApplyInsets(); }
                return true;
            }
        });
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        web.loadUrl(HOME);
    }

    static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".jpg")) return "image/jpeg";
        if (p.endsWith(".png")) return "image/png";
        return "application/octet-stream";
    }

    private void back() { web.evaluateJavascript("window.BACKKEY?BACKKEY():false", r -> { if (!"true".equals(r)) moveTaskToBack(true); }); }
    @Override public void onBackPressed() { back(); }
    @Override protected void onResume() { super.onResume(); front = true; web.onResume(); Notes.clear(this); }
    @Override protected void onPause() { front = false; web.onPause(); super.onPause(); }     // the page hears "hidden": it saves, sends to the cloud and plans the notifications
    @Override protected void onDestroy() { root.removeAllViews(); web.destroy(); super.onDestroy(); }
    @Override public void onConfigurationChanged(Configuration c) { super.onConfigurationChanged(c); root.requestApplyInsets(); }

    private boolean go(Intent i) { try { startActivity(i); return true; } catch (Exception e) { return false; } }
    private void details() { go(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName()))); }

    /** The "autostart" screens of the makers that need one. */
    static String[] starters() {
        String m = (Build.MANUFACTURER + " " + Build.BRAND).toLowerCase(java.util.Locale.ROOT);
        if (m.matches(".*(xiaomi|redmi|poco).*")) return new String[]{"com.miui.securitycenter/com.miui.permcenter.autostart.AutoStartManagementActivity"};
        if (m.matches(".*(huawei|honor).*")) return new String[]{"com.huawei.systemmanager/com.huawei.systemmanager.startupmgr.ui.StartupNormalAppListActivity", "com.hihonor.systemmanager/com.hihonor.systemmanager.startupmgr.ui.StartupNormalAppListActivity", "com.huawei.systemmanager/com.huawei.systemmanager.optimize.process.ProtectActivity"};
        if (m.matches(".*(oppo|realme|oneplus).*")) return new String[]{"com.coloros.safecenter/com.coloros.safecenter.permission.startup.StartupAppListActivity", "com.coloros.safecenter/com.coloros.safecenter.startupapp.StartupAppListActivity", "com.oppo.safe/com.oppo.safe.permission.startup.StartupAppListActivity", "com.oneplus.security/com.oneplus.security.chainlaunch.view.ChainLaunchAppListActivity"};
        if (m.matches(".*(vivo|iqoo).*")) return new String[]{"com.vivo.permissionmanager/com.vivo.permissionmanager.activity.BgStartUpManagerActivity", "com.iqoo.secure/com.iqoo.secure.ui.phoneoptimize.BgStartUpManager"};
        return new String[0];
    }

    class Droid {
        @JavascriptInterface public void hold(String k, String s) { Kept.put(getApplicationContext(), k, s); }
        @JavascriptInterface public String lost() { return Kept.lost(getApplicationContext()); }
        @JavascriptInterface public void lostDone() { Kept.lostDone(getApplicationContext()); }
        @JavascriptInterface public String held(String k) { return Kept.all(getApplicationContext(), k); }
        @JavascriptInterface public void plan(String json) { Notes.plan(getApplicationContext(), json); }
        @JavascriptInterface public String wants() { String s = MainActivity.this.go; MainActivity.this.go = ""; return s; }     // told once
        @JavascriptInterface public void askNotify() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
            });
        }
        /** 1 = may show notifications, 2 = no battery limits, 4 = a make of phone that stops closed apps unless "autostart" is on */
        @JavascriptInterface public int noteState() {
            boolean may = getSystemService(android.app.NotificationManager.class).areNotificationsEnabled(), free = getSystemService(android.os.PowerManager.class).isIgnoringBatteryOptimizations(getPackageName());
            return (may ? 1 : 0) | (free ? 2 : 0) | (starters().length > 0 ? 4 : 0);
        }
        @JavascriptInterface public void openBattery() {
            runOnUiThread(() -> { if (!go(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + getPackageName())))) details(); });
        }
        @JavascriptInterface public void openStarter() {
            runOnUiThread(() -> {
                for (String s : starters()) { String[] p = s.split("/"); if (go(new Intent().setComponent(new ComponentName(p[0], p[1])))) return; }
                details();
            });
        }
        /** Sends a picture (a photograph of the wall, the newspaper) through Android's own "share" window. */
        @JavascriptInterface public void share(String png, String name, String text) {
            try {
                Uri u = Pics.keep(MainActivity.this, android.util.Base64.decode(png, android.util.Base64.DEFAULT), name);
                Intent i = new Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, u).putExtra(Intent.EXTRA_TEXT, text).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                i.setClipData(android.content.ClipData.newRawUri(text, u));
                runOnUiThread(() -> go(Intent.createChooser(i, text).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)));
            } catch (Exception e) { android.util.Log.w("gyros", "share", e); }
        }
        @JavascriptInterface public int code() { return (int) Updater.installed(MainActivity.this); }
        @JavascriptInterface public void update(String url) {
            Updater.start(getApplicationContext(), url, (state, n) -> runOnUiThread(() -> { if (web != null) web.evaluateJavascript("window.UPDATED&&UPDATED('" + state + "'," + n + ")", null); }));
        }
        @JavascriptInterface public String version() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return ""; }
        }
    }
}
