"use client";

import HTMLFlipBook from "react-pageflip";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Icon from "./Icon";

// react-pageflip's TypeScript props are very strict; the runtime accepts what we pass.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Book = HTMLFlipBook as unknown as React.ComponentType<any>;

const RATIO = 0.72; // page width / height (portrait, close to A4)
const SHOW_PDF = process.env.NEXT_PUBLIC_SHOW_PDF === "true";

type Size = { w: number; h: number; portrait: boolean; offsetY: number; railInset: number; compactMobile: boolean };
type PageFlipApi = {
  flip: (page: number) => void;
  flipNext: () => void;
  flipPrev: () => void;
  getSettings: () => {
    width: number;
    height: number;
    minWidth: number;
    maxWidth: number;
    minHeight: number;
    maxHeight: number;
  };
  update: () => void;
};
type BookHandle = { pageFlip: () => PageFlipApi | undefined };
type FullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
  msExitFullscreen?: () => Promise<void> | void;
};
type FullscreenElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
};
type Section = { label: string; index: number };
type ContactDetails = { phone: string; chatWhatsapp: string; email: string };
type BrochureCopy = {
  tagline: string[];
  exploreHint: string;
  heroLine: string;
  loadingText: string;
  downloadPdf: string;
  downloadPdfPath: string;
  share: { label: string; copied: string; copyError: string };
  contactActions: { call: string; whatsapp: string; email: string };
  metadata: { title: string };
  controls: {
    previousPage: string;
    nextPage: string;
    fullscreen: string;
    fullscreenTooltip: string;
    jumpToPage: string;
    desktopTurnHint: string;
    mobileTurnHint: string;
    page: string;
    of: string;
    companyIntroduction: string;
    contactPanel: string;
    pageList: string;
    closePageList: string;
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

function getFullscreenElement(): Element | null {
  const fullscreenDocument = document as FullscreenDocument;
  return fullscreenDocument.fullscreenElement
    ?? fullscreenDocument.webkitFullscreenElement
    ?? fullscreenDocument.msFullscreenElement
    ?? null;
}

function computeSize(immersive = false): Size {
  const vw = window.innerWidth;
  const vh = window.visualViewport?.height ?? window.innerHeight;
  const portrait = vw < 820;
  if (vw < 768) {
    const safeArea = getComputedStyle(document.querySelector(".shell") ?? document.documentElement);
    const safeTop = Number.parseFloat(safeArea.getPropertyValue("--safe-area-top")) || 0;
    const safeBottom = Number.parseFloat(safeArea.getPropertyValue("--safe-area-bottom")) || 0;
    const top = 16 + safeTop;
    const controlAndBottom = 76 + 16 + safeBottom;
    const contactHeight = immersive ? 0 : 56;
    const contactGap = 12;
    let bookAreaBottom = vh - controlAndBottom - contactGap - contactHeight;
    let availableHeight = Math.max(1, bookAreaBottom - top);
    const mobileWidth = vw - (immersive ? 16 : 32);
    let w = Math.floor(Math.min(availableHeight * RATIO, mobileWidth));
    let h = Math.floor(w / RATIO);
    const compactMobile = !immersive && availableHeight - h < 16;
    if (compactMobile) {
      bookAreaBottom = vh - controlAndBottom - contactGap;
      availableHeight = Math.max(1, bookAreaBottom - top);
      w = Math.floor(Math.min(availableHeight * RATIO, mobileWidth));
      h = Math.floor(w / RATIO);
    }
    const offsetY = Math.round((top + bookAreaBottom) / 2 - vh / 2);
    return { w, h, portrait, offsetY, railInset: 0, compactMobile };
  }
  const chrome = portrait ? 130 : 120;
  const toolbarHeight = portrait ? 76 : 72;
  const offsetY = Math.round(chrome / 2 - toolbarHeight - 32);
  let h = Math.max(160, vh - chrome);
  let w = h * RATIO;
  const rightRail = immersive ? 0 : vw >= 1100 ? 260 : vw >= 1024 ? 240 : vw >= 768 ? 168 : 0;
  const rightMargin = vw >= 1100 ? Math.min(32, Math.max(24, vw * 0.02)) : vw >= 1024 ? 24 : 16;
  const rightSpace = rightRail ? rightRail + rightMargin + 40 : 0;
  const leftPanelWidth = immersive ? 0 : vw >= 1300
    ? Math.min(280, Math.max(190, vw * 0.21))
    : vw >= 1100 ? Math.min(200, Math.max(150, vw * 0.14)) : 0;
  const leftPanelMargin = immersive ? 0 : vw >= 1300 ? Math.min(48, Math.max(24, vw * 0.03)) : vw >= 1100 ? 24 : 0;
  const leftSpace = immersive ? 0 : leftPanelWidth ? leftPanelWidth + leftPanelMargin + 40 : vw >= 768 ? 40 : 0;
  const availableWidth = vw - rightSpace - leftSpace;
  const maxW = vw < 768 ? vw - 28 : portrait ? availableWidth : availableWidth / 2;
  if (w > maxW) {
    w = maxW;
    h = w / RATIO;
  }
  const pageWidth = Math.round(w);
  const pageHeight = Math.round(h);
  const railInset = immersive ? 0 : Math.max(0, availableWidth - (portrait ? pageWidth : pageWidth * 2));
  return { w: pageWidth, h: pageHeight, portrait, offsetY, railInset, compactMobile: false };
}

export default function Brochure({ slug, pages, sections, contact, content, backgroundImage, watermarkImage, logoImage, logoAlt }: BrochureProps) {
  const book = useRef<BookHandle | null>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const touchStartY = useRef<number | null>(null);
  const sizeRef = useRef<Size | null>(null);
  const mobileBreakpointRef = useRef<boolean | null>(null);
  const resizeHandlerRef = useRef<(() => void) | null>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [page, setPage] = useState(0);
  const [menu, setMenu] = useState(false);
  const [bookReady, setBookReady] = useState(false);
  const [hasTurnedPage, setHasTurnedPage] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isImmersive, setIsImmersive] = useState(false);
  const [showFullscreenButton, setShowFullscreenButton] = useState(true);
  const [shareStatus, setShareStatus] = useState("");
  const isImmersiveRef = useRef(isImmersive);
  isImmersiveRef.current = isImmersive;
  const total = pages.length;
  const activeSection = [...sections].reverse().find((section) => page >= section.index)?.index ?? 0;

  useEffect(() => {
    const root = document.documentElement as FullscreenElement;
    const fullscreenDocument = document as FullscreenDocument;
    const canRequestFullscreen = Boolean(
      root.requestFullscreen || root.webkitRequestFullscreen || root.msRequestFullscreen,
    );
    const canExitFullscreen = Boolean(
      fullscreenDocument.exitFullscreen || fullscreenDocument.webkitExitFullscreen || fullscreenDocument.msExitFullscreen,
    );
    setShowFullscreenButton(canRequestFullscreen || canExitFullscreen || Boolean(shellRef.current?.classList));

    let animationFrame = 0;
    let trailingTimeout = 0;
    const updateSize = () => {
      const next = computeSize(isImmersiveRef.current);
      const isMobile = window.innerWidth < 768;
      if (mobileBreakpointRef.current !== null && mobileBreakpointRef.current !== isMobile) {
        setMenu(false);
      }
      mobileBreakpointRef.current = isMobile;

      const previous = sizeRef.current;
      if (previous && Math.abs(next.w - previous.w) <= 2 && Math.abs(next.h - previous.h) <= 2) return;

      sizeRef.current = next;
      setSize(next);
    };
    const scheduleResize = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(() => {
          animationFrame = 0;
          updateSize();
        });
      }
      window.clearTimeout(trailingTimeout);
      trailingTimeout = window.setTimeout(updateSize, 100);
    };
    const onFullscreenChange = () => {
      const fullscreenElement = getFullscreenElement();
      setIsFullscreen(Boolean(fullscreenElement));
      if (fullscreenElement) setIsImmersive(false);
      scheduleResize();
    };
    const visualViewport = window.visualViewport;
    resizeHandlerRef.current = scheduleResize;

    updateSize();
    setIsFullscreen(Boolean(getFullscreenElement()));
    window.addEventListener("resize", scheduleResize);
    window.addEventListener("orientationchange", scheduleResize);
    visualViewport?.addEventListener("resize", scheduleResize);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", onFullscreenChange);
    document.addEventListener("MSFullscreenChange", onFullscreenChange);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(trailingTimeout);
      resizeHandlerRef.current = null;
      window.removeEventListener("resize", scheduleResize);
      window.removeEventListener("orientationchange", scheduleResize);
      visualViewport?.removeEventListener("resize", scheduleResize);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", onFullscreenChange);
      document.removeEventListener("MSFullscreenChange", onFullscreenChange);
    };
  }, []);

  useEffect(() => {
    resizeHandlerRef.current?.();
  }, [isImmersive]);

  const syncFlipSize = useCallback((nextSize: Size) => {
    const flip = book.current?.pageFlip();
    if (!flip) return;

    const settings = flip.getSettings();
    settings.width = nextSize.w;
    settings.height = nextSize.h;
    settings.minWidth = nextSize.w;
    settings.maxWidth = nextSize.w;
    settings.minHeight = nextSize.h;
    settings.maxHeight = nextSize.h;

    const bookElement = shellRef.current?.querySelector<HTMLElement>(".flip");
    if (bookElement) {
      bookElement.style.minWidth = `${nextSize.w}px`;
      bookElement.style.minHeight = `${nextSize.h}px`;
    }
    flip.update();
  }, []);

  useLayoutEffect(() => {
    if (size) syncFlipSize(size);
  }, [size, syncFlipSize]);

  const hasInitialSize = size !== null;
  useEffect(() => {
    if (!hasInitialSize || bookReady) return;
    const timeout = window.setTimeout(() => setBookReady(true), 1500);
    return () => window.clearTimeout(timeout);
  }, [bookReady, hasInitialSize]);

  const next = useCallback(() => book.current?.pageFlip()?.flipNext(), []);
  const prev = useCallback(() => book.current?.pageFlip()?.flipPrev(), []);
  const jump = useCallback((i: number) => {
    book.current?.pageFlip()?.flip(i);
    setMenu(false);
    countRef.current?.querySelector("button")?.focus();
  }, []);
  const toggleMenu = () => setMenu((isOpen) => !isOpen);
  const onMenuTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartY.current = event.touches[0]?.clientY ?? null;
  };
  const onMenuTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const startY = touchStartY.current;
    const endY = event.changedTouches[0]?.clientY;
    touchStartY.current = null;
    if (startY !== null && endY !== undefined && endY - startY > 50) setMenu(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const pageListFocused = menuRef.current?.contains(document.activeElement) ?? false;
      if ((menu || pageListFocused) && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        const items = menuRef.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!items?.length) return;
        e.preventDefault();
        const focusedIndex = Array.from(items).indexOf(document.activeElement as HTMLButtonElement);
        const activeIndex = sections.findIndex((section) => section.index === activeSection);
        const current = focusedIndex >= 0 ? focusedIndex : Math.max(0, activeIndex);
        const direction = e.key === "ArrowDown" ? 1 : -1;
        items[(current + direction + items.length) % items.length].focus();
      } else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "Escape" && isImmersive) {
        setIsImmersive(false);
      } else if (e.key === "Escape" && menu) {
        setMenu(false);
        countRef.current?.querySelector("button")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeSection, isImmersive, menu, next, prev, sections]);

  useEffect(() => {
    if (!menu) return;
    const timeout = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLButtonElement>('[aria-current="page"]')?.focus();
    }, 250);
    return () => window.clearTimeout(timeout);
  }, [menu]);

  useEffect(() => {
    if (!shareStatus) return;
    const timeout = window.setTimeout(() => setShareStatus(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [shareStatus]);

  const fullscreen = async () => {
    const fullscreenDocument = document as FullscreenDocument;
    const fullscreenElement = getFullscreenElement();
    const exitFullscreen = fullscreenDocument.exitFullscreen
      ?? fullscreenDocument.webkitExitFullscreen
      ?? fullscreenDocument.msExitFullscreen;
    if (fullscreenElement || isFullscreen) {
      if (!exitFullscreen) {
        console.error("The active fullscreen mode cannot be exited through the Fullscreen API.");
        return;
      }
      try {
        await exitFullscreen.call(fullscreenDocument);
      } catch (error) {
        console.error("Unable to exit fullscreen mode.", error);
      }
      return;
    }
    if (isImmersive) {
      setIsImmersive(false);
      return;
    }
    const element = document.documentElement as FullscreenElement;
    const requestFullscreen = element.requestFullscreen
      ?? element.webkitRequestFullscreen
      ?? element.msRequestFullscreen;
    if (!requestFullscreen) {
      setIsImmersive(true);
      setMenu(false);
      return;
    }
    try {
      await requestFullscreen.call(element);
    } catch (error) {
      console.warn("Fullscreen request failed; using immersive mode instead.", error);
      setIsImmersive(true);
      setMenu(false);
    }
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
  const whatsappNumber = contact.chatWhatsapp.replace(/\D/g, "");
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  const contactLinks = (
    <>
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
    </>
  );
  const shellStyle: CSSProperties & {
    "--brochure-background-image": string;
    "--brochure-watermark-image": string;
    "--rail-inset": string;
  } = {
    "--brochure-background-image": `url("${backgroundImage}")`,
    "--brochure-watermark-image": `url("${watermarkImage}")`,
    "--rail-inset": `${size?.railInset ?? 0}px`,
  };
  const sidePanelStyle: CSSProperties & { "--book-height": string; "--book-offset-y": string } | undefined = size
    ? { "--book-height": `${size.h}px`, "--book-offset-y": `${size.offsetY}px` }
    : undefined;

  const label = (() => {
    if (portrait || page === 0 || page >= last) return `${page + 1}`;
    const left = page % 2 === 1 ? page : page - 1;
    return `${left + 1}-${left + 2}`;
  })();
  const progress = Math.min(100, ((page + 1) / total) * 100);
  const horizontalShift = shift - (size?.railInset ?? 0) / 2;
  const fullscreenActive = isFullscreen || isImmersive;
  const fullscreenLabel = fullscreenActive ? "Exit full screen" : "Full screen";

  return (
    <div
      ref={shellRef}
      className={`shell${isImmersive ? " immersive" : ""}`}
      data-brochure={slug}
      data-compact-mobile={size?.compactMobile ? "true" : "false"}
      style={shellStyle}
    >
      <main className="stage">
        <aside className="side-panel side-left" aria-label={content.controls.companyIntroduction}>
          <p className="side-tagline">
            {content.tagline.map((word) => <span key={word}>{word}</span>)}
          </p>
          <p className="side-prompt">{content.exploreHint}</p>
        </aside>
        <aside
          className="side-panel side-right"
          aria-label={content.controls.contactPanel}
          data-open={menu}
          style={sidePanelStyle}
          onTouchStart={onMenuTouchStart}
          onTouchEnd={onMenuTouchEnd}
          onTouchCancel={() => { touchStartY.current = null; }}
        >
          <nav className="page-navigation" aria-label={content.controls.pageList}>
            <span className="sheet-handle" aria-hidden="true" />
            <p className="page-list-heading">{content.controls.pageList}</p>
            <ul className="page-list" id="page-menu" ref={menuRef}>
              {sections.map((section) => (
                <li key={section.label}>
                  <button
                    aria-current={section.index === activeSection ? "page" : undefined}
                    onClick={() => jump(section.index)}
                  >
                    <span>{section.label}</span>
                    <span>{section.index + 1}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mobile-sheet-contact" role="group" aria-label={content.controls.contactPanel}>
              {contactLinks}
            </div>
          </nav>
          <div className="side-contact-card desktop-contact-card">
            <p className="contact-card-heading">{content.controls.contactPanel}</p>
            <div className="contact-action-row">{contactLinks}</div>
          </div>
        </aside>
        {size && (
          <div
            className="book-wrap"
            style={{
              width: portrait ? size.w : size.w * 2,
              height: size.h,
              transform: `translate(${horizontalShift}px, ${size.offsetY}px)`,
              visibility: bookReady ? "visible" : "hidden",
            }}
          >
            <Book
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
              onInit={() => {
                if (sizeRef.current) syncFlipSize(sizeRef.current);
                setBookReady(true);
              }}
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
              <img src={logoImage} alt={logoAlt} width={900} height={376} loading="eager" decoding="async" />
              <span className="spinner" aria-hidden="true" />
            </div>
            <span className="sr-only">{content.loadingText}</span>
          </div>
        )}
        {menu && (
          <button
            className="page-sheet-overlay"
            type="button"
            aria-label={content.controls.closePageList}
            onClick={() => {
              setMenu(false);
              countRef.current?.querySelector("button")?.focus();
            }}
          />
        )}
      </main>

      <div className="mobile-contact-card side-contact-card" role="group" aria-label={content.controls.contactPanel}>
        {contactLinks}
      </div>
      <div className="control-dock">
        {shareStatus && <span className="share-feedback" role="status">{shareStatus}</span>}
        <footer className={`controls${SHOW_PDF ? " controls-with-pdf" : ""}`}>
          <span className="control-tooltip" data-tooltip={content.controls.previousPage}>
            <button className="control-icon control-prev" onClick={prev} disabled={page === 0} aria-label={content.controls.previousPage}>
              <Icon name="prev" />
            </button>
          </span>
          <div className="count control-tooltip mobile-count" data-tooltip={content.controls.jumpToPage} ref={countRef}>
            <button
              className="count-btn"
              onClick={toggleMenu}
              aria-label={`${content.controls.jumpToPage}. ${content.controls.page} ${label} ${content.controls.of} ${total}`}
              aria-controls="page-menu"
            >
              <span className="page-indicator">
                <strong>{label}</strong>
                <span className="page-total">/ {total}</span>
                <svg className="page-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </span>
              <span className="page-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></span>
            </button>
          </div>
          <span className="control-tooltip next-control-tooltip" data-tooltip={content.controls.nextPage}>
            <button className="next-btn" onClick={next} disabled={page >= last} aria-label={content.controls.nextPage}>
              <Icon name="next" />
            </button>
          </span>
          <span className="control-divider" aria-hidden="true" />
          {SHOW_PDF && (
            <span className="control-tooltip" data-tooltip={content.downloadPdf}>
              <a className="control-icon" href={content.downloadPdfPath} download aria-label={content.downloadPdf}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                  <path d="M5 17v4h14v-4" />
                </svg>
              </a>
            </span>
          )}
          <span className="control-tooltip" data-tooltip={content.share.label}>
            <button className="control-icon" onClick={share} aria-label={content.share.label}>
              <Icon name="share" size={20} />
            </button>
          </span>
          {showFullscreenButton && (
            <span className="control-tooltip" data-tooltip={fullscreenLabel}>
              <button className="control-icon" onClick={fullscreen} aria-label={fullscreenLabel}>
                {fullscreenActive ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
                  </svg>
                ) : <Icon name="expand" size={20} />}
              </button>
            </span>
          )}
        </footer>
        {page === 0 && !hasTurnedPage && (
          <p className="turn-hint">{portrait ? content.controls.mobileTurnHint : content.controls.desktopTurnHint}</p>
        )}
      </div>
    </div>
  );
}
