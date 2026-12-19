// Our own team opens the site many times a day. Those visits must not be
// mixed in with real visitors' numbers, so a browser can be marked as "ours".

/** Opening any page with ?ours=1 marks this browser as ours. ?ours=0 undoes it. */
export function isOurs() {
  try {
    const v = new URLSearchParams(window.location.search).get("ours");
    if (v === "1") localStorage.setItem("ours", "1");
    if (v === "0") localStorage.removeItem("ours");
    return localStorage.getItem("ours") === "1";
  } catch { return false; }
}
