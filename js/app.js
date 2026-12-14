function showTool(tool) {
  const result = document.getElementById("result");

  const messages = {
    "IP Information": "IP Information tool selected. Ready to check your public IP.",
    "DNS Lookup": "DNS Lookup selected. Ready to resolve domain information.",
    "Wi-Fi Info": "Wi-Fi Information selected.",
    "Security Checker": "Security Checker selected.",
    "Website Scanner": "Website Scanner selected. Only scan websites you own or have permission to test.",
    "Network Info": "Network Information selected."
  };

  result.innerHTML = `
    <h3>${tool}</h3>
    <p>${messages[tool] || "Tool selected."}</p>
    <p style="color:#00ff88;margin-top:10px;">● STATUS: READY</p>
  `;
}
