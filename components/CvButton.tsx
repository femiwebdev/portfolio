// Floating CV download, rendered only by the about page. It sits bottom-left so it
// never overlaps the WhatsApp button on the right.
export default function CvButton() {
  return (
    <a href="/cv.pdf" download="Solomon-Olagoroye-CV.pdf" className="cv-float" data-cursor="Download">
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
        <path
          d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Download CV
      <span className="cv-float-meta">PDF</span>
    </a>
  );
}
