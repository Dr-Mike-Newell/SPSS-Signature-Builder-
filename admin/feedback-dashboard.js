/* Run by opening feedback-dashboard.html locally. No network requests. */
(function () {
  "use strict";
  const core = window.SPSSFeedbackCore;
  const $ = id => document.getElementById(id);
  let summary = null;

  function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function clear(id) { $(id).replaceChildren(); }
  function chart(id, counts, options) {
    clear(id);
    const entries = Object.entries(counts).filter(([k, v]) => v > 0 || !options?.omitZero);
    if (!entries.length) { $(id).append(node("p", "No responses in this category.", "small")); return; }
    const max = Math.max(1, ...entries.map(([, v]) => v));
    entries.forEach(([key, value]) => {
      const row = node("div", undefined, "bar-row");
      const label = node("span", options?.label?.[key] || core.labels[key] || key, "bar-label");
      const track = node("div", undefined, "bar-track");
      const fill = node("div", undefined, "bar-fill");
      fill.style.width = (100 * value / max) + "%";
      track.append(fill);
      row.append(label, track, node("span", String(value), "bar-value"));
      $(id).append(row);
    });
  }
  function metric(value, title) {
    const outer = node("div", undefined, "metric");
    outer.append(node("strong", value), node("span", title));
    $("metrics").append(outer);
  }
  function render() {
    if (!summary) return;
    $("dashboard").hidden = false;
    clear("metrics");
    const n = summary.rows, installed = summary.installed;
    metric(String(n), "Valid responses");
    metric(installed + " / " + n, "Reported signature installation");
    metric(core.fraction(summary.usefulCount, installed), "Quite or very useful, among installers");
    metric(core.fraction(summary.savedFiveCount, summary.usableTimeCount), "Estimated saving ≥5 minutes, among installers with usable estimates");
    chart("usageChart", summary.usage);
    chart("usefulnessChart", summary.usefulness);
    chart("timeChart", summary.time);
    const port = {}, small = [];
    Object.entries(summary.portfolio).forEach(([key, count]) => {
      if (count >= 5) port[key] = count;
      else if (count > 0) small.push(count);
    });
    if (small.length) port.small_groups = small.reduce((a, b) => a + b, 0);
    chart("portfolioChart", port, { label: {small_groups:"Areas with <5 responses each"}, omitZero:true });
    chart("barrierChart", summary.barriers, {label:{other:"Other reason"}});
    chart("themesChart", summary.themes, { omitZero:true });
    chart("trendChart", Object.fromEntries(Object.entries(summary.trends).sort(([a],[b]) => a.localeCompare(b))), {omitZero:true});
    clear("comments");
    if (!summary.comments.length) $("comments").append(node("li", "No optional comments."));
    else summary.comments.slice(0, 100).forEach(text => $("comments").append(node("li", text)));
    if (summary.comments.length > 100) $("comments").append(node("li", (summary.comments.length - 100) + " further comments are omitted from this on-screen view."));
    $("reportText").textContent = core.report(summary, $("period").value.trim());
  }
  function download(name, body, mime) {
    const blob = new Blob([body], { type:mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }
  $("csvFile").addEventListener("change", async function () {
    const file = this.files?.[0];
    if (!file) return;
    $("status").textContent = "Reading file locally…";
    try {
      if (file.size > 5 * 1024 * 1024) throw new Error("This file is unexpectedly large (over 5 MB).");
      const rows = core.parseCSV(await file.text());
      summary = core.analyse(rows);
      if (!summary.rows) throw new Error("No valid Version 1.0 responses were found in this CSV.");
      $("status").textContent = summary.rows + " valid responses loaded." +
        (summary.excluded ? " " + summary.excluded + " invalid/incomplete rows excluded." : "") +
        " All analysis remains on this device.";
      render();
    } catch (error) {
      summary = null;
      $("dashboard").hidden = true;
      $("status").textContent = "Could not analyse file: " + (error.message || "Unknown error");
    }
  });
  $("period").addEventListener("input", () => { if (summary) $("reportText").textContent = core.report(summary, $("period").value.trim()); });
  $("downloadReport").addEventListener("click", () => {
    if (summary) download("signature-studio-impact-report.txt", $("reportText").textContent, "text/plain;charset=utf-8");
  });
  $("downloadMetrics").addEventListener("click", () => {
    if (!summary) return;
    const metrics = [
      ["metric", "value"],
      ["valid_responses", summary.rows],
      ["excluded_responses", summary.excluded],
      ["reported_installed", summary.installed],
      ["quite_or_very_useful", summary.usefulCount],
      ["installer_denominator", summary.installed],
      ["saved_at_least_five_minutes", summary.savedFiveCount],
      ["usable_time_denominator", summary.usableTimeCount],
      ["conservative_estimated_minutes", summary.conservativeMinutes]
    ];
    const sharedPortfolio = {}, smallPortfolioTotal = Object.values(summary.portfolio).filter(v => v > 0 && v < 5).reduce((a,b) => a+b,0);
    Object.entries(summary.portfolio).forEach(([k,v]) => { if (v >= 5) sharedPortfolio[k] = v; });
    if (smallPortfolioTotal) sharedPortfolio.small_groups_combined = smallPortfolioTotal;
    for (const [name, items] of [["usage",summary.usage],["portfolio",sharedPortfolio],["usefulness",summary.usefulness],["time_saved",summary.time],["benefit",summary.benefits],["barrier",summary.barriers],["theme",summary.themes]]) {
      for (const [key, count] of Object.entries(items)) metrics.push([name + "_" + key.replace(/[^a-zA-Z0-9_]/g,"_"), count]);
    }
    download("signature-studio-metrics.csv", metrics.map(row => row.join(",")).join("\r\n") + "\r\n", "text/csv;charset=utf-8");
  });
  $("printReport").addEventListener("click", () => { if (summary) window.print(); });
}());