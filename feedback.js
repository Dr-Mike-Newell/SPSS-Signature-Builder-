/* Signature Studio staff evaluation: no signature data is accessed or transmitted. */
(function () {
  "use strict";
  const form = document.getElementById("feedbackForm");
  const installed = document.getElementById("installedQuestions");
  const other = document.getElementById("notInstalledQuestions");
  const button = document.getElementById("submitFeedback");
  const message = document.getElementById("feedbackMessage");
  const fields = ["usefulness", "time_saved", "benefit", "barrier"];

  function setGroup(name, active) {
    const inputs = Array.from(form.querySelectorAll('input[name="' + name + '"]'));
    inputs.forEach(function (input, index) {
      input.disabled = !active;
      input.required = active && index === 0;
      if (!active) input.checked = false;
    });
  }

  function updateQuestions() {
    const selected = form.querySelector('input[name="usage"]:checked');
    const answered = !!selected;
    const used = answered && selected.value === "installed";
    installed.hidden = !used;
    other.hidden = !answered || used;
    ["usefulness", "time_saved", "benefit"].forEach(function (name) { setGroup(name, used); });
    setGroup("barrier", answered && !used);
  }

  form.querySelectorAll('input[name="usage"]').forEach(function (radio) {
    radio.addEventListener("change", updateQuestions);
  });
  updateQuestions();

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    message.textContent = "";
    if (!form.reportValidity()) return;
    button.disabled = true;
    button.textContent = "Sending…";
    try {
      const data = new FormData(form);
      data.set("comment", String(data.get("comment") || "").trim().slice(0, 280));
      const response = await fetch(form.getAttribute("action"), {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        redirect: "follow",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString()
      });
      if (response.redirected && new URL(response.url).pathname === "/access.html") {
        throw new Error("Your session has expired. Please sign in again before sending feedback.");
      }
      if (!response.ok) throw new Error(response.status === 429
        ? "Too many submissions. Please try again later."
        : "Your feedback could not be saved. Please try again.");
      form.hidden = true;
      document.getElementById("thanks").hidden = false;
      document.getElementById("thanks").focus({ preventScroll: true });
    } catch (error) {
      message.textContent = error.message || "Connection problem. Please try again.";
    } finally {
      button.disabled = false;
      button.textContent = "Send feedback →";
    }
  });
}());