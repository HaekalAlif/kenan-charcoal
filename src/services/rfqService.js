/**
 * @file rfqService.js
 * @description Dispatcher service for RFQ actions (WhatsApp, Email, Clipboard).
 */
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl, buildMailtoUrl } from '../utils/urlBuilders';
import { formatRfqSummary } from '../utils/rfqFormatter';

export const rfqService = {
  getWhatsAppLink(rfqForm) {
    return buildWhatsAppUrl(rfqForm, siteConfig.whatsappNumber);
  },

  getEmailLink(rfqForm) {
    return buildMailtoUrl(rfqForm, siteConfig.email);
  },

  copySummary(rfqForm) {
    const text = formatRfqSummary(rfqForm);
    return navigator.clipboard.writeText(text);
  }
};
