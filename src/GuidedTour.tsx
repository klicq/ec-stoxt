import { LocaleContext, translator } from './translation';
import {useContext} from 'react';
import {useMemo} from 'react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './guided-tour.css';

export type Stop = { chapter: string; target: string; title: string; text: string; route?: string };
type Props = {
  name: string;
  italian: boolean;
  intro: string;
  steps: Stop[];
  visit: (step: Stop | null) => void;
  compact?: boolean;
  floating?: boolean;
};

function Compass() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="m16 8-2.6 5.4L8 16l2.6-5.4z" />
    </svg>
  );
}

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max));

// Align to the visible portion of the target, including nested scrolling drawers.
function position(target: HTMLElement, card: HTMLElement, ring: HTMLElement) {
  const rect = target.getBoundingClientRect();
  const w = document.documentElement.clientWidth,
    h = window.innerHeight;
  let left = Math.max(6, rect.left),
    right = Math.min(w - 6, rect.right);
  let top = Math.max(6, rect.top),
    bottom = Math.min(h - 6, rect.bottom);
  for (let el = target.parentElement; el && el !== document.body; el = el.parentElement) {
    const style = getComputedStyle(el);
    if (style.overflow === 'visible') continue;
    const box = el.getBoundingClientRect();
    if (style.overflowX !== 'visible') {
      left = Math.max(left, box.left);
      right = Math.min(right, box.right);
    }
    if (style.overflowY !== 'visible') {
      top = Math.max(top, box.top);
      bottom = Math.min(bottom, box.bottom);
    }
  }
  if (right <= left || bottom <= top) return false;
  const width = card.offsetWidth,
    height = card.offsetHeight;
  const gap = 20,
    margin = 12;
  const xCenter = clamp((left + right - width) / 2, margin, w - width - margin);
  const yCenter = clamp((top + bottom - height) / 2, margin, h - height - margin);
  let x = xCenter,
    y = yCenter;
  if (right + gap + width <= w - margin) x = right + gap;
  else if (left - gap - width >= margin) x = left - gap - width;
  else if (bottom + gap + height <= h - margin) y = bottom + gap;
  else if (top - gap - height >= margin) y = top - gap - height;
  else {
    // On short screens reserve space for the controls and frame the visible slice.
    if (h - bottom >= top) {
      y = h - height - margin;
      bottom = Math.min(bottom, y - gap);
    } else {
      y = margin;
      top = Math.max(top, y + height + gap);
    }
  }
  if (bottom <= top) return false;
  Object.assign(ring.style, {
    left: left - 4 + 'px',
    top: top - 4 + 'px',
    width: right - left + 8 + 'px',
    height: bottom - top + 8 + 'px',
  });
  Object.assign(card.style, { left: x + 'px', top: y + 'px' });
  return true;
}

function follow(step: Stop, layer: HTMLDialogElement, skip: () => void) {
  const card = layer.querySelector<HTMLElement>('.gt-card')!;
  const ring = layer.querySelector<HTMLElement>('.gt-ring')!;
  let target: HTMLElement | undefined;
  let frame = 0;
  let expanded: HTMLDetailsElement | undefined;
  let timer = 0;
  function schedule() {
    if (!frame) frame = requestAnimationFrame(layout);
  }
  const observer = new ResizeObserver(schedule);
  observer.observe(card);
  observer.observe(document.body);
  window.addEventListener('resize', schedule);
  window.addEventListener('scroll', schedule, true);
  let deadline = performance.now() + (step.route ? 5000 : 3000);
  let lastBox = '';
  function layout() {
    frame = 0;
    clearTimeout(timer);
    const route = location.pathname.replace(/\/$/, '') + location.search;
    const ready = !step.route || route === step.route.replace(/\/$/, '');
    const node = ready
      ? Array.from(document.querySelectorAll<HTMLElement>('[data-tour="' + step.target + '"]')).find(
          (el) => el.offsetWidth && el.offsetHeight && getComputedStyle(el).visibility !== 'hidden',
        )
      : undefined;
    if (node && node !== target) {
      if (target) observer.unobserve(target);
      target = node;
      // A product dialog may have opened after the tour. Keep the guide above it.
      if (node.closest('dialog[open]') && layer.open && !layer.contains(document.activeElement)) {
        layer.close();
        layer.showModal();
      }
      if (node instanceof HTMLDetailsElement && !node.open) {
        expanded = node;
        node.open = true;
      }
      observer.observe(node);
      node.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
      lastBox = '';
    }
    if (node) {
      let r = node.getBoundingClientRect();
      // If centering leaves two short gaps, shift the page to make one full gap.
      // Scroll only the page here. A fixed dialog's inner scroll was handled above.
      const reserve = card.offsetHeight + 36;
      const noSide = Math.max(r.left, innerWidth - r.right) < card.offsetWidth + 32;
      if (
        noSide &&
        r.top < reserve &&
        innerHeight - r.bottom < reserve &&
        r.height + reserve + 12 <= innerHeight &&
        !node.closest('[aria-modal="true"]')
      ) {
        const down = r.bottom + reserve - innerHeight;
        const up = r.top - reserve;
        const delta = r.top - down > 84 || scrollY + up < 0 ? down : up;
        window.scrollBy({ top: delta, behavior: 'instant' });
        r = node.getBoundingClientRect();
      }
      const box = [r.top, r.left, r.width, r.height, innerWidth, innerHeight, card.offsetHeight].join();
      if ((box === lastBox && layer.hasAttribute('data-ready')) || position(node, card, ring)) {
        lastBox = box;
        if (!layer.hasAttribute('data-ready')) {
          layer.setAttribute('data-ready', step.target);
          card.scrollTop = 0;
          card.querySelector<HTMLElement>('.gt-primary')?.focus({ preventScroll: true });
        }
        deadline = performance.now() + 2200;
        // Recheck after lazy content, fonts and route animations settle.
        timer = window.setTimeout(schedule, 450);
        return;
      }
    } else {
      if (target) {
        observer.unobserve(target);
        deadline = performance.now() + 2200;
      }
      target = undefined;
      layer.removeAttribute('data-ready');
    }
    if (performance.now() > deadline) return skip();
    timer = window.setTimeout(schedule, 60);
  }
  schedule();
  return () => {
    if (expanded) expanded.open = false;
    observer.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('scroll', schedule, true);
  };
}

