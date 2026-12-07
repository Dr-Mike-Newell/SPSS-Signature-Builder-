import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const source = await readFile("netlify/edge-functions/feedback-validation.js", "utf8");
const {default:validate} = await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));
const base = "https://signature-studio.example.netlify.app";
let forwarded = 0;
const context = {next: async () => {forwarded++;return new Response("Forwarded",{status:200});}};
const post = async (body, headers={}) => validate(new Request(base+"/feedback.html",{
  method:"POST",headers:{"content-type":"application/x-www-form-urlencoded",...headers},
  body: typeof body==="string" ? body : new URLSearchParams(body).toString()
}),context);
const valid = {
 "form-name":"signature-studio-feedback",form_version:"1.0","bot-field":"",
 usage:"installed",portfolio:"psychology",usefulness:"very",time_saved:"5_10",benefit:"branding",comment:"Great"
};
assert.equal((await post(valid)).status,200);
assert.equal(forwarded,1);
assert.equal((await post({...valid,usage:"created"})).status,400,"An installer answer must not accompany non-use.");
assert.equal((await post({...valid,comment:"x".repeat(281)})).status,413);
assert.equal((await post({...valid,portfolio:"unknown"})).status,400);
assert.equal((await post({...valid,unused:"bad"})).status,400);
assert.equal((await post({...valid,"form-name":"malicious"})).status,400);
assert.equal((await post({...valid,"bot-field":"spam"})).status,400);
assert.equal((await post(valid,{origin:"https://evil.example"})).status,403);
assert.equal((await post("{}",{"content-type":"application/json"})).status,415);
assert.equal((await post({...valid,usage:"tried",usefulness:"",time_saved:"",benefit:"",barrier:"technical"})).status,200);
assert.equal(forwarded,2);
console.log("PASS: feedback edge request validation, origin, size and conditional fields");
