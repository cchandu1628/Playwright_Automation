import * as XLSX from "xlsx";
import path from "path";

export function readExcel<T = Record<string, any>>(
  fileName: string,
  sheetName?: string,
): T[] {
  //Step 1 build the full path to excel file
  const filePath = path.resolve(process.cwd(), "test-data", fileName);

  //Step 2 open the excel file
  const workbook = XLSX.readFile(filePath);

  //Step 3 :pick the sheet
  const sheet = workbook.Sheets[sheetName ?? workbook.SheetNames[0]!];
  if (!sheet) {
    throw new Error(`Sheet not found: ${sheetName ?? workbook.SheetNames[0]}`);
  }

  //convert the sheet rows into array of objects
  return XLSX.utils.sheet_to_json<T>(sheet, { defval: "" });
}
