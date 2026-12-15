function getPage(id) {
  return document.getElementById(id);
}

function hidePages() {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });
}

function goHome() {
  hidePages();
  getPage("homePage").classList.add("active");
}

function showHistory() {
  hidePages();
  getPage("historyPage").classList.add("active");
  renderHistory();
}

function showSettings() {
  hidePages();
  getPage("settingsPage").classList.add("active");
}


function addInfinityAnimation(content) {
  content.insertAdjacentHTML("afterbegin", `
    <div class="infinity-animation" aria-label="Animated infinity">
      <svg viewBox="0 0 240 130" role="img">
        <defs>
          <linearGradient id="infinityRainbow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#00f5ff"/>
            <stop offset="25%" stop-color="#168bff"/>
            <stop offset="50%" stop-color="#bd38ff"/>
            <stop offset="75%" stop-color="#ff3155"/>
            <stop offset="100%" stop-color="#00f5a0"/>
          </linearGradient>
        </defs>
        <path d="M120 65
          C90 25 65 20 40 40
          C5 70 40 115 75 105
          C100 98 110 78 120 65
          C145 25 175 20 200 40
          C235 70 200 115 165 105
          C140 98 130 78 120 65Z"
          fill="none"
          stroke="url(#infinityRainbow)"
          stroke-width="13"
          stroke-linecap="round"
          stroke-linejoin="round"/>

        <path class="infinity-trail"
          d="M120 65
          C90 25 65 20 40 40
          C5 70 40 115 75 105
          C100 98 110 78 120 65
          C145 25 175 20 200 40
          C235 70 200 115 165 105
          C140 98 130 78 120 65Z"
          fill="none"
          stroke="#ffffff"
          stroke-width="8"
          stroke-linecap="round"
          pathLength="1000"
          stroke-dasharray="55 945"/>
      </svg>
    </div>
  `);
}

function showTool(tool) {
  const page = getPage("toolPage");
  const content = getPage("toolContent");

  if (!page || !content) return;

  hidePages();
  page.classList.add("active");

  if (tool === "Wi-Fi Info") {
    content.innerHTML = `
      <h3>Wi-Fi Information</h3>
      <p>Check your connected Wi-Fi details.</p>
      <button onclick="getWifi()">CHECK WI-FI</button>
      <pre id="wifiOutput">Press CHECK WI-FI</pre>
    `;
    addInfinityAnimation(content);
    return;
  }

  if (tool === "IP Information") {
    content.innerHTML = `
      <h3>IP Intelligence</h3>
      <button onclick="lookupMyIP()">MY PUBLIC IP</button>
      <p>Enter a public IPv4 address:</p>
      <input id="ipInput" placeholder="Example: 8.8.8.8">
      <button onclick="lookupEnteredIP()">LOOKUP IP</button>
      <pre id="ipOutput">Ready to check IP...</pre>
    `;
    addInfinityAnimation(content);
    return;
  }

  if (tool === "DNS Lookup") {
    content.innerHTML = `
      <h3>DNS Lookup</h3>
      <p>Domain DNS analysis module.</p>
      <input id="dnsInput" placeholder="example.com">
      <button onclick="dnsLookup()">LOOKUP DNS</button>
      <pre id="dnsOutput">Enter a domain name.</pre>
    `;
    addInfinityAnimation(content);
    return;
  }

  if (tool === "Security Checker") {
    content.innerHTML = `
      <h3>Security Checker</h3>
      <p>Basic security checks for a website you own or are authorized to test.</p>
      <input id="securityInput" placeholder="https://example.com">
      <button onclick="securityCheck()">CHECK WEBSITE</button>
      <pre id="securityOutput">Ready.</pre>
    `;
    addInfinityAnimation(content);
    return;
  }

  if (tool === "Website Scanner") {
    content.innerHTML = `
      <h3>Website Scanner</h3>
      <p>Only test websites you own or have permission to assess.</p>
      <input id="websiteInput" placeholder="https://example.com">
      <button onclick="websiteCheck()">CHECK WEBSITE</button>
      <pre id="websiteOutput">Ready.</pre>
    `;
    addInfinityAnimation(content);
    return;
  }

  if (tool === "Network Info") {
    content.innerHTML = `
      <h3>Network Information</h3>
      <p>Browser network status:</p>
      <button onclick="networkInfo()">CHECK NETWORK</button>
      <pre id="networkOutput">Ready.</pre>
    `;
    addInfinityAnimation(content);
    return;
  }

  content.innerHTML = `<h3>${escapeHTML(tool)}</h3><p>Tool not found.</p>`;
  addInfinityAnimation(content);
}

function getWifi() {
  const output = getPage("wifiOutput");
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
  const output = getPage("ipOutput");
  if (!output) return;

  output.textContent = "Checking your public IP...";

  try {
    const response = await fetch("https://api.ipify.org?format=json");
    if (!response.ok) throw new Error("IP service unavailable");

    const data = await response.json();
    await lookupIP(data.ip);
  } catch (error) {
    output.textContent = "Could not get your IP. Check internet connection.";
  }
}

async function lookupEnteredIP() {
  const input = getPage("ipInput");
  const output = getPage("ipOutput");
  if (!input || !output) return;

  const ip = input.value.trim();
  if (!ip) {
    output.textContent = "Please enter an IP address.";
    return;
  }

  await lookupIP(ip);
}

