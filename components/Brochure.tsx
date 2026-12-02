"use client";

import HTMLFlipBook from "react-pageflip";
import { useCallback, useEffect, useRef, useState } from "react";
import { content as c } from "@/lib/content";
import { pagePreviews, pages, sections } from "./Pages";
import Icon from "./Icon";

// react-pageflip's TypeScript props are very strict; the runtime accepts what we pass.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Book = HTMLFlipBook as unknown as React.ComponentType<any>;

const RATIO = 0.72; // page width / height (portrait, close to A4)
const TOTAL = pages.length;

type Size = { w: number; h: number; portrait: boolean };

function computeSize(): Size {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const portrait = vw < 820;
  const chrome = portrait ? 150 : 176; // header + controls + breathing room
  let h = Math.max(320, vh - chrome);
  let w = h * RATIO;
  const maxW = portrait ? vw - 28 : (vw - 120) / 2;
  if (w > maxW) {
    w = maxW;
    h = w / RATIO;
  }
  return { w: Math.round(w), h: Math.round(h), portrait };
}

export default function Brochure() {
  const book = useRef<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [size, setSize] = useState<Size | null>(null);
  const [page, setPage] = useState(0);
  const [touched, setTouched] = useState(false);
  const [menu, setMenu] = useState(false);
  const [bookReady, setBookReady] = useState(false);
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

  const label = (() => {
    if (portrait || page === 0 || page >= last) return `${page + 1}`;
    const left = page % 2 === 1 ? page : page - 1;
    return `${left + 1}–${left + 2}`;
  })();

  return (
    <div className="shell">
      <header className="bar">
        <img src={c.images.logo} alt="Air Trendz ATPL logo" className="logo" />
        <nav aria-label="Brochure sections" className="bar-nav">
          {sections.slice(1).map((s) => (
            <button key={s.label} onClick={() => jump(s.index)}>
              {s.label}
            </button>
          ))}
        </nav>
        <a className="download-btn" href="/atpl-brochure.pdf" download>
          {c.downloadPdf}
        </a>
        <span className="bar-title">Online brochure</span>
      </header>

      <main className="stage">
        {size && (
          <div
            className="book-wrap"
            style={{
              width: portrait ? size.w : size.w * 2,
              height: size.h,
              transform: `translateX(${shift}px)`,
              visibility: bookReady ? "visible" : "hidden",
            }}
          >
            <Book
              key={`${size.w}x${size.h}`}
              ref={book}
              width={size.w}
              height={size.h}
              size="fixed"
              minWidth={200}
              maxWidth={2000}
              minHeight={280}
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
                setTouched(true);
              }}
              onInit={() => setBookReady(true)}
              className="flip"
              style={{}}
            >
              {pages}
            </Book>
          </div>
        )}
        {!bookReady && (
          <div className="loading" role="status">
            <div className="loading-mark">
              <img src={c.images.logo} alt="Air Trendz ATPL logo" />
              <span className="spinner" aria-hidden="true" />
            </div>
            <span className="sr-only">{c.loadingText}</span>
          </div>
        )}
      </main>

      <footer className="controls">
        <button className="round" onClick={prev} disabled={page === 0} aria-label="Previous page">
          <Icon name="prev" />
        </button>
        <div className="count">
          <button className="count-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-haspopup="menu">
            <span>
              Page {label} <small>of {TOTAL}</small>
            </span>
            <Icon name="menu" size={18} />
          </button>
          {menu && (
            <ul className="menu" role="menu">
              {pagePreviews.map((preview) => (
                <li key={preview.name} role="none">
                  <button role="menuitem" onClick={() => jump(preview.index)}>
                    <span className="page-thumb">
                      <img src={preview.image} alt="" />
                    </span>
                    <span className="page-thumb-label">{preview.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button className="round" onClick={next} disabled={page >= last} aria-label="Next page">
          <Icon name="next" />
        </button>
        <button className="round ghost" onClick={fullscreen} aria-label="Toggle full screen">
          <Icon name="expand" size={20} />
        </button>
        <button className="share-btn" onClick={share} aria-label={c.share.label} title={c.share.label}>
          <Icon name="share" size={19} />
          <span>{c.share.label}</span>
        </button>
        <span className="share-status" aria-live="polite">{shareStatus}</span>
        {!touched && <p className="hint">{portrait ? "Swipe the page to turn" : "Drag a page corner or use the arrow keys"}</p>}
      </footer>
    </div>
  );
}
