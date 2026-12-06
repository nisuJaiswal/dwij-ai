import { expect, test } from "@playwright/test";
import path from "node:path";
import { compare_records } from "../src/compare-records";
import { loadCsvRecords } from "../src/csv-loader";

const dataDirectory = path.join(__dirname, "..", "src", "data");

test("compares the expected and actual policy CSV files", async () => {
  const expected = await loadCsvRecords(
    path.join(dataDirectory, "expected.csv"),
  );
  // console.log("Expected Records:", expected);
  const actual = await loadCsvRecords(path.join(dataDirectory, "actual.csv"));
  // console.log("Actual Records:", actual);

  const result = compare_records(expected, actual, "policy_id");
  // console.log("Results: ", result);
  expect(result).toEqual({
    missing: ["P1004"],
    unexpected: ["P1006"],
    mismatched: [
      {
        key: "P1003",
        field: "premium",
        expected: "980.00",
        actual: "890.00",
      },
      {
        key: "P1005",
        field: "status",
        expected: "Active",
        actual: "Cancelled",
      },
    ],
  });
  expect(
    compare_records(
      [...expected].reverse(),
      [...actual].reverse(),
      "policy_id",
    ),
  ).toEqual(result);
});

test("normalizes text and numeric values when matching rows", () => {
  const result = compare_records(
    [{ policy_id: " P1001 ", holder: "Asha Mehta ", premium: "1500" }],
    [{ policy_id: "p1001", holder: " asha mehta", premium: "1500.00" }],
    "policy_id",
  );

  expect(result).toEqual({ missing: [], unexpected: [], mismatched: [] });
});

test("throws a clear error when either input has duplicate keys", () => {
  expect(() =>
    compare_records(
      [{ policy_id: "P1001" }, { policy_id: "p1001" }],
      [],
      "policy_id",
    ),
  ).toThrow('Duplicate key "p1001" in expected records.');

  expect(() =>
    compare_records(
      [],
      [{ policy_id: "P1001" }, { policy_id: "p1001" }],
      "policy_id",
    ),
  ).toThrow('Duplicate key "p1001" in actual records.');
});
