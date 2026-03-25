import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Alert, Platform } from 'react-native';

import { COMPANY } from '@/constants/limecast';
import type { StoredProfile } from '@/lib/storage';

export type OrderPdfLine = { title: string; description: string };

export type OrderPdfPayload = {
  reference: string;
  formattedDate: string;
  lines: OrderPdfLine[];
  preferredSlot: string;
  notes: string;
  profile: StoredProfile;
};

export const escapeHtml = (text: string): string => {
  if (!text) return '';
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m] ?? m);
};

export const generateReference = (prefix: string = 'LC'): string => {
  const d = new Date();
  return `${prefix}-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(d.getTime()).slice(-4)}`;
};

const linesHtml = (lines: OrderPdfLine[]): string =>
  lines
    .map(
      (l) => `
    <tr>
      <td>${escapeHtml(l.title)}</td>
      <td>${escapeHtml(l.description)}</td>
    </tr>`
    )
    .join('');

/** Web: expo-print’s `printToFileAsync` does not produce a PDF (it calls `window.print()` with no HTML). Use a hidden iframe so the order HTML is printed / saved as PDF from the browser. */
function printHtmlInHiddenFrame(html: string): void {
  if (typeof document === 'undefined') return;
  const iframe = document.createElement('iframe');
  iframe.setAttribute(
    'style',
    'position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none;'
  );
  document.body.appendChild(iframe);
  const win = iframe.contentWindow;
  const doc = win?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  const cleanup = () => {
    try {
      document.body.removeChild(iframe);
    } catch {
      /* already removed */
    }
  };
  setTimeout(() => {
    try {
      win?.focus();
      win?.print();
    } finally {
      setTimeout(cleanup, 800);
    }
  }, 200);
}

