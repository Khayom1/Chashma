import assert from "node:assert/strict";
import { test } from "node:test";
import { LEXICON } from "./lexicon.ts";
import { makeRound, reducer } from "./logic.ts";

test("rounds have three unique options even when RNG repeats", () => {
  for (const value of [0, 0.25, 0.5, 0.75, 0.999999]) {
    const round = makeRound(1, "calm", undefined, () => value);
    assert.equal(round.options.length, 3);
    assert.equal(new Set(round.options.map((option) => option.text)).size, 3);
    const correct = round.options.filter((option) => option.correct);
    assert.equal(correct.length, 1);
    assert.equal(correct[0]?.text, round.trio[round.targetLang]);
    assert.notEqual(round.promptLang, round.targetLang);
    for (const option of round.options.filter((item) => !item.correct)) {
      assert.ok(![round.trio.tg, round.trio.ru, round.trio.en].includes(option.text));
    }
  }
});

test("previous word is excluded rather than retried", () => {
  for (const entry of LEXICON) {
    const round = makeRound(1, "rush", entry.id, () => 0);
    assert.notEqual(round.trio.id, entry.id);
    assert.equal(round.options.length, 3);
  }
});

test("a pick at the deadline counts as one timeout even before the next animation frame", () => {
  for (const mode of ["calm", "rush"] as const) {
    const state = reducer({ screen: "menu" }, { type: "start", mode });
    assert.ok(state.screen === "play");
    const index = state.play.round.options.findIndex((option) => option.correct);
    const timeout = reducer(state, { type: "timeout" });
    for (const timeLeft of [0, -0.001]) {
      const late = reducer(state, { type: "pick", index, timeLeft });
      assert.deepEqual(late, timeout);
      assert.equal(reducer(late, { type: "timeout" }), late);
    }
    const early = reducer(state, { type: "pick", index, timeLeft: 0.001 });
    assert.ok(early.screen === "play" && early.play.status === "hit");
  }
});
