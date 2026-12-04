export type RsvpEvent = "wedding" | "reception";

export interface RsvpPayload {
  name: string;
  attending: "yes" | "no";
  events: RsvpEvent[];
  guestCount: number;
  message: string;
}

export interface RsvpResult {
  success: boolean;
  /** True once the Google Sheet webhook is configured and the request was sent. */
  persisted: boolean;
}

/**
 * Submissions are posted to a Google Sheet via a Google Apps Script web app.
 *
 * Setup (one-time):
 * 1. Create a Google Sheet. Add a tab named "RSVPs" with header row:
 *    Timestamp | Attending | Events | Name | Guests | Message
 * 2. In the Sheet: Extensions -> Apps Script. Replace the default code with:
 *
 *    function doPost(e) {
 *      var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("RSVPs");
 *      var data = JSON.parse(e.postData.contents);
 *      sheet.appendRow([
 *        new Date(),
 *        data.name,
 *        data.attending,
 *        data.events.join(", "),
 *        data.guestCount,
 *        data.message
 *      ]);
 *      return ContentService.createTextOutput(JSON.stringify({ success: true }))
 *        .setMimeType(ContentService.MimeType.JSON);
 *    }
 *
 * 3. Deploy -> New deployment -> select type "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    Click Deploy, authorise it, then copy the "Web app URL".
 * 4. Paste that URL as SHEET_WEBHOOK_URL below.
 *
 * Note: the request uses mode "no-cors" (required for Apps Script web apps
 * without extra CORS config), so the response is opaque — we cannot read
 * back a real success/failure status from Google. If the fetch doesn't
 * throw, we treat it as delivered.
 */
const SHEET_WEBHOOK_URL = ""; // <-- paste your deployed Apps Script web app URL here

export async function submitRsvp(payload: RsvpPayload): Promise<RsvpResult> {
  if (!payload.name.trim()) {
    return { success: false, persisted: false };
  }

  if (!SHEET_WEBHOOK_URL) {
    // No webhook configured yet — simulate success locally so the UI remains testable.
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { success: true, persisted: false };
  }

  try {
    await fetch(SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    return { success: true, persisted: true };
  } catch {
    return { success: false, persisted: false };
  }
}
