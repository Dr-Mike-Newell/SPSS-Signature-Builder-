const assert = require("node:assert/strict");
const {parseCSV, normalise, analyse, report, categorise, fraction} = require("../admin/feedback-core.js");
const csv = [
  "form_version,usage,portfolio,usefulness,time_saved,benefit,barrier,comment,created_at",
  '1.0,installed,sport,very,5_10,appearance,,"Very clear, quick to install",2026-12-03T12:00:00Z',
  '1.0,installed,psychology,quite,11_20,ease,,"Better Outlook logos",2026-12-04T12:00:00Z',
  '1.0,created,criminology,,,,technical,"Could not copy",2026-12-05T12:00:00Z',
  '1.0,not_used,other,,,,not_needed,,2026-12-05T14:00:00Z',
  '1.0,installed,sport,very,,appearance,,"Invalid missing field",'
].join("\r\n");
const parsed = parseCSV("\uFEFF" + csv);
assert.equal(parsed.length, 5);
const s = analyse(parsed);
assert.equal(s.rows, 4);
assert.equal(s.excluded, 1);
assert.equal(s.installed, 2);
assert.equal(s.usefulCount, 2);
assert.equal(s.savedFiveCount, 2);
assert.equal(s.usableTimeCount, 2);
assert.equal(s.conservativeMinutes, 16);
assert.equal(s.usage.installed, 2);
assert.equal(s.usage.created, 1);
assert.equal(s.usage.not_used, 1);
assert.equal(s.barriers.technical, 1);
assert.equal(s.portfolio.mentalhealth || 0, 0);
assert.equal(s.trends["2026-12"], 4);
assert.equal(s.themes["Technical / installation"], 3);
assert.equal(fraction(1, 4), "25%");
assert.equal(fraction(0, 0), "not available");
assert.deepEqual(categorise("Please add another logo"), ["Branding / layout", "Feature requests"]);
assert.equal(normalise({form_version:"1.0",usage:"installed",portfolio:"sport"}), null);
assert.equal(normalise({form_version:"1.0",usage:"created",portfolio:"sport",barrier:"technical"}).usage, "created");
assert.equal(parseCSV('usage,portfolio\n"quoted, ""value""",x')[0].usage, 'quoted, "value"'.toString());
assert.throws(() => parseCSV('usage,portfolio\n"missing'), /Unclosed quotation/);
assert.throws(() => parseCSV("foo,bar\nx,y"), /required usage and portfolio/);
const text = report(s, "December 2026");
assert.match(text, /4 valid staff responses/);
assert.match(text, /2 of 2/);
assert.match(text, /16 minutes/);
assert.match(text, /self-selected/i);
assert.match(text, /not staff-population adoption rates/i);
assert.ok(!text.includes("Criminology / Social Sciences: 1"), "Small portfolio cells must be suppressed in a circulated report");
assert.ok(!text.includes("Very clear, quick to install"), "Report must not export raw comments");
console.log("PASS: CSV parsing, conditional validation, counts, denominators, privacy and report");
