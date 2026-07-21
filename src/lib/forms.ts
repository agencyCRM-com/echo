import { SHEETS_ENDPOINT } from './config';

/**
 * Posts form fields to the Google Apps Script Web App, which appends a row to
 * the sheet. Sent as application/x-www-form-urlencoded so Apps Script populates
 * `e.parameter`; `no-cors` avoids the CORS preflight Apps Script can't answer
 * (the response is opaque, so success = the request didn't throw).
 *
 * `honeypot` is the value of a hidden anti-spam field (empty for real users),
 * and `startedAt` is when the form was rendered — both are forwarded so the
 * server can silently drop bot submissions.
 */
export async function submitToSheet(
	data: Record<string, string>,
	opts: { honeypot: string; startedAt: number }
): Promise<void> {
	if (!SHEETS_ENDPOINT) {
		throw new Error('SHEETS_ENDPOINT is not configured in src/lib/config.ts');
	}

	const payload = {
		...data,
		company_website: opts.honeypot,
		elapsedMs: String(Date.now() - opts.startedAt)
	};

	await fetch(SHEETS_ENDPOINT, {
		method: 'POST',
		mode: 'no-cors',
		body: new URLSearchParams(payload)
	});
}