async function lookupIP(ip) {
  const output = getPage("ipOutput");
  if (!output) return;

  const parts = ip.split(".");
  const validIPv4 = parts.length === 4 &&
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
    n[0] === 10 || n[0] === 127 || n[0] === 0 ||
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

    if (!response.ok) throw new Error("API unavailable");

    const data = await response.json();
    if (!data.success) throw new Error(data.message || "Invalid IP");

    output.textContent =
      "IP: " + data.ip +
      "\nCountry: " + (data.country || "Unknown") +
      "\nRegion: " + (data.region || "Unknown") +
      "\nCity: " + (data.city || "Unknown") +
      "\nISP: " + (data.connection?.isp || "Unknown") +
      "\nOrganization: " + (data.connection?.org || "Unknown") +
      "\nASN: " + (data.connection?.asn || "Unknown") +
      "\nTimezone: " + (data.timezone?.id || "Unknown");

    saveHistory("IP Lookup", ip);
  } catch (error) {
    output.textContent = "IP lookup failed: " + error.message;
  }
}

async function dnsLookup() {
  const domain = getPage("dnsInput")?.value.trim();
  const output = getPage("dnsOutput");
  if (!output) return;

  if (!domain || !/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(domain)) {
    output.textContent = "Enter a valid domain name.";
    return;
  }

  output.textContent = "Checking DNS...";

  try {
    const response = await fetch(
      "https://dns.google/resolve?name=" +
      encodeURIComponent(domain) + "&type=A"
    );

    if (!response.ok) throw new Error("DNS service unavailable");

    const data = await response.json();
    const answers = data.Answer || [];

    output.textContent = answers.length
      ? answers.map(item => item.data + " (TTL " + item.TTL + ")").join("\n")
      : "No A records found.";

    saveHistory("DNS Lookup", domain);
  } catch (error) {
    output.textContent = "DNS lookup failed: " + error.message;
  }
}

async function securityCheck() {
  const url = getPage("securityInput")?.value.trim();
  const output = getPage("securityOutput");
  if (!output) return;

  if (!validWebsiteURL(url)) {
    output.textContent = "Enter a valid HTTP or HTTPS website URL.";
    return;
  }

  output.textContent = "Checking website connection...";

  try {
    const response = await fetch(url, { method: "HEAD" });
    output.textContent =
      "Website: " + url +
      "\nHTTP Status: " + response.status +
      "\nHTTPS: " + (url.startsWith("https://") ? "Enabled" : "Not enabled") +
      "\nNote: This is a basic connection check, not a full security audit.";

    saveHistory("Security Check", url);
  } catch (error) {
    output.textContent =
      "Connection could not be checked. CORS or server restrictions may apply.";
  }
}

function websiteCheck() {
  const url = getPage("websiteInput")?.value.trim();
  const output = getPage("websiteOutput");
  if (!output) return;

  if (!validWebsiteURL(url)) {
    output.textContent = "Enter a valid HTTP or HTTPS website URL.";
    return;
  }

  if (!url.toLowerCase().startsWith("https://")) {
    output.textContent = "Please enter an HTTPS website URL.";
    return;
  }

  if (!window.WebsiteCheck) {
    output.textContent = "Website Check Bridge unavailable.";
    return;
  }

  output.textContent = "Checking authorized website...";

  try {
    const result = window.WebsiteCheck.checkWebsite(url);
    output.textContent = result;

    if (!result.startsWith("ERROR:")) {
      saveHistory("Website Check", url);
    }
  } catch (error) {
    output.textContent = "Website check failed: " + error.message;
  }
}

function validWebsiteURL(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (error) {
    return false;
  }
}

function networkInfo() {
  const output = getPage("networkOutput");
  if (!output) return;

  const connection =
    navigator.connection ||
    navigator.mozConnection ||
    navigator.webkitConnection;

  output.textContent =
    "Online: " + navigator.onLine +
    "\nConnection Type: " + (connection?.type || "Unavailable") +
    "\nEffective Type: " + (connection?.effectiveType || "Unavailable") +
    "\nDownlink: " + (connection?.downlink || "Unavailable") + " Mbps" +
    "\nLanguage: " + navigator.language +
    "\nPlatform: " + navigator.platform;
}

function saveHistory(type, value) {
  try {
    const history = JSON.parse(localStorage.getItem("kaliHistory") || "[]");
    history.unshift({
      type,
      value,
      date: new Date().toLocaleString()
    });

    localStorage.setItem("kaliHistory", JSON.stringify(history.slice(0, 50)));
  } catch (error) {
    // History storage may be unavailable.
  }
}

function renderHistory() {
  const output = getPage("historyContent");
  if (!output) return;

  try {
    const history = JSON.parse(localStorage.getItem("kaliHistory") || "[]");

    if (!history.length) {
      output.textContent = "No scan history yet.";
      return;
    }

    output.innerHTML = history.map(item =>
      "<p><b>" + escapeHTML(item.type) + "</b><br>" +
      escapeHTML(item.value) + "<br><small>" +
      escapeHTML(item.date) + "</small></p>"
    ).join("<hr>");
  } catch (error) {
    output.textContent = "History unavailable.";
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}
