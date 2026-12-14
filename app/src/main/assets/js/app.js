async function lookupIP(ip) {
  const output = document.getElementById("ipOutput");

  const isPrivate =
    /^(10\.|127\.|192\.168\.|169\.254\.|172\.(1[6-9]|2[0-9]|3[01])\.)/.test(ip);

  if (isPrivate) {
    output.textContent =
      "IP: " + ip +
      "\nType: Private / Local IP" +
      "\nThis IP is not publicly geolocatable." +
      "\nUse MY IP to check your public IP.";
    return;
  }

  output.textContent = "Looking up " + ip + "...";

  try {
    const response = await fetch(
      "https://ipwho.is/" + encodeURIComponent(ip)
    );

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
