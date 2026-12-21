import { Download, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function ResumeSection() {
  const pdfUrl = `${import.meta.env.BASE_URL}${PROFILE.resumePdfPath}`;

  return (
    <section id="resume" className="section container">
      <div className="section-head">
        <h2 className="section-title">Resume</h2>
        <div className="resume-actions">
          <a
            href={pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            Open PDF <ExternalLink size={13} />
          </a>
          <a
            href={pdfUrl}
            download="Arpit_Kesharwani_Resume.pdf"
            className="btn-ink"
          >
            Download <Download size={13} />
          </a>
        </div>
      </div>

      <div className="pdf-frame-wrap">
        <iframe
          src={`${pdfUrl}#view=FitH`}
          title="Arpit Kesharwani Resume PDF"
          className="pdf-frame"
        />
        <p className="pdf-fallback">
          Preview not loading on your browser?{' '}
          <a href={pdfUrl} target="_blank" rel="noreferrer">
            Open the PDF directly ↗
          </a>
        </p>
      </div>
    </section>
  );
}
