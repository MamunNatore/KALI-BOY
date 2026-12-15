package com.kaliboy.app;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebSettings;
import android.webkit.WebViewClient;
import android.webkit.JavascriptInterface;
import android.Manifest;
import android.content.pm.PackageManager;
import android.content.Context;
import android.net.wifi.WifiManager;
import android.net.wifi.WifiInfo;
import android.location.LocationManager;
import android.provider.Settings;

public class MainActivity extends Activity {

    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);

        webView.addJavascriptInterface(new WifiBridge(), "AndroidWifi");
        webView.addJavascriptInterface(new WebsiteCheckBridge(), "WebsiteCheck");
        webView.setWebViewClient(new WebViewClient());
        webView.loadUrl("file:///android_asset/index.html");

        setContentView(webView);

        if (checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION)
                != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(
                new String[]{Manifest.permission.ACCESS_FINE_LOCATION}, 101
            );
        }
    }

    public class WifiBridge {
        @JavascriptInterface
        public String getWifiInfo() {
            try {
                if (checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION)
                        != PackageManager.PERMISSION_GRANTED) {
                    return "Location permission not granted.";
                }

                LocationManager lm = (LocationManager)
                    getSystemService(Context.LOCATION_SERVICE);

                if (!lm.isProviderEnabled(LocationManager.GPS_PROVIDER)
                        && !lm.isProviderEnabled(LocationManager.NETWORK_PROVIDER)) {
                    return "Please turn on Location/GPS.";
                }

                WifiManager wm = (WifiManager)
                    getApplicationContext().getSystemService(Context.WIFI_SERVICE);

                WifiInfo info = wm.getConnectionInfo();

                String ssid = info.getSSID();
                if (ssid == null || ssid.equals("<unknown ssid>")) {
                    ssid = "Unavailable";
                }

                return "Wi-Fi Name: " + ssid
                    + "\nWi-Fi Enabled: " + wm.isWifiEnabled()
                    + "\nLink Speed: " + info.getLinkSpeed() + " Mbps"
                    + "\nSignal Strength: " + info.getRssi() + " dBm"
                    + "\nLocal IP: " + formatIp(info.getIpAddress());

            } catch (Exception e) {
                return "Error: " + e.getMessage();
            }
        }

        private String formatIp(int ip) {
            return (ip & 0xff) + "." +
                ((ip >> 8) & 0xff) + "." +
                ((ip >> 16) & 0xff) + "." +
                ((ip >> 24) & 0xff);
        }
    }

    @Override
    public void onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
