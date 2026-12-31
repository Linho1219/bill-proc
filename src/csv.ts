import { DateTime } from "luxon";

export function formatCsvRow(fields: (string | Date)[]): string {
  return fields
    .map((field) => {
      // 使用导入模板要求的本地时间格式，避免系统区域设置引入逗号。
      if (field instanceof Date)
        return DateTime.fromJSDate(field).toFormat("yyyy-MM-dd HH:mm:ss");
      return /[",\r\n]/.test(field) ? `"${field.replaceAll('"', '""')}"` : field;
    })
    .join(",");
}
