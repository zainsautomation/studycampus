import assert from "node:assert/strict";
import { test } from "node:test";
import { canParticipateInPosts } from "./post-access.ts";

test("verified students can participate in Posts", () => {
  assert.equal(canParticipateInPosts(false, true), true);
});

test("unverified students remain view-only in Posts", () => {
  assert.equal(canParticipateInPosts(false, false), false);
});

test("admins retain Posts access", () => {
  assert.equal(canParticipateInPosts(true, false), true);
});