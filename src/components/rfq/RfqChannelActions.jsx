import React from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import Button from '../ui/Button';
import { rfqService } from '../../services/rfqService';

export default function RfqChannelActions({ rfqForm, copied, onCopy }) {
  const whatsappLink = rfqService.getWhatsAppLink(rfqForm);
  const emailLink = rfqService.getEmailLink(rfqForm);

  return (
    <div className="flex flex-col items-stretch gap-3 border-t border-white/15 pt-5 sm:flex-row sm:flex-wrap">
      <Button
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        variant="primary"
        size="md"
        className="w-full sm:flex-1"
      >
        <span>Send RFQ via WhatsApp</span>
        <ExternalLink size={16} aria-hidden="true" />
      </Button>

      <Button href={emailLink} variant="secondary" size="md" className="w-full sm:flex-1">
        <Mail size={16} aria-hidden="true" />
        <span>Send RFQ via Email</span>
      </Button>

      <Button
        type="button"
        onClick={onCopy}
        variant="secondary"
        size="md"
        className="w-full sm:w-auto"
      >
        {copied ? (
          <Check size={16} aria-hidden="true" className="text-frame-strong" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
        <span aria-live="polite">{copied ? 'Copied Summary' : 'Copy Summary'}</span>
      </Button>
    </div>
  );
}
