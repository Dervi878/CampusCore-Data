// CampusCore — Google Sheets Auto-Sync Script
// 1. Create a new Google Sheet in Google Drive (e.g. "CampusCore Records")
// 2. Click Extensions > Apps Script
// 3. Delete any existing code, paste this whole script, and click Save
// 4. Click Deploy > New deployment > Select type: Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 5. Click Deploy, authorize it, and copy the "Web app URL"
// 6. Paste that URL inside the CampusCore App (Records tab > Google Sheet Sync)

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = data.formType === "job" ? "Teacher_Jobs" : "Admissions";
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      if (data.formType === "job") {
        sheet.appendRow(["Date", "School", "Job Title", "Name", "Qualification", "Experience", "Phone", "Note"]);
      } else {
        sheet.appendRow(["Date", "School", "Student Name", "Father Name", "Class", "Age/DOB", "Phone", "Address"]);
      }
    }
    if (data.formType === "job") {
      sheet.appendRow([data.date, data.school, data.jobTitle, data.name, data.qual, data.exp, data.phone, data.note]);
    } else {
      sheet.appendRow([data.date, data.school, data.name, data.father, data.cls, data.age, data.phone, data.address]);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput("CampusCore Sync Active").setMimeType(ContentService.MimeType.TEXT);
}