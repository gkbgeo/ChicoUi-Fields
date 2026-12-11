import assert from "node:assert/strict";
import test from "node:test";
import {
  checksOptionGrouping,
  chooseOptions,
  groupsOptions,
  removeDuplicatesByValue,
} from "../dist/option-utils.js";

test("groups options by their group name", () => {
  const groups = groupsOptions(
    [
      { value: "1", description: "One", group: "Numbers" },
      { value: "2", description: "Two", group: "Numbers" },
    ],
    true
  );

  assert.deepEqual(groups.Numbers.map((option) => option.value), ["1", "2"]);
});

test("detects grouped options and prefers non-empty filtered options", () => {
  const options = [{ value: "1", description: "One", group: "Numbers" }];
  const filtered = [{ value: "2", description: "Two" }];

  assert.equal(checksOptionGrouping(options), true);
  assert.deepEqual(chooseOptions(filtered, options), filtered);
  assert.deepEqual(chooseOptions([], options), options);
});

test("removes duplicate options by value, keeping the first", () => {
  const unique = removeDuplicatesByValue([
    { value: "1", description: "First" },
    { value: "1", description: "Duplicate" },
    { value: "2", description: "Second" },
  ]);

  assert.deepEqual(unique.map((option) => option.description), ["First", "Second"]);
});
