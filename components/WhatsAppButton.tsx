import { site } from '@/content/site';
import Icon from './Icon';

// Floating WhatsApp button. Opens a chat with the message from content/site.ts
// already typed, which hands the visitor straight to the chatbot on the number.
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
      <span className="wa-label">Chat on WhatsApp</span>
    </a>
  );
}
