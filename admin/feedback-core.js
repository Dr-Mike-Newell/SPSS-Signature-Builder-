/* Offline-only, dependency-free analysis of the Signature Studio Netlify Forms CSV. */
(function (root) {
  "use strict";
  const labels = {
    installed: "Installed", created: "Created, not installed", tried: "Tried, not completed", not_used: "Not used",
    sport: "Sport", psychology: "Psychology", criminology: "Criminology / Social Sciences", other: "School-wide / Other", prefer_not: "Prefer not to say",
    very: "Very useful", quite: "Quite useful", little: "A little useful", not: "Not useful",
    none: "None", under_5: "Under 5 minutes", "5_10": "5–10 minutes", "11_20": "11–20 minutes", over_20: "Over 20 minutes", unsure: "Not sure",
    appearance: "Professional appearance", ease: "Ease of use", branding: "Branding and logos", time: "Time saving",
    not_needed: "No new signature needed", unaware: "Not aware of tool", technical: "Technical difficulty"
  };
  const values = {
    usage: ["installed", "created", "tried", "not_used"],
    portfolio: ["sport", "psychology", "criminology", "other", "prefer_not"],
    usefulness: ["very", "quite", "little", "not"],
    time_saved: ["none", "under_5", "5_10", "11_20", "over_20", "unsure"],
    benefit: ["appearance", "ease", "branding", "time", "none"],
    barrier: ["not_needed", "unaware", "technical", "other"]
  };
  function parseCSV(source) {
    const text = String(source || "").replace(/^\uFEFF/, "");
    const rows = [], row = [];
    let cell = "", quoted = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (quoted) {
        if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') {
        if (cell.trim() !== "") throw new Error("Malformed CSV quotation.");
        quoted = true;
      } else if (ch === ",") {
        row.push(cell); cell = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && text[i + 1] === "\n") i++;
        row.push(cell); cell = "";
        if (row.some(value => value !== "")) rows.push(row.slice());
        row.length = 0;
      } else cell += ch;
    }
    if (quoted) throw new Error("Unclosed quotation in CSV.");
    row.push(cell);
    if (row.some(value => value !== "")) rows.push(row);
    if (!rows.length) return [];
    const headings = rows.shift().map(value => value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""));
    if (!headings.includes("usage") || !headings.includes("portfolio"))
      throw new Error("The CSV does not contain the required usage and portfolio fields. Export the signature-studio-feedback form.");
    return rows.map(cells => Object.fromEntries(headings.map((key, i) => [key, cells[i] || ""])));
  }
  function read(record, ...keys) {
    for (const key of keys) {
      if (record[key] !== undefined && String(record[key]).trim() !== "") return String(record[key]).trim();
    }
    return "";
  }
  function normalise(record) {
    const version = read(record, "form_version");
    if (version !== "1.0") return null;
    const usage = read(record, "usage"), portfolio = read(record, "portfolio");
    if (!values.usage.includes(usage) || !values.portfolio.includes(portfolio)) return null;
    const installed = usage === "installed";
    const usefulness = read(record, "usefulness");
    const time_saved = read(record, "time_saved");
    const benefit = read(record, "benefit");
    const barrier = read(record, "barrier");
    if (installed && (!values.usefulness.includes(usefulness) || !values.time_saved.includes(time_saved) || !values.benefit.includes(benefit))) return null;
    if (!installed && !values.barrier.includes(barrier)) return null;
    const date = read(record, "created_at", "submitted_at", "date", "created", "submission_date");
    const comment = read(record, "comment").slice(0, 280);
    return { usage, portfolio, usefulness: installed ? usefulness : "", time_saved: installed ? time_saved : "", benefit: installed ? benefit : "", barrier: installed ? "" : barrier, date, comment };
  }
  function tally(rows, key, permitted) {
    const result = Object.fromEntries(permitted.map(k => [k, 0]));
    rows.forEach(row => { if (Object.hasOwn(result, row[key])) result[row[key]]++; });
    return result;
  }
  function categorise(text) {
    const s = text.toLowerCase(), hits = [];
    if (/\b(password|login|sign[\s-]?in|access|locked|authentication)\b/.test(s)) hits.push("Access / authentication");
    if (/\b(outlook|paste|copy|clipboard|error|broken|browser|mobile|install|load|technical|bug)\b/.test(s)) hits.push("Technical / installation");
    if (/\b(logo|font|layout|spacing|design|size|image|colour|color|brand|appearance)\b/.test(s)) hits.push("Branding / layout");
    if (/\b(add|feature|option|link|custom|choice|more|include|wish|need)\b/.test(s)) hits.push("Feature requests");
    return hits.length ? hits : ["Other / uncategorised"];
  }
  function analyse(rawRows) {
    const rows = rawRows.map(normalise).filter(Boolean);
    const valid = rows.length, installed = rows.filter(r => r.usage === "installed");
    const usefulness = tally(installed, "usefulness", values.usefulness);
    const time = tally(installed, "time_saved", values.time_saved);
    const benefits = tally(installed, "benefit", values.benefit);
    const barriers = tally(rows.filter(r => r.usage !== "installed"), "barrier", values.barrier);
    const estimatedMinutes = 5 * time["5_10"] + 11 * time["11_20"] + 20 * time.over_20;
    const themes = {};
    const comments = [];
    const trends = {};
    rows.forEach(r => {
      if (r.comment) {
        comments.push(r.comment);
        categorise(r.comment).forEach(theme => { themes[theme] = (themes[theme] || 0) + 1; });
      }
      const stamp = Date.parse(r.date);
      if (Number.isFinite(stamp)) {
        const month = new Date(stamp).toISOString().slice(0, 7);
        trends[month] = (trends[month] || 0) + 1;
      }
    });
    return {
      rows: valid, excluded: rawRows.length - valid, installed: installed.length,
      usage: tally(rows, "usage", values.usage),
      portfolio: tally(rows, "portfolio", values.portfolio),
      usefulness, time, benefits, barriers, themes, comments, trends,
      usefulCount: usefulness.very + usefulness.quite,
      savedFiveCount: time["5_10"] + time["11_20"] + time.over_20,
      usableTimeCount: installed.length - time.unsure,
      conservativeMinutes: estimatedMinutes
    };
  }
  function fraction(a, b) { return b ? String(Math.round(100 * a / b)) + "%" : "not available"; }
  function biggest(counts) {
    const pairs = Object.entries(counts).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    return pairs.length ? (labels[pairs[0][0]] || pairs[0][0]) + " (" + pairs[0][1] + ")" : "none reported";
  }
  function report(s, period) {
    const n = s.rows, installed = s.installed;
    const represented = Object.entries(s.portfolio).filter(([k, v]) => k !== "prefer_not" && v > 0).length;
    const smallPortfolioTotal = Object.values(s.portfolio).filter(v => v > 0 && v < 5).reduce((a, b) => a + b, 0);
    return [
      "SIGNATURE STUDIO: STAFF FEEDBACK AND IMPACT EVALUATION",
      period ? "Evaluation period: " + period : "Evaluation period: not specified",
      "Questionnaire: Version 1.0 | Date prepared: " + new Date().toISOString().slice(0, 10),
      "",
      "EXECUTIVE SUMMARY",
      n + " valid staff responses were received; " + installed + " (" + fraction(installed, n) + ") reported installing a signature.",
      s.usefulCount + " of " + installed + " (" + fraction(s.usefulCount, installed) + ") rated the tool quite or very useful.",
      s.savedFiveCount + " of " + s.usableTimeCount + " respondents with a usable time estimate reported saving at least five minutes.",
      "A conservative illustrative sum of the lower bounds of the selected time-saving categories is " + s.conservativeMinutes + " minutes across responding installers. This is self-reported, not directly observed, and excludes uncertain and under-five-minute responses.",
      "",
      "REPORTED ADOPTION",
      ...Object.entries(s.usage).map(([k, v]) => (labels[k] || k) + ": " + v + " / " + n),
      "",
      "SCHOOL AREAS REPRESENTED",
      "Represented School areas: " + represented + " of four named areas (not a staff-population adoption rate).",
      ...Object.entries(s.portfolio).filter(([, v]) => v >= 5).map(([k, v]) => (labels[k] || k) + ": " + v),
      ...(smallPortfolioTotal ? ["Smaller categories (fewer than five responses each), combined: " + smallPortfolioTotal] : []),
      "These are response counts, not staff-population adoption rates. Small groups are suppressed in circulated breakdowns.",
      "",
      "VALUE AND EFFICIENCY",
      ...Object.entries(s.usefulness).map(([k, v]) => (labels[k] || k) + ": " + v),
      ...Object.entries(s.time).map(([k, v]) => (labels[k] || k) + ": " + v),
      "Most frequently selected benefit: " + biggest(s.benefits),
      "",
      "BARRIERS",
      ...Object.entries(s.barriers).map(([k, v]) => (k === "other" ? "Other reason" : labels[k] || k) + ": " + v),
      "",
      "IMPROVEMENT THEMES (indicative keyword coding)",
      ...Object.entries(s.themes).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ": " + v),
      s.comments.length ? "Optional comments received: " + s.comments.length + " (not reproduced here)" : "No optional comments received.",
      "",
      "METHOD AND LIMITATIONS",
      "Voluntary, self-selected staff questionnaire. The denominator for overall responses is " + n + "; for installer-specific value questions it is " + installed + ".",
      "No verified staff population denominator, independent measure of installations or counterfactual comparison was collected.",
      "Do not generalise response proportions to the entire School or infer causal impact from these data alone.",
      "Small portfolio subgroups should not be profiled individually in circulated reports.",
      s.excluded ? "Excluded invalid/incomplete rows: " + s.excluded : "No invalid rows were excluded.",
      "",
      "SUGGESTED NEXT STEPS",
      "Review recurring technical barriers, verify the most common enhancement requests, and repeat this short evaluation after major releases."
    ].join("\n");
  }
  const api = { parseCSV, normalise, analyse, report, labels, fraction, categorise };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SPSSFeedbackCore = api;
}(typeof globalThis !== "undefined" ? globalThis : this));