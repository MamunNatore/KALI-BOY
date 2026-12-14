function showTool(tool) {
  const result = document.getElementById("result");

  if (!result) return;

  if (tool === "Wi-Fi Info") {
    result.innerHTML = `
      <h3>Wi-Fi Information</h3>
      <button onclick="getWifi()">CHECK WI-FI</button>
      <pre id="wifiOutput">Press CHECK WI-FI</pre>
    `;
    return;
  }

  if (tool === "IP Information") {
    result.innerHTML = `
      <h3>IP Information</h3>
      <button onclick="lookupMyIP()">MY PUBLIC IP</button>
      <p>অন্য Public IP পরীক্ষা করতে:</p>
      <input id="ipInput" type="text"
        placeholder="Enter public IPv4 address">
      <button onclick="lookupEnteredIP()">LOOKUP IP</button>
      <pre id="ipOutput">Ready to check IP...</pre>
    `;
    return;
  }

  if (tool === "DNS Lookup") {
    result.innerHTML = `
      <h3>DNS Lookup</h3>
      <p>DNS Lookup feature is coming soon.</p>
      <p style="color:#00ff88">● STATUS: READY</p>
    `;
    return;
  }

  if (tool === "Security Checker") {
    result.innerHTML = `
      <h3>Security Checker</h3>
      <p>Security analysis module is coming soon.</p>
      <p style="color:#00ff88">● STATUS: READY</p>
    `;
    return;
  }

  if (tool === "Website Scanner") {
    result.innerHTML = `
      <h3>Website Scanner</h3>
      <p>Only test websites you own or have permission to scan.</p>
      <p style="color:#00ff88">● STATUS: READY</p>
    `;
    return;
  }

  if (tool === "Network Info") {
    result.innerHTML = `
      <h3>Network Information</h3>
      <p>Network information module is coming soon.</p>
      <p style="color:#00ff88">● STATUS: READY</p>
    `;
    return;
  }

  result.innerHTML = `<h3>${tool}</h3><p>Tool selected.</p>`;
}

function getWifi() {
  const output = document.getElementById("wifiOutput");

  if (!output) return;

  if (!window.AndroidWifi) {
    output.textContent = "Android Wi-Fi service unavailable.";
    return;
  }

  try {
    output.textContent = AndroidWifi.getWifiInfo();
  } catch (error) {
    output.textContent = "Wi-Fi Error: " + error.message;
  }
}

async function lookupMyIP() {
  const output = document.getElementById("ipOutput");

  if (!output) return;

  output.textContent = "Checking your public IP...";

  try {
    const response = await fetch(
      "https://api.ipify.org?format=json"
    );

    if (!response.ok) {
      throw new Error("IP service unavailable");
    }

    const data = await response.json();
    await lookupIP(data.ip);

  } catch (error) {
    output.textContent =
      "Could not get your IP. Check internet connection.";
  }
}

async function lookupEnteredIP() {
  const input = document.getElementById("ipInput");
  const output = document.getElementById("ipOutput");

  if (!input || !output) return;

  const ip = input.value.trim();

  if (!ip) {
    output.textContent = "Please enter an IP address.";
    return;
  }

  await lookupIP(ip);
}

async function lookupIP(ip) {
  const output = document.getElementById("ipOutput");

  if (!output) return;

  const parts = ip.split(".");

  const validIPv4 =
    parts.length === 4 &&
    parts.every(part =>
      /^\d{1,3}$/.test(part) &&
      Number(part) >= 0 &&
      Number(part) <= 255
    );

  if (!validIPv4) {
    output.textContent = "Please enter a valid IPv4 address.";
    return;
  }

  const n = parts.map(Number);

  const privateIP =
    n[0] === 10 ||
    n[0] === 127 ||
    n[0] === 0 ||
    (n[0] === 192 && n[1] === 168) ||
    (n[0] === 172 && n[1] >= 16 && n[1] <= 31) ||
    (n[0] === 169 && n[1] === 254) ||
    (n[0] === 100 && n[1] >= 64 && n[1] <= 127);

  if (privateIP) {
    output.textContent =
      "IP: " + ip +
      "\nType: Private / Local IP" +
      "\nPublic location information is unavailable.";
    return;
  }

  output.textContent = "Looking up " + ip + "...";

  try {
    const response = await fetch(
      "https://ipwho.is/" + encodeURIComponent(ip)
    );

    if (!response.ok) {
      throw new Error("API unavailable");
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Invalid IP");
    }

    output.textContent =
      "IP: " + data.ip +
      "\nCountry: " + (data.country || "Unknown") +
      "\nRegion: " + (data.region || "Unknown") +
      "\nCity: " + (data.city || "Unknown") +
      "\nISP: " + (data.connection?.isp || "Unknown") +
      "\nOrganization: " + (data.connection?.org || "Unknown") +
      "\nASN: " + (data.connection?.asn || "Unknown") +
      "\nTimezone: " + (data.timezone?.id || "Unknown");

  } catch (error) {
    output.textContent = "IP lookup failed: " + error.message;
  }
}
