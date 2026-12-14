// Test this site's server; an online browser alone does not prove it is reachable.
(() => {
  const launchKey = "ons-network-last-launched-v1";
  const currentLaunch = new Date();
  const status = document.querySelector("#connection-status");
  const button = document.querySelector("#test-connection");
  const protocol = location.protocol;
  const isWeb = protocol === "http:" || protocol === "https:";

  document.querySelector("#host-name").textContent = location.hostname || "No host (local file)";
  document.querySelector("#communication-port").textContent = location.port ||
    (protocol === "http:" ? "80 (default)" : protocol === "https:" ? "443 (default)" : "Not applicable");
  document.querySelector("#transmission-protocol").textContent = protocol.replace(":", "").toUpperCase();
  const launched = document.querySelector("#current-launch");
  launched.dateTime = currentLaunch.toISOString();
  launched.textContent = currentLaunch.toLocaleString();

  try {
    const previous = localStorage.getItem(launchKey);
    const previousDate = previous ? new Date(previous) : null;
    const lastLaunch = document.querySelector("#last-launch");
    if (previousDate && !Number.isNaN(previousDate.getTime())) {
      lastLaunch.dateTime = previousDate.toISOString();
      lastLaunch.textContent = previousDate.toLocaleString();
    } else {
      lastLaunch.textContent = "First launch in this browser";
    }
    localStorage.setItem(launchKey, currentLaunch.toISOString());
  } catch {
    document.querySelector("#last-launch").textContent = "Unavailable: browser storage is disabled";
  }

  function showBrowserStatus() {
    document.querySelector("#browser-status").textContent = navigator.onLine
      ? "Online (reported by browser)" : "Offline (reported by browser)";
  }

  async function testConnection() {
    showBrowserStatus();
    if (!isWeb) {
      status.textContent = "Start the local web server and open http://localhost:8000/network.html to test the connection.";
      status.dataset.state = "unavailable";
      return;
    }
    button.disabled = true;
    status.textContent = "Testing the website connection…";
    status.dataset.state = "testing";
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const url = new URL("connection-test.txt", location.href);
      url.searchParams.set("check", Date.now());
      const response = await fetch(url, { cache: "no-store", signal: controller.signal });
      const body = await response.text();
      if (!response.ok || body.trim() !== "ONS connection test OK") throw new Error("Unexpected response");
      status.textContent = `Connected — the website server at ${location.host} responded successfully (HTTP ${response.status}).`;
      status.dataset.state = "connected";
    } catch {
      status.textContent = "Connection test failed. Check that the website server is running, then try again.";
      status.dataset.state = "failed";
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
      const checked = document.querySelector("#last-check");
      const now = new Date();
      checked.dateTime = now.toISOString();
      checked.textContent = now.toLocaleString();
    }
  }

  button.addEventListener("click", testConnection);
  window.addEventListener("online", () => { if (!button.disabled) testConnection(); });
  window.addEventListener("offline", () => { if (!button.disabled) testConnection(); });
  window.addEventListener("online", showBrowserStatus);
  window.addEventListener("offline", showBrowserStatus);
  testConnection();
})();
