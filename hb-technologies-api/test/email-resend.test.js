const { test, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");

// Resend configured, SMTP and webhook not, so Resend is the only provider.
Object.assign(process.env, {
  NODE_ENV: "test",
  JWT_SECRET: "test-secret-that-is-long-enough-123456",
  RESEND_API_KEY: "re_test_key",
  RESEND_FROM: "Vizia <notifications@vizia.co.ke>",
  EMAIL_TO: "inbox@example.com",
  EMAIL_HOST: "",
  EMAIL_WEBHOOK_URL: "",
});

// Keep logging off the filesystem and Supabase during the test.
const loggerId = require.resolve(path.join(__dirname, "..", "src", "utils", "logger.js"));
require.cache[loggerId] = {
  id: loggerId,
  filename: loggerId,
  loaded: true,
  exports: { logEmailEvent() {}, logApiError() {} },
};

const { sendConsultationEmail } = require("../src/config/email");

const consultation = {
  name: "Jane <b>Doe</b>",
  email: "jane@example.com",
  phone: "",
  company: "",
  service: "Web Development",
  message: "Hello",
  source: "contact",
};

let calls;
beforeEach(() => {
  calls = [];
});

function mockFetch(status, body) {
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return { ok: status >= 200 && status < 300, status, text: async () => JSON.stringify(body) };
  };
}

test("sends consultation notifications through the Resend API", async () => {
  mockFetch(200, { id: "email_123" });

  const result = await sendConsultationEmail(consultation, "203.0.113.5");

  assert.deepEqual(result, { sent: true, messageId: "email_123" });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.resend.com/emails");
  assert.equal(calls[0].init.headers.Authorization, "Bearer re_test_key");

  const payload = JSON.parse(calls[0].init.body);
  assert.equal(payload.from, "Vizia <notifications@vizia.co.ke>");
  assert.deepEqual(payload.to, ["inbox@example.com"]);
  assert.equal(payload.reply_to, "jane@example.com");
  assert.match(payload.html, /Jane &lt;b&gt;Doe&lt;\/b&gt;/);
  assert.match(payload.text, /Web Development/);
});

test("reports Resend's error message when the send is rejected", async () => {
  mockFetch(403, { statusCode: 403, message: "The vizia.co.ke domain is not verified." });

  const result = await sendConsultationEmail(consultation);

  assert.equal(result.sent, false);
  assert.match(result.error, /domain is not verified/);
});
