import test from "node:test";
import assert from "node:assert/strict";
import {
  formatProjectBrief,
  isSafePublicWebhookUrl,
  validateContactForm,
  validateStrategizePrompt,
} from "./validation";

test("validateContactForm rejects empty required fields with helpful messages", () => {
  const res = validateContactForm({
    name: "",
    email: "not-an-email",
    business: "A",
    projectType: "",
    description: "Too short",
  });

  assert.equal(res.valid, false);
  assert.ok(res.errors.name);
  assert.ok(res.errors.email);
  assert.ok(res.errors.business);
  assert.ok(res.errors.projectType);
  assert.ok(res.errors.description);
});

test("validateContactForm accepts valid normalized project inquiry", () => {
  const res = validateContactForm({
    name: "  Amara Okafor  ",
    email: "amara@example.com",
    business: "Vela Botanicals",
    projectType: "E-commerce Storefront",
    description: "We are launching a new skincare line on Shopify and need custom product storytelling.",
    budget: "$5,000 - $10,000",
  });

  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
  assert.equal(res.normalized.name, "Amara Okafor");
});

test("validateStrategizePrompt enforces minimum and maximum query lengths", () => {
  assert.equal(validateStrategizePrompt("hi", "E-commerce").valid, false);
  const ok = validateStrategizePrompt(
    "How should we structure product bundles and visual storytelling for a luxury skincare store?",
    "E-commerce"
  );
  assert.equal(ok.valid, true);
});

test("formatProjectBrief renders complete plain-text summary", () => {
  const summary = formatProjectBrief(
    {
      name: "Daniel",
      email: "daniel@example.com",
      business: "Studio North",
      projectType: "Business Website",
      description: "Rebuilding our digital positioning and service clarity.",
      budget: "Flexible",
    },
    "CSH-TEST-1"
  );

  assert.match(summary, /CSH-TEST-1/);
  assert.match(summary, /Studio North/);
  assert.match(summary, /Business Website/);
});

test("isSafePublicWebhookUrl blocks loopback and private network addresses", () => {
  assert.equal(isSafePublicWebhookUrl("https://hooks.example.com/contact"), true);
  assert.equal(isSafePublicWebhookUrl("http://127.0.0.1:8080/hook"), false);
  assert.equal(isSafePublicWebhookUrl("http://169.254.169.254/latest/meta-data"), false);
  assert.equal(isSafePublicWebhookUrl("http://192.168.1.10/api"), false);
  assert.equal(isSafePublicWebhookUrl("javascript:alert(1)"), false);
});
