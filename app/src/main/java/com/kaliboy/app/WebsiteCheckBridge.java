package com.kaliboy.app;

import android.webkit.JavascriptInterface;
import java.net.URL;
import java.net.URI;
import java.net.InetAddress;
import java.net.HttpURLConnection;

public class WebsiteCheckBridge {

    @JavascriptInterface
    public String checkWebsite(String address) {
        HttpURLConnection connection = null;

        try {
            URI uri = new URI(address);

            if (!"https".equalsIgnoreCase(uri.getScheme())
                    || uri.getHost() == null) {
                return "ERROR: HTTPS URL required.";
            }

            InetAddress[] addresses =
                InetAddress.getAllByName(uri.getHost());

            for (InetAddress ip : addresses) {
                if (ip.isAnyLocalAddress()
                        || ip.isLoopbackAddress()
                        || ip.isLinkLocalAddress()
                        || ip.isSiteLocalAddress()
                        || ip.isMulticastAddress()) {
                    return "ERROR: Private or local address blocked.";
                }
            }

            URL url = uri.toURL();
            connection = (HttpURLConnection) url.openConnection();
            connection.setRequestMethod("HEAD");
            connection.setConnectTimeout(10000);
            connection.setReadTimeout(10000);
            connection.setInstanceFollowRedirects(false);

            int status = connection.getResponseCode();

            return "HTTP Status: " + status
                + "\nHTTPS: Enabled"
                + "\nConnection: Response received"
                + "\nNote: Basic connection check only.";

        } catch (Exception e) {
            return "ERROR: " + e.getMessage();
        } finally {
            if (connection != null) {
                connection.disconnect();
            }
        }
    }
}
