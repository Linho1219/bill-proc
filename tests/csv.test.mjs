import assert from "node:assert/strict";
import { test } from "node:test";
import { formatCsvRow } from "../src/csv.ts";

test("日期使用本地时间和导入模板格式，不受英文区域设置影响", () => {
  const time = new Date(2026, 0, 4, 0, 5, 7);
  time.toLocaleString = () => "1/4/2026, 12:05:07 AM";
  const row = formatCsvRow([
    "支出", time, "餐饮", "早餐", "12.34", "校园卡", ...Array(8).fill(""),
  ]);
  assert.equal(row, "支出,2026-01-04 00:05:07,餐饮,早餐,12.34,校园卡,,,,,,,,");
});

test("逗号、双引号和换行保留在原字段内，空列不丢失", () => {
  assert.equal(
    formatCsvRow(["", "午餐,加菜", '他选了"A"', "甲\r乙", "丙\n丁", ""]),
    ',"午餐,加菜","他选了""A""","甲\r乙","丙\n丁",',
  );
});
