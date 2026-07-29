"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { trackEvent } from "../components/analytics";

const portfolioItems = [
  { type: "PPTX", event: "presentation_download", title: "Emerging Leaders: Leading Self", path: "/portfolio/presentation.pptx", thumbnail: "/portfolio/thumbnails/emerging-leaders.png", detail: "A workshop slide deck for Perry Homes' Emerging Leaders program." },
  { type: "SCORM", event: "scorm_launch", title: "Emotional professionalism", path: "/portfolio/scorm-module/scormcontent/index.html", detail: "An interactive learning module focused on workplace emotional professionalism." },
] as const;

export default function PortfolioLibraryPage() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const moveCarousel = (direction: number) => carouselRef.current?.scrollBy({ left: direction * carouselRef.current.clientWidth * 0.82, behavior: "smooth" });

  return (
    <main className="document-page">
      <header className="document-nav"><Link href="/">← Home</Link><span>Portfolio library</span></header>
      <section className="document-heading"><p>Selected formats</p><h1>Portfolio</h1><span>Scroll to explore</span></section>
      <section className="portfolio-library" aria-label="Portfolio files">
        <div className="carousel-header"><p>Projects</p><div><button type="button" onClick={() => moveCarousel(-1)} aria-label="Previous portfolio item">←</button><button type="button" onClick={() => moveCarousel(1)} aria-label="Next portfolio item">→</button></div></div>
        <div className="portfolio-carousel" ref={carouselRef}>
          {portfolioItems.map((item, index) => <article className="portfolio-item" key={item.path}>
            {"thumbnail" in item ? <Image className="portfolio-thumbnail" src={item.thumbnail} alt={`Preview of ${item.title}`} width={1280} height={720} /> : <div className="scorm-preview" aria-hidden="true"><span>SCORM</span><b>01</b></div>}
            <div className="portfolio-item-copy"><span>0{index + 1} / {item.type}</span><h2>{item.title}</h2><p>{item.detail}</p><a href={item.path} target="_blank" rel="noreferrer" onClick={() => trackEvent(item.event)}>Open {item.type} ↗</a></div>
          </article>)}
        </div>
      </section>
      <section className="upload-note"><h2>Adding work</h2><p>Add a new entry to the portfolio list with its file path and thumbnail. Place PDFs and PowerPoint files in <code>public/portfolio/</code>. For SCORM, keep its launch file and support files together in <code>public/portfolio/scorm-module/</code>.</p></section>
      <footer><span>MICHELLE VU © 2026</span><span>PORTFOLIO LIBRARY</span></footer>
    </main>
  );
}