export const buildOrderPdfHtml = (data: OrderPdfPayload): string => {
  const welcome =
    'Welcome to LimeCast — thank you for choosing RADIOLIME LTD for your broadcasting journey. This document summarises your request; our team will follow up with next steps.';

  const companyBlock = `
    ${escapeHtml(COMPANY.name)} — ${escapeHtml(COMPANY.tagline)}
    <br/>${escapeHtml(COMPANY.address)}
    <br/>${escapeHtml(COMPANY.email)} · ${escapeHtml(COMPANY.phone)}
    <br/>${escapeHtml(COMPANY.website)}
  `;

  const thankYou =
    'Thank you for trusting LimeCast. We are honoured to amplify your signal with care, clarity, and craft. — RADIOLIME LTD';

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>LimeCast Order Summary</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          @page { margin: 15mm; size: A4; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            color: #0c0f0e;
            background: #ffffff;
            line-height: 1.55;
            font-size: 11px;
          }
          .header-top {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 16px;
            padding-bottom: 14px;
            border-bottom: 2px solid #14532d;
            margin-bottom: 16px;
          }
          .brand h1 {
            font-size: 22px;
            color: #14532d;
            font-weight: 700;
            margin-bottom: 4px;
          }
          .brand p {
            color: #4d7a63;
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.6px;
            text-transform: uppercase;
          }
          .meta {
            min-width: 200px;
            background: #f1f6f3;
            border: 1px solid #d0e3d9;
            border-radius: 8px;
            padding: 10px 12px;
          }
          .meta-row {
            display: flex;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 6px;
            font-size: 10px;
          }
          .meta-row:last-child { margin-bottom: 0; }
          .meta-label {
            font-size: 8px;
            font-weight: 700;
            color: #355742;
            text-transform: uppercase;
            letter-spacing: 0.3px;
          }
          .meta-value { font-weight: 700; color: #14532d; text-align: right; }
          .card {
            border: 1px solid #e0e0e0;
            border-radius: 10px;
            padding: 16px;
            margin-bottom: 14px;
            background: #fafafa;
            page-break-inside: avoid;
          }
          .card h2 {
            font-size: 13px;
            color: #14532d;
            margin-bottom: 10px;
            font-weight: 700;
            border-bottom: 1px solid #e5e5e5;
            padding-bottom: 8px;
          }
          .prose { color: #333; font-size: 11px; }
          table.info { width: 100%; border-collapse: collapse; }
          table.info td {
            padding: 8px 0;
            vertical-align: top;
            border-bottom: 1px solid #f0f0f0;
          }
          table.info td:first-child {
            width: 32%;
            font-weight: 700;
            font-size: 9px;
            text-transform: uppercase;
            letter-spacing: 0.35px;
            color: #444;
          }
          table.order td:first-child { width: 38%; font-weight: 700; color: #14532d; }
          .footer {
            margin-top: 18px;
            padding-top: 12px;
            border-top: 1px solid #e0e0e0;
            text-align: center;
            color: #666;
            font-size: 9px;
          }
          .emoji { font-size: 28px; line-height: 1; }
        </style>
      </head>
      <body>
        <div class="header-top">
          <div class="brand">
            <h1>${escapeHtml(COMPANY.appName)}</h1>
            <p>Order confirmation</p>
          </div>
          <div class="meta">
            <div class="meta-row">
              <span class="meta-label">Reference</span>
              <span class="meta-value">${escapeHtml(data.reference)}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Prepared for</span>
              <span class="meta-value">${escapeHtml(data.profile.displayName || 'Client')}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Prepared on</span>
              <span class="meta-value">${escapeHtml(data.formattedDate)}</span>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Welcome</h2>
          <p class="prose">${escapeHtml(welcome)}</p>
        </div>

        <div class="card">
          <h2>Company information</h2>
          <p class="prose">${companyBlock}</p>
          <p class="prose" style="margin-top:10px;color:#666;">${escapeHtml(COMPANY.registrationNote)}</p>
        </div>

        <div class="card">
          <h2>Order summary</h2>
          <table class="info order">
            ${linesHtml(data.lines)}
            <tr>
              <td>Preferred schedule</td>
              <td>${escapeHtml(data.preferredSlot || 'To be agreed')}</td>
            </tr>
            <tr>
              <td>Additional notes</td>
              <td>${escapeHtml(data.notes || '—')}</td>
            </tr>
          </table>
        </div>

        <div class="card">
          <h2>Your profile</h2>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <span class="emoji">${escapeHtml(data.profile.emoji || '🧑')}</span>
            <span style="font-weight:700;font-size:13px;color:#14532d;">${escapeHtml(data.profile.displayName || '—')}</span>
          </div>
          <table class="info">
            <tr><td>Email</td><td>${escapeHtml(data.profile.email || '—')}</td></tr>
            <tr><td>Phone</td><td>${escapeHtml(data.profile.phone || '—')}</td></tr>
            <tr><td>Organization</td><td>${escapeHtml(data.profile.organization || '—')}</td></tr>
          </table>
        </div>

        <div class="card">
          <h2>Thank you</h2>
          <p class="prose">${escapeHtml(thankYou)}</p>
        </div>

        <div class="footer">
          <p>${escapeHtml(COMPANY.appName)} · ${escapeHtml(COMPANY.name)} · ${escapeHtml(COMPANY.website)}</p>
        </div>
      </body>
    </html>
  `;
};

export async function generateAndShareOrderPdf(
  payload: OrderPdfPayload,
  onFinally?: () => void
): Promise<boolean> {
  const html = buildOrderPdfHtml(payload);

  try {
    if (Platform.OS === 'web') {
      printHtmlInHiddenFrame(html);
      Alert.alert(
        'Print or save',
        'Your order summary is ready. In the print dialog, choose “Save as PDF” (or your browser’s equivalent) to download your PDF.'
      );
      return true;
    }

    const result = await Print.printToFileAsync({
      html,
      width: 595,
      height: 842,
    });

    const sharingAvailable = await Sharing.isAvailableAsync();
    if (sharingAvailable) {
      await Sharing.shareAsync(result.uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Save or share your LimeCast PDF',
        UTI: 'com.adobe.pdf',
      });
      return true;
    }

    Alert.alert(
      'PDF saved',
      'Sharing is not available on this device. Your PDF was generated in the app cache.',
    );
    return true;
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Unknown error';
    Alert.alert('PDF error', `Could not generate PDF: ${msg}`);
    return false;
  } finally {
    onFinally?.();
  }
}
