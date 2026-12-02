"use client";

import HTMLFlipBook from "react-pageflip";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Icon from "./Icon";

// react-pageflip's TypeScript props are very strict; the runtime accepts what we pass.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Book = HTMLFlipBook as unknown as React.ComponentType<any>;

const RATIO = 0.72; // page width / height (portrait, close to A4)
const SHOW_PDF = process.env.NEXT_PUBLIC_SHOW_PDF === "true";

type Size = { w: number; h: number; portrait: boolean; offsetY: number };
type Section = { label: string; index: number };
type ContactDetails = { phone: string; whatsapp: string; email: string };
type BrochureCopy = {
  company: string;
  tagline: string[];
  exploreHint: string;
  clickToOpen: string;
  heroLine: string;
  loadingText: string;
  downloadPdf: string;
  downloadPdfPath: string;
  share: { label: string; copied: string; copyError: string };
  contactActions: { call: string; whatsapp: string; email: string; whatsappMessage: string };
  metadata: { title: string };
  controls: {
    allBrochures: string;
    previousPage: string;
    nextPage: string;
    fullscreen: string;
    page: string;
    of: string;
    companyIntroduction: string;
    contactPanel: string;
  };
};
type BrochureProps = {
  slug: string;
  pages: ReactNode[];
  sections: Section[];
  contact: ContactDetails;
  content: BrochureCopy;
  backgroundImage: string;
  watermarkImage: string;
  logoImage: string;
  logoAlt: string;
};

function computeSize(): Size {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const portrait = vw < 820;
  const chrome = portrait ? 130 : 120;
  const toolbarHeight = portrait ? 43 : 57;
  const offsetY = Math.round(chrome / 2 - toolbarHeight - 32);
  let h = Math.max(160, vh - chrome);
  let w = h * RATIO;
  const maxW = portrait ? vw - 28 : vw >= 1100 ? (vw - 560) / 2 : (vw - 120) / 2;
  if (w > maxW) {
    w = maxW;
    h = w / RATIO;
  }
  return { w: Math.round(w), h: Math.round(h), portrait, offsetY };
}

