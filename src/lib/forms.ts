import { SHEETS_ENDPOINT } from './config';

/**
 * Posts form fields to the Google Apps Script Web App, which appends a row to
 * the sheet. Sent as application/x-www-form-urlencoded so Apps Script populates
 * `e.parameter`; `no-cors` avoids the CORS preflight Apps Script can't answer
 * (the response is opaque, so success = the request didn't throw).
 */
export async function submitToSheet(data: Record<string, string>): Promise<void> {
	if (!SHEETS_ENDPOINT) {
		throw new Error('SHEETS_ENDPOINT is not configured in src/lib/config.ts');
	}

	await fetch(SHEETS_ENDPOINT, {
		method: 'POST',
		mode: 'no-cors',
		body: new URLSearchParams(data)
	});
}
