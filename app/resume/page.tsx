import Link from "next/link";
import { TrackedLink } from "../components/analytics";
import { portfolioContent } from "../content";

export default function ResumePage() {
  return (
    <main className="document-page">
      <header className="document-nav"><Link href="/">← Home</Link><span>Resume / PDF</span></header>
      <section className="document-heading"><p>Michelle Vu</p><h1>Resume</h1><TrackedLink event="resume_download" href="/resume.pdf" target="_blank">Open PDF ↗</TrackedLink></section>
      <object className="pdf-viewer" data="/resume.pdf" type="application/pdf"><p>Unable to display the PDF. <TrackedLink event="resume_download" href="/resume.pdf">Download the resume</TrackedLink>.</p></object>
      <p className="document-note">Use the button above to open or download the PDF.</p>
      <footer><span>{portfolioContent.name.toUpperCase()} © 2026</span><span>RESUME</span></footer>
    </main>
  );
}
