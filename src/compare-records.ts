export type RecordValue = string | number | boolean | null | undefined;
export type DataRecord = Record<string, RecordValue>;

export type FieldMismatch = {
  key: RecordValue;
  field: string;
  expected: RecordValue;
  actual: RecordValue;
};

export type ComparisonResult = {
  missing: RecordValue[];
  unexpected: RecordValue[];
  mismatched: FieldMismatch[];
};

// Normalize values only for comparison; the original values remain in mismatch output.
function normalize(value: RecordValue): RecordValue {
  if (typeof value !== "string") {
    return value;
  }

  const text = value.trim();
  // Number('') is 0, so reject empty text before checking numeric conversion.
  const numericValue = Number(text);
  if (text !== "" && Number.isFinite(numericValue)) {
    return numericValue;
  }

  return text.toLowerCase();
}

function indexRecords(
  records: DataRecord[],
  keyColumn: string,
  source: string,
): Map<RecordValue, DataRecord> {
  // Pair each row with one normalized key so row position never affects the result.
  const indexed = new Map<RecordValue, DataRecord>();

  for (let index = 0; index < records.length; index += 1) {
    const record = records[index];
    // console.log("Record at index", index, ":", record);
    const originalKey = record[keyColumn];
    // console.log(`Original key for record at index ${index}:`, originalKey);

    if (originalKey === null || originalKey === undefined) {
      throw new Error(
        `Missing key "${keyColumn}" in ${source} record at row ${index + 1}.`,
      );
    }

    const key = normalize(originalKey);
    if (key === null || key === undefined || key === "") {
      throw new Error(
        `Missing key "${keyColumn}" in ${source} record at row ${index + 1}.`,
      );
    }

    // Reject normalized duplicates because one key must identify exactly one row.
    if (indexed.has(key)) {
      throw new Error(
        `Duplicate key "${String(originalKey)}" in ${source} records.`,
      );
    }

    indexed.set(key, record);
  }

  return indexed;
}

export function compare_records(
  expected: DataRecord[],
  actual: DataRecord[],
  keyColumn: string,
): ComparisonResult {
  const expectedByKey = indexRecords(expected, keyColumn, "expected");
  // console.log("Expected Records Indexed by Key:", expectedByKey);
  const actualByKey = indexRecords(actual, keyColumn, "actual");
  // console.log("Actual Records Indexed by Key:", actualByKey);
  const missing: RecordValue[] = [];
  const unexpected: RecordValue[] = [];
  const mismatched: FieldMismatch[] = [];

  for (const [key, expectedRecord] of expectedByKey) {
    const actualRecord = actualByKey.get(key);

    if (!actualRecord) {
      missing.push(expectedRecord[keyColumn]);
      continue;
    }

    // Union fields so mismatches are found even if only one row contains a field.
    const fields = new Set([
      ...Object.keys(expectedRecord),
      ...Object.keys(actualRecord),
    ]);

    // console.log("Fields to compare for key", key, ":", fields);
    for (const field of fields) {
      if (field === keyColumn) {
        continue;
      }

      const expectedValue = expectedRecord[field];
      // console.log(
      //   `Comparing field "${field}" for key "${key}": expected =`,
      //   expectedValue,
      // );
      const actualValue = actualRecord[field];
      // console.log(
      //   `Comparing field "${field}" for key "${key}": actual =`,
      //   actualValue,
      // );

      if (normalize(expectedValue) !== normalize(actualValue)) {
        mismatched.push({
          key: expectedRecord[keyColumn],
          field,
          expected: expectedValue,
          actual: actualValue,
        });
      }
    }
  }

  for (const [key, actualRecord] of actualByKey) {
    if (!expectedByKey.has(key)) {
      unexpected.push(actualRecord[keyColumn]);
    }
  }

  const sortByText = (left: RecordValue, right: RecordValue) =>
    String(left).localeCompare(String(right));

  // Stable sorting keeps the returned report predictable regardless of input order.
  missing.sort(sortByText);
  unexpected.sort(sortByText);
  mismatched.sort(
    (left, right) =>
      sortByText(left.key, right.key) || left.field.localeCompare(right.field),
  );

  return { missing, unexpected, mismatched };
}