export default function GuidedTour({ name, italian, intro, steps: originalSteps, visit, compact, floating }: Props) {
  const locale=useContext(LocaleContext);
  const msg=useMemo(()=>(value:string)=>translator(locale)(value),[locale]);
  const steps=useMemo(()=>originalSteps.map(step=>({...step,chapter:msg(step.chapter),title:msg(step.title),text:msg(step.text)})),[originalSteps,msg]);
  const key = 'stockora.tour.v1';
  // -2 is closed, -1 is the non-modal invitation, 0 and above are live stops.
  const [index, setIndex] = useState(-2);
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const direction = useRef(1);
  const initialized = useRef(false);
  const active = index >= 0,
    welcome = index === -1;
  const step = steps[index];
  const t = (en: string, it: string) => (italian ? it : msg(en));
  const label = t('Guided tour', 'Visita guidata');
  const restart = t('Restart guided tour', 'Riavvia la visita guidata');
  const hide = t('Hide tutorial', 'Nascondi guida');
  const last = index === steps.length - 1;

  function close(completed = false, restore = true) {
    try {
      localStorage.setItem(key, completed ? 'completed' : 'dismissed');
      sessionStorage.removeItem(key);
    } catch {
      /* Storage may be blocked. The tour still works in memory. */
    }
    dialog.current?.close();
    if (active) visit(null);
    setIndex(-2);
    if (restore)
      requestAnimationFrame(() => {
        const button = launcher.current;
        if (!button) return;
        const bounds = button.getBoundingClientRect();
        const visible = button.offsetWidth && bounds.left >= 0 && bounds.right <= innerWidth;
        const destination = visible ? button : document.querySelector<HTMLElement>('[data-tour-menu]');
        destination?.focus({ preventScroll: true });
      });
  }

  function move(next: number) {
    if (next === index) return;
    if (!steps[next]) return close();
    if (!active && document.querySelector('dialog[open]:not(.gt-layer), [aria-modal="true"]')) return;
    direction.current = next < index ? -1 : 1;
    try {
      localStorage.setItem(key, 'started');
      sessionStorage.setItem(key, steps[next].target);
    } catch {
      /* Optional persistence */
    }
    dialog.current?.removeAttribute('data-ready');
    setIndex(next);
    visit(steps[next]);
  }

  // Keep navigation callbacks current without re-opening a drawer on parent renders.
  const events = useRef({ close, move });
  useEffect(() => {
    events.current = { close, move };
  });

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (initialized.current) return;
      initialized.current = true;
      try {
        const status = localStorage.getItem(key);
        const saved = sessionStorage.getItem(key);
        const navigation = performance.getEntriesByType('navigation')[0] as
          PerformanceNavigationTiming | undefined;
        if (status === 'started' && navigation?.type === 'reload' && saved) {
          const resume = steps.findIndex((item) => item.target === saved);
          if (resume >= 0) return events.current.move(resume);
        }
        if (status === 'completed' || status === 'dismissed' || status === 'started') return;
      } catch {
        /* Show the introduction when storage is unavailable. */
      }
      setIndex(-1);
    });
    return () => cancelAnimationFrame(frame);
  }, [key, steps]);

  useEffect(() => {
    if (!active && !welcome) return;
    const layer = dialog.current;
    if (active) layer?.showModal();
    function keyboard(event: KeyboardEvent) {
      if (active) event.stopPropagation();
      if (event.key === 'Escape') {
        event.preventDefault();
        events.current.close();
      }
    }
    function interrupt() {
      events.current.close(false, false);
    }
    function outside(event: Event) {
      if (event.target instanceof Element && !event.target.closest('.gt-card')) interrupt();
    }
    if (welcome) document.addEventListener('pointerdown', outside, true);
    window.addEventListener('keydown', keyboard, true);
    window.addEventListener('popstate', interrupt);
    return () => {
      layer?.close();
      document.removeEventListener('pointerdown', outside, true);
      window.removeEventListener('keydown', keyboard, true);
      window.removeEventListener('popstate', interrupt);
    };
  }, [active, welcome]);

  useEffect(() => {
    if (!step || !dialog.current) return;
    return follow(step, dialog.current, () => events.current.move(index + direction.current));
  }, [step, index]);

  if (!active && !welcome)
    return (
      <button
        type="button"
        ref={launcher}
        className={floating ? 'gt-launch gt-float' : 'gt-launch nav-item'}
        onClick={() => move(0)}
        title={restart}
        aria-label={restart}
      >
        <Compass />
        {!compact && <span>{label}</span>}
      </button>
    );

  const card = (
    <div
      className="gt-card"
      role={welcome ? 'region' : undefined}
      aria-label={welcome ? label : undefined}
    >
      <div className="gt-header">
        <label className="gt-jump">
          <Compass />
          <span>{welcome ? t('Choose a feature', 'Scegli una funzione') : step.chapter}</span>
          <svg
            aria-hidden="true"
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m3 6 5 5 5-5" />
          </svg>
          <select
            aria-label={t('Jump to a feature', 'Vai a una funzione')}
            value={index}
            onChange={(e) => move(Number(e.target.value))}
          >
            {welcome && (
              <option value="-1" disabled>
                {label}
              </option>
            )}
            {Array.from(new Set(steps.map((s) => s.chapter))).map((chapter) => (
              <optgroup key={chapter} label={chapter}>
                {steps.map(
                  (item, i) =>
                    item.chapter === chapter && (
                      <option key={item.target} value={i}>
                        {i + 1}. {item.title}
                      </option>
                    ),
                )}
              </optgroup>
            ))}
          </select>
        </label>
        <span>
          {welcome
            ? steps.length + t(' steps', ' passi')
            : t('Step ', 'Passo ') + (index + 1) + ' / ' + steps.length}
        </span>
      </div>
      {active && (
        <div className="gt-meter" aria-hidden="true">
          {steps.map((s, i) => (
            <i key={s.target} data-filled={i <= index} />
          ))}
        </div>
      )}
      <div aria-live="polite" aria-atomic="true" className="gt-copy">
        <h2 id="gt-title">{welcome ? t('Explore ', 'Scopri ') + name : step.title}</h2>
        <p id="gt-text">{welcome ? msg(intro) : step.text}</p>
      </div>
      <div className="gt-actions">
        <button type="button" className="gt-hide" onClick={() => close()}>
          {hide}
        </button>
        {index > 0 && (
          <button type="button" onClick={() => move(index - 1)}>
            {t('Back', 'Indietro')}
          </button>
        )}
        <button
          type="button"
          className="gt-primary"
          onClick={() => (last ? close(true) : move(index + 1))}
        >
          {welcome
            ? t('Start guided tour', 'Inizia visita guidata')
            : last
              ? t('Finish tour', 'Termina')
              : t('Next', 'Avanti')}
          {!last && (
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M2 8h12M8 2l6 6-6 6" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
  return createPortal(
    welcome ? (
      <div className="gt-welcome">{card}</div>
    ) : (
      <dialog
        ref={dialog}
        className="gt-layer"
        aria-labelledby="gt-title"
        aria-describedby="gt-text"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
      >
        <div className="gt-ring" aria-hidden="true" />
        <button type="button" className="gt-wait" onClick={() => close()}>
          {hide}
        </button>
        {card}
      </dialog>
    ),
    document.body,
  );
}
