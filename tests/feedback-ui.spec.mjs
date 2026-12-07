import assert from "node:assert/strict";
import {chromium} from "playwright";

const browser = await chromium.launch({headless:true});
const page = await browser.newPage({viewport:{width:390,height:844}});
const errors = [];
page.on("pageerror", error => errors.push(error.message));
try {
  await page.goto("http://127.0.0.1:8765/feedback.html");
  assert.match(await page.title(), /Staff feedback/);
  assert.equal(await page.locator("#installedQuestions").isVisible(), false);
  assert.equal(await page.locator("#notInstalledQuestions").isVisible(), false);
  await page.locator('input[name="usage"][value="installed"]').check();
  assert.equal(await page.locator("#installedQuestions").isVisible(), true);
  assert.equal(await page.locator("#notInstalledQuestions").isVisible(), false);
  await page.locator('input[name="portfolio"][value="psychology"]').check();
  await page.locator('input[name="usefulness"][value="very"]').check();
  await page.locator('input[name="time_saved"][value="5_10"]').check();
  await page.locator('input[name="benefit"][value="branding"]').check();
  await page.locator("#comment").fill("A useful tool.");
  let requestBody;
  await page.route("**/feedback.html", route => {
    if (route.request().method() !== "POST") return route.continue();
    requestBody = route.request().postData();
    return route.fulfill({status:200,contentType:"text/plain",body:"Form received"});
  });
  await page.locator("#submitFeedback").click();
  await page.locator("#thanks").waitFor({state:"visible"});
  assert.ok(requestBody.includes("form-name=signature-studio-feedback"));
  assert.ok(requestBody.includes("usage=installed"));
  assert.ok(requestBody.includes("time_saved=5_10"));
  assert.ok(!requestBody.includes("barrier="), "Hidden responses must not be submitted");
  assert.ok(!requestBody.includes("staff_email"), "Staff signature personal details must not be submitted");
  console.log("PASS: responsive feedback questions, valid AJAX submission and thank-you");

  await page.goto("http://127.0.0.1:8765/feedback.html");
  await page.locator('input[name="usage"][value="tried"]').check();
  assert.equal(await page.locator("#installedQuestions").isVisible(), false);
  assert.equal(await page.locator("#notInstalledQuestions").isVisible(), true);
  await page.locator('input[name="portfolio"][value="sport"]').check();
  await page.locator('input[name="barrier"][value="technical"]').check();
  await page.unrouteAll();
  await page.route("**/feedback.html", route => route.request().method() === "POST"
    ? route.fulfill({status:503,body:"Server unavailable"}) : route.continue());
  await page.locator("#submitFeedback").click();
  await page.waitForFunction(() => document.getElementById("feedbackMessage").textContent.includes("could not be saved"));
  assert.match(await page.locator("#feedbackMessage").innerText(), /could not be saved/i);
  assert.equal(await page.locator("#thanks").isVisible(), false);
  console.log("PASS: non-installer routing and failed submission handling");

  await page.goto("http://127.0.0.1:8765/admin/feedback-dashboard.html");
  const csv = [
    "form_version,usage,portfolio,usefulness,time_saved,benefit,barrier,comment,created_at",
    '1.0,installed,sport,very,5_10,appearance,,"<script>window.hacked=1</script>",2026-12-01T12:00:00Z',
    '1.0,tried,psychology,,,,technical,"Could not paste in Outlook",2026-12-02T12:00:00Z'
  ].join("\r\n");
  await page.locator("#csvFile").setInputFiles({name:"synthetic.csv",mimeType:"text/csv",buffer:Buffer.from(csv)});
  await page.locator("#dashboard").waitFor({state:"visible"});
  assert.equal(await page.locator("#metrics .metric strong").first().innerText(), "2");
  assert.ok((await page.locator("#reportText").innerText()).includes("2 valid staff responses"));
  assert.ok((await page.locator("#comments").innerText()).includes("<script>window.hacked=1</script>"));
  assert.equal(await page.evaluate(() => window.hacked || 0), 0, "Comments must render as text, never HTML");
  await page.unrouteAll();
  await page.goto("http://127.0.0.1:8765/access.html?next=%2Ffeedback.html");
  await page.route("**/studio-auth", route => route.request().method() === "POST"
    ? route.fulfill({status:200,contentType:"application/json",body:'{"message":"Access granted."}'})
    : route.continue());
  await page.locator("#password").fill("LocalTestPassword2026!");
  await page.locator("#enter").click();
  await page.waitForURL("**/feedback.html");
  console.log("PASS: direct staff email link returns to feedback after login");
  assert.equal(errors.length, 0, "No unhandled client-side errors: " + errors.join(" | "));
  console.log("PASS: offline CSV dashboard, analysis and safe handling of comment text");
} finally {
  await browser.close();
}