import { site } from '@/content/site';
import Icon from './Icon';

export default function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      className="wa"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Femi on WhatsApp"
      data-cursor="Chat"
    >
      <Icon name="whatsapp" size={26} />
      <span className="wa-label" aria-hidden="true">
        Chat on WhatsApp
      </span>
    </a>
  );
}
