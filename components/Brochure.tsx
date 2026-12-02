"use client";

import HTMLFlipBook from "react-pageflip";
import { useCallback, useEffect, useRef, useState } from "react";
import { content as c } from "@/lib/content";
import { pages, sections } from "./Pages";
import Icon from "./Icon";

// react-pageflip's TypeScript props are very strict; the runtime accepts what we pass.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Book = HTMLFlipBook as unknown as React.ComponentType<any>;

const RATIO = 0.72; // page width / height (portrait, close to A4)
const TOTAL = pages.length;
const SHOW_PDF = process.env.NEXT_PUBLIC_SHOW_PDF === "true";

type Size = { w: number; h: number; portrait: boolean; offsetY: number };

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

export default function Brochure() {
  const book = useRef<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [size, setSize] = useState<Size | null>(null);
  const [page, setPage] = useState(0);
  const [menu, setMenu] = useState(false);
  const [bookReady, setBookReady] = useState(false);
  const [hasTurnedPage, setHasTurnedPage] = useState(false);
  const [shareStatus, setShareStatus] = useState("");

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
      setShareStatus(c.share.copyError);
      return;
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus(c.share.copied);
    } catch (error) {
      console.error("Unable to copy the brochure link.", error);
      setShareStatus(c.share.copyError);
    }
  };

  const share = async () => {
    setShareStatus("");
    if (navigator.share) {
      try {
        await navigator.share({ title: c.metadata.title, text: c.heroLine, url: window.location.href });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.warn("Web Share failed; falling back to copying the link.", error);
      }
    }
    await copyLink();
  };

  const portrait = size?.portrait ?? false;
  const last = TOTAL - 1;
  // A closed book sits on one side; slide it so the cover and back cover stay centred.
  const shift = !size || portrait ? 0 : page === 0 ? -size.w / 2 : page >= last ? size.w / 2 : 0;
  const phoneLink = c.contact.phone.replace(/\s/g, "");
  const whatsappNumber = c.contact.phone.replace(/\D/g, "");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(c.contactActions.whatsappMessage)}`;

  const label = (() => {
    if (portrait || page === 0 || page >= last) return `${page + 1}`;
    const left = page % 2 === 1 ? page : page - 1;
    return `${left + 1}-${left + 2}`;
  })();

  return (
    <div className="shell">
      <main className="stage">
        <aside className="side-panel side-left" aria-label="Company introduction">
          <p className="side-company">{c.company}</p>
          <p className="side-tagline">
            {c.tagline.map((word) => <span key={word}>{word}</span>)}
          </p>
          <p className="side-prompt">{c.exploreHint}</p>
        </aside>
        <aside className="side-panel side-right" aria-label="Contact Air Trendz">
          <div className="side-contact-card">
            <a href={`tel:${phoneLink}`} aria-label={c.contactActions.call} title={c.contactActions.call}>
              <Icon name="phone" size={20} />
            </a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label={c.contactActions.whatsapp} title={c.contactActions.whatsapp}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 11.6a8 8 0 0 1-11.6 7.1L4 20l1.3-4.2A8 8 0 1 1 20 11.6Z" />
                <path d="M9 8.5c.2-.5.4-.5.7-.5h.5l.8 1.8-.6.7c.5 1 1.3 1.7 2.3 2.2l.7-.8 1.8.9c.2.1.3.2.3.4 0 .4-.2 1-.7 1.3-.5.3-1.1.5-2 .2-1-.3-2.2-.9-3.3-2.1s-1.8-2.5-2-3.2 0-1.4.3-1.8z" />
              </svg>
            </a>
            <a href={`mailto:${c.contact.email}`} aria-label={c.contactActions.email} title={c.contactActions.email}>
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
            <span>{c.clickToOpen}</span>
          </div>
        )}
        {!bookReady && (
          <div className="loading" role="status">
            <span className="spinner" aria-hidden="true" />
            <span className="sr-only">{c.loadingText}</span>
          </div>
        )}
      </main>

      <footer className="controls">
        <button className="control-icon" onClick={prev} disabled={page === 0} aria-label="Previous page" title="Previous page">
          <Icon name="prev" />
        </button>
        <div className="count">
          <button className="count-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-haspopup="menu">
            <span>Page {label} of {TOTAL}</span>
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
        <button className="next-btn" onClick={next} disabled={page >= last} aria-label="Next page" title="Next page">
          <Icon name="next" />
        </button>
        <span className="control-divider" aria-hidden="true" />
        {SHOW_PDF && (
          <a className="control-icon" href="/atpl-brochure.pdf" download aria-label={c.downloadPdf} title={c.downloadPdf}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
              <path d="M5 17v4h14v-4" />
            </svg>
          </a>
        )}
        <button className="control-icon" onClick={share} aria-label={c.share.label} title={c.share.label}>
          <Icon name="share" size={20} />
        </button>
        <button className="control-icon" onClick={fullscreen} aria-label="Fullscreen" title="Fullscreen">
          <Icon name="expand" size={20} />
        </button>
        <span className="sr-only" aria-live="polite">{shareStatus}</span>
      </footer>
    </div>
  );
}