export default function Brochure({ slug, pages, sections, contact, content, backgroundImage, watermarkImage, logoImage, logoAlt }: BrochureProps) {
  const book = useRef<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [size, setSize] = useState<Size | null>(null);
  const [page, setPage] = useState(0);
  const [menu, setMenu] = useState(false);
  const [bookReady, setBookReady] = useState(false);
  const [hasTurnedPage, setHasTurnedPage] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const total = pages.length;

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const onResize = () => {
      setBookReady(false);
      clearTimeout(t);
      t = setTimeout(() => setSize(computeSize()), 180);
    };
    setSize(computeSize());
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const next = useCallback(() => book.current?.pageFlip().flipNext(), []);
  const prev = useCallback(() => book.current?.pageFlip().flipPrev(), []);
  const jump = useCallback((i: number) => {
    book.current?.pageFlip().flip(i);
    setMenu(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  };

  const copyLink = async () => {
    if (!navigator.clipboard?.writeText) {
      setShareStatus(content.share.copyError);
      return;
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus(content.share.copied);
    } catch (error) {
      console.error("Unable to copy the brochure link.", error);
      setShareStatus(content.share.copyError);
    }
  };

  const share = async () => {
    setShareStatus("");
    if (navigator.share) {
      try {
        await navigator.share({ title: content.metadata.title, text: content.heroLine, url: window.location.href });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.warn("Web Share failed; falling back to copying the link.", error);
      }
    }
    await copyLink();
  };

  const portrait = size?.portrait ?? false;
  const last = total - 1;
  // A closed book sits on one side; slide it so the cover and back cover stay centred.
  const shift = !size || portrait ? 0 : page === 0 ? -size.w / 2 : page >= last ? size.w / 2 : 0;
  const phoneLink = contact.phone.replace(/\s/g, "");
  const whatsappNumber = contact.whatsapp.replace(/\D/g, "");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(content.contactActions.whatsappMessage)}`;
  const shellStyle: CSSProperties & {
    "--brochure-background-image": string;
    "--brochure-watermark-image": string;
  } = {
    "--brochure-background-image": `url("${backgroundImage}")`,
    "--brochure-watermark-image": `url("${watermarkImage}")`,
  };

  const label = (() => {
    if (portrait || page === 0 || page >= last) return `${page + 1}`;
    const left = page % 2 === 1 ? page : page - 1;
    return `${left + 1}-${left + 2}`;
  })();

  return (
    <div className="shell" data-brochure={slug} style={shellStyle}>
      <main className="stage">
        <aside className="side-panel side-left" aria-label={content.controls.companyIntroduction}>
          <p className="side-company">{content.company}</p>
          <p className="side-tagline">
            {content.tagline.map((word) => <span key={word}>{word}</span>)}
          </p>
          <p className="side-prompt">{content.exploreHint}</p>
        </aside>
        <aside className="side-panel side-right" aria-label={content.controls.contactPanel}>
          <div className="side-contact-card">
            <a href={`tel:${phoneLink}`} aria-label={content.contactActions.call} title={content.contactActions.call}>
              <Icon name="phone" size={20} />
            </a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label={content.contactActions.whatsapp} title={content.contactActions.whatsapp}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 11.6a8 8 0 0 1-11.6 7.1L4 20l1.3-4.2A8 8 0 1 1 20 11.6Z" />
                <path d="M9 8.5c.2-.5.4-.5.7-.5h.5l.8 1.8-.6.7c.5 1 1.3 1.7 2.3 2.2l.7-.8 1.8.9c.2.1.3.2.3.4 0 .4-.2 1-.7 1.3-.5.3-1.1.5-2 .2-1-.3-2.2-.9-3.3-2.1s-1.8-2.5-2-3.2 0-1.4.3-1.8z" />
              </svg>
            </a>
            <a href={`mailto:${contact.email}`} aria-label={content.contactActions.email} title={content.contactActions.email}>
              <Icon name="mail" size={20} />
            </a>
          </div>
        </aside>
        {size && (
          <div
            className="book-wrap"
            style={{
              width: portrait ? size.w : size.w * 2,
              height: size.h,
              transform: `translate(${shift}px, ${size.offsetY}px)`,
              visibility: bookReady ? "visible" : "hidden",
            }}
          >
            <Book
              key={`${size.w}x${size.h}`}
              ref={book}
              width={size.w}
              height={size.h}
              size="fixed"
              minWidth={Math.min(200, size.w)}
              maxWidth={2000}
              minHeight={Math.min(280, size.h)}
              maxHeight={2400}
              showCover={true}
              usePortrait={true}
              startPage={Math.min(page, last)}
              flippingTime={900}
              maxShadowOpacity={0.45}
              drawShadow={true}
              mobileScrollSupport={true}
              swipeDistance={30}
              clickEventForward={true}
              useMouseEvents={true}
              showPageCorners={true}
              autoSize={false}
              onFlip={(e: { data: number }) => {
                setPage(e.data);
                if (e.data > 0) setHasTurnedPage(true);
              }}
              onInit={() => setBookReady(true)}
              className="flip"
              style={{}}
            >
              {pages}
            </Book>
          </div>
        )}
        {size && bookReady && page === 0 && !hasTurnedPage && (
          <div
            className="cover-hint"
            style={{
              left: `calc(50% + ${size.w / 2 + (portrait ? -100 : 12)}px)`,
              top: `calc(50% + ${size.offsetY + (portrait ? size.h * 0.1 : 0)}px)`,
            }}
          >
            <span className="hint-arrow" aria-hidden="true">←</span>
            <span>{content.clickToOpen}</span>
          </div>
        )}
        {!bookReady && (
          <div className="loading" role="status">
            <div className="loading-mark">
              <img src={logoImage} alt={logoAlt} />
              <span className="spinner" aria-hidden="true" />
            </div>
            <span className="sr-only">{content.loadingText}</span>
          </div>
        )}
      </main>

      <footer className="controls">
        <a className="all-brochures" href="/">{content.controls.allBrochures}</a>
        <button className="control-icon" onClick={prev} disabled={page === 0} aria-label={content.controls.previousPage} title={content.controls.previousPage}>
          <Icon name="prev" />
        </button>
        <div className="count">
          <button className="count-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-haspopup="menu">
            <span>{content.controls.page} {label} {content.controls.of} {total}</span>
          </button>
          {menu && (
            <ul className="menu" role="menu">
              {sections.map((section) => (
                <li key={section.label} role="none">
                  <button role="menuitem" onClick={() => jump(section.index)}>
                    <span>{section.label}</span>
                    <span>{section.index + 1}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button className="next-btn" onClick={next} disabled={page >= last} aria-label={content.controls.nextPage} title={content.controls.nextPage}>
          <Icon name="next" />
        </button>
        <span className="control-divider" aria-hidden="true" />
        {SHOW_PDF && (
          <a className="control-icon" href={content.downloadPdfPath} download aria-label={content.downloadPdf} title={content.downloadPdf}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
              <path d="M5 17v4h14v-4" />
            </svg>
          </a>
        )}
        <button className="control-icon" onClick={share} aria-label={content.share.label} title={content.share.label}>
          <Icon name="share" size={20} />
        </button>
        <button className="control-icon" onClick={fullscreen} aria-label={content.controls.fullscreen} title={content.controls.fullscreen}>
          <Icon name="expand" size={20} />
        </button>
        <span className="sr-only" aria-live="polite">{shareStatus}</span>
      </footer>
    </div>
  );
}
