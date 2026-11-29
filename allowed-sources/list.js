// The list box: one sign-up for the next tool, with one consent line. Hidden while cfg.listEndpoint is empty
// (no email service is chosen yet, so the shell calls none). When an endpoint is set, the form posts straight to
// that service (the build adds its origin to form-action and connect-src). The collector only hears that the
// button was pressed (click, z "list"); the address itself never goes to it.

export function listOn(cfg) {
  try { const u = new URL(String(cfg?.listEndpoint || "")); return u.protocol === "https:"; } catch { return false; }
}

export function mountList(form, cfg, counter) {
  if (!form) return false;
  if (!listOn(cfg)) { form.hidden = true; return false; }
  form.action = cfg.listEndpoint;
  form.method = "post";
  form.target = "_blank";
  form.hidden = false;
  form.addEventListener("submit", (ev) => {
    const email = form.querySelector('input[type="email"]'), ok = form.querySelector('input[type="checkbox"]');
    const status = form.querySelector("[data-status]");
    if (!email?.value.trim() || !email.checkValidity() || !ok?.checked) {
      ev.preventDefault();
      if (status) status.textContent = !ok?.checked ? "Not signed up: tick the box first, then press Send me the next one." : "Not signed up: that email address looks incomplete. Check it, then press Send me the next one.";
      return;
    }
    counter?.list();
    if (status) status.textContent = "Almost done: the email service opened in a new tab. Confirm there to join.";
  });
  return true;
}
