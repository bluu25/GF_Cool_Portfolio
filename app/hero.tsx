"use client";

import { animate, stagger, svg } from "animejs";
import { useEffect, useRef } from "react";
import { portfolioContent } from "./content";

function NameDrawing() {
  const nameRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const name = nameRef.current;
    if (!name) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;
    const drawing = animate(svg.createDrawable(".name-line path"), {
      draw: ["0 0", "0 1"],
      ease: "inOutQuad",
      duration: 2200,
      delay: stagger(80),
      persist: true,
    });
    let hidden = false;
    let visibilityAnimation: ReturnType<typeof animate> | null = null;
    const onScroll = () => {
      const shouldHide = name.getBoundingClientRect().bottom < window.innerHeight * 0.24;
      if (shouldHide === hidden) return;
      hidden = shouldHide;
      visibilityAnimation?.cancel();
      visibilityAnimation = animate(name, hidden
        ? { opacity: 0, y: -28, scale: 0.97, duration: 360, ease: "in(3)" }
        : { opacity: 1, y: 0, scale: 1, duration: 420, ease: "out(3)" });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { drawing.cancel(); visibilityAnimation?.cancel(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <svg className="name-drawing" ref={nameRef} viewBox="0 0 340 90" role="img" aria-label="Michelle Vu">
      <g className="name-line" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 76V14L18 48 31 14V76" />
        <path d="M40 14H57M48.5 14V76M40 76H57" />
        <path d="M88 27Q78 14 67 27V63Q78 76 88 63" />
        <path d="M98 14V76M125 14V76M98 45H125" />
        <path d="M158 14H134V76H158M134 45H154" />
        <path d="M168 14V76H190" />
        <path d="M200 14V76H222" />
        <path d="M254 14H230V76H254M230 45H250" />
        <path d="M270 14L281 76 292 14" />
        <path d="M305 14V62Q316 76 327 62V14" />
      </g>
    </svg>
  );
}

function CareerTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lines = timeline.querySelectorAll(".timeline-line");
    const labels = timeline.querySelectorAll(".timeline-label");
    const lineAnimation = animate(lines, {
      scaleX: { from: 0 },
      opacity: { from: 0 },
      duration: 640,
      delay: stagger(230, { start: 850 }),
      ease: "out(3)",
    });
    const labelAnimation = animate(labels, {
      opacity: { from: 0 },
      y: { from: 8 },
      duration: 420,
      delay: stagger(230, { start: 1120 }),
      ease: "out(3)",
    });
    return () => { lineAnimation.cancel(); labelAnimation.cancel(); };
  }, []);

  return (
    <div className="career-timeline" ref={timelineRef} aria-label="Career timeline">
      {portfolioContent.timeline.map((position, index) => (
        <div className={`timeline-row timeline-row-${index + 1}`} key={position}>
          <span className="timeline-label">{position}</span><span className="timeline-line" />
        </div>
      ))}
    </div>
  );
}

export function PortfolioPage() {
  const workRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const items = document.querySelectorAll(".reveal:not(.project-card)");
    const entrance = animate(items, {
      opacity: { from: 0 },
      y: { from: 18 },
      duration: 700,
      delay: stagger(100, { start: 180 }),
      ease: "out(4)",
    });
    return () => { entrance.cancel(); };
  }, []);

  useEffect(() => {
    const work = workRef.current;
    if (!work || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const resume = work.querySelector<HTMLElement>(".project-grid > a:nth-child(1)");
    const portfolio = work.querySelector<HTMLElement>(".project-grid > a:nth-child(2)");
    const cardPair = work.querySelector<HTMLElement>(".project-grid");
    if (!resume || !portfolio || !cardPair) return;

    const progress = { value: 0 };
    let frame = 0;
    const renderCards = () => {
      frame = 0;
      const travel = window.innerWidth * 0.7 * progress.value;
      resume.style.transform = `translate3d(${-travel}px, 0, 0)`;
      portfolio.style.transform = `translate3d(${travel}px, 0, 0)`;
    };
    const scheduleRender = () => {
      if (!frame) frame = window.requestAnimationFrame(renderCards);
    };
    let progressAnimation: ReturnType<typeof animate> | null = null;
    let scrollFrame = 0;
    const updateProgress = () => {
      scrollFrame = 0;
      const bounds = cardPair.getBoundingClientRect();
      const visibleHeight = Math.min(bounds.height, window.innerHeight);
      const entering = Math.max(0, (bounds.top - (window.innerHeight - visibleHeight)) / visibleHeight);
      const leaving = Math.max(0, -bounds.bottom / visibleHeight);
      const nextProgress = Math.min(1, Math.max(entering, leaving));
      progressAnimation?.cancel();
      progressAnimation = animate(progress, {
        value: nextProgress,
        duration: 160,
        ease: "out(3)",
        onUpdate: scheduleRender,
      });
    };
    const handleScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateProgress();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      progressAnimation?.cancel();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <main className="blueprint-page">
      <div className="blueprint-grid" aria-hidden="true" />
      <nav className="site-nav reveal" aria-label="Main navigation">
        <a className="monogram" href="#top" aria-label="Michelle Vu home">MV</a>
        <div><a href="#work">Work</a><a href="#about">About</a><a href={`mailto:${portfolioContent.email}`}>Contact</a></div>
      </nav>

      <section className="hero-section" id="top">
        <div className="hero-meta reveal"><span>01 / PORTFOLIO</span><span>2026</span></div>
        <div className="hero-name reveal"><NameDrawing /><CareerTimeline /></div>
        <div className="hero-bottom">
          <p className="hero-intro reveal">{portfolioContent.summary}</p>
          <a className="scroll-link reveal" href="#work">Selected work <span>↓</span></a>
          <p className="hero-role reveal">{portfolioContent.role}<br />based in Chicago, IL</p>
        </div>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title" ref={workRef}>
        <div className="section-label"><span>02</span><span id="work-title">Selected work</span></div>
        <div className="project-grid">
          <a className="project-card reveal" href="/resume"><div className="project-surface surface-coral"><span className="orb orb-one" /><span className="orb orb-two" /><b>01</b></div><div><h2>Resume</h2><p>Experience · education · skills</p></div></a>
          <a className="project-card reveal" href="/portfolio"><div className="project-surface surface-blue"><span className="frame" /><span className="linework" /><b>02</b></div><div><h2>Portfolio</h2><p>PDF · PowerPoint · SCORM</p></div></a>
          <article className="project-card reveal"><div className="project-surface surface-coral"><span className="orb orb-one" /><span className="orb orb-two" /><b>01</b></div><div><h2>Soft Systems</h2><p>Identity · digital direction</p></div></article>
          <article className="project-card reveal"><div className="project-surface surface-blue"><span className="frame" /><span className="linework" /><b>02</b></div><div><h2>Playground</h2><p>Interaction · prototyping</p></div></article>
          <article className="project-card reveal"><div className="project-surface surface-lime"><span className="type-block">MV</span><span className="arc" /><b>03</b></div><div><h2>Field Notes</h2><p>Editorial · web design</p></div></article>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-label"><span>03</span><span>About</span></div>
        <p className="about-copy reveal">I’m Michelle—a designer and creative developer interested in clear systems, bright ideas, and the satisfying details that make a site feel finished.</p>
        <a className="email-link reveal" href={`mailto:${portfolioContent.email}`}>{portfolioContent.email} <span>↗</span></a>
      </section>

      <footer><span>MICHELLE VU © 2026</span><span>DESIGNED WITH INTENTION</span></footer>
    </main>
  );
}
