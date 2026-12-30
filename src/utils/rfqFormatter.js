/**
 * @file rfqFormatter.js
 * @description Plain text formatter for clipboard sharing of RFQ summary.
 */

/**
 * Formats RFQ object into clean plain text for clipboard copy.
 * @param {Object} rfqForm
 * @returns {string}
 */
export function formatRfqSummary(rfqForm) {
  return (
    `B2B RFQ INQUIRY - KENAN CHARCOAL INDONESIA\n` +
    `Company: ${rfqForm.company || 'N/A'}\n` +
    `Contact: ${rfqForm.name || 'N/A'} (${rfqForm.email})\n` +
    `Product: ${rfqForm.productName}\n` +
    `Size/Variant: ${rfqForm.size}\n` +
    `Packaging: ${rfqForm.packaging}\n` +
    `Volume: ${rfqForm.volume}\n` +
    `Incoterms: ${rfqForm.incoterm} | Destination: ${rfqForm.destination || 'N/A'}\n` +
    `Notes: ${rfqForm.notes || 'None'}`
  );
}
