/**
 * @file urlBuilders.js
 * @description Pure functions to build WhatsApp and Mailto URLs with proper encoding.
 */

/**
 * Generates WhatsApp click-to-chat URL for RFQ inquiry.
 * @param {Object} rfq
 * @param {string} whatsappNumber
 * @returns {string}
 */
export function buildWhatsAppUrl(rfq, whatsappNumber) {
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
  const message = encodeURIComponent(
    `*B2B RFQ INQUIRY — KENAN CHARCOAL INDONESIA*\n\n` +
    `*Company:* ${rfq.company}\n` +
    `*Contact Name:* ${rfq.name}\n` +
    `*Email:* ${rfq.email}\n\n` +
    `*Product:* ${rfq.productName}\n` +
    `*Size/Variant:* ${rfq.size || 'Standard Export'}\n` +
    `*Packaging:* ${rfq.packaging || 'Full OEM'}\n` +
    `*Volume:* ${rfq.volume || '1 × 20" FCL (18 Tons)'}\n` +
    `*Incoterm & Port:* ${rfq.incoterm || 'FOB Surabaya'} | Destination: ${rfq.destination || 'N/A'}\n\n` +
    `*Notes:* ${rfq.notes || 'None'}`
  );
  return `https://wa.me/${cleanNumber}?text=${message}`;
}

/**
 * Generates mailto link and subject/body for RFQ inquiry.
 * @param {Object} rfq
 * @param {string} email
 * @returns {string}
 */
export function buildMailtoUrl(rfq, email) {
  const subject = encodeURIComponent(`B2B RFQ Inquiry: ${rfq.company || 'International Buyer'} - ${rfq.productName || 'Charcoal Products'}`);
  const body = encodeURIComponent(
    `Dear Kenan Charcoal Indonesia Team,\n\n` +
    `We would like to request a formal quotation for the following specification:\n\n` +
    `• Product: ${rfq.productName}\n` +
    `• Specification / Size: ${rfq.size || 'Standard Export'}\n` +
    `• Packaging Option: ${rfq.packaging || 'Full OEM'}\n` +
    `• Container Volume: ${rfq.volume || '1 × 20" FCL (18 Tons)'}\n` +
    `• Incoterm & Destination: ${rfq.incoterm || 'FOB Surabaya'} to ${rfq.destination || 'Port Not Specified'}\n\n` +
    `Company Name: ${rfq.company}\n` +
    `Contact Person: ${rfq.name}\n` +
    `Email: ${rfq.email}\n` +
    `Phone / WhatsApp: ${rfq.phone || 'N/A'}\n\n` +
    `Additional Notes:\n${rfq.notes || 'None'}\n\n` +
    `Looking forward to your prompt professional quotation.\n\nBest regards,\n${rfq.name}`
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
