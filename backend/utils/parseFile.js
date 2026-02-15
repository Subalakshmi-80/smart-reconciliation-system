const fs = require("fs");
const csv = require("csv-parser");
const XLSX = require("xlsx");

exports.parseFile = (filePath) => {
  return new Promise((resolve, reject) => {
    if (!filePath) return reject(new Error("No file path provided"));

    try {
      if (filePath.endsWith(".csv")) {
        const results = [];
        fs.createReadStream(filePath)
          .pipe(csv())
          .on("data", (data) => results.push(data))
          .on("end", () => resolve(results))
          .on("error", (err) => reject(err));
      } else if (filePath.endsWith(".xlsx")) {
        const workbook = XLSX.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        if (!sheetName) return reject(new Error("No sheets in XLSX file"));

        const sheet = workbook.Sheets[sheetName];
        const data = XLSX.utils.sheet_to_json(sheet);
        resolve(data);
      } else {
        reject(new Error("Unsupported file type"));
      }
    } catch (err) {
      console.error("Error in parseFile:", err);
      reject(err);
    }
  });
};
