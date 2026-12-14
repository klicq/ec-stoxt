import { useId, useRef } from 'react';
import { languages, type Language } from './languages';

type Props = { value: Language; onChange: (next: Language) => void };
export function LanguageMenu({ value, onChange }: Props) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const active = languages.find(l => l.code === value) ?? languages[0];
  function show() {
    const box = trigger.current!.getBoundingClientRect();
    const menu = list.current!;
    const above = box.bottom > innerHeight * .6;
    const room = above ? box.top : innerHeight - box.bottom;
    Object.assign(menu.style, {
      left: Math.max(8, Math.min(innerWidth - 208, box.right - 200)) + 'px',
      top: above ? 'auto' : box.bottom + 6 + 'px',
      bottom: above ? innerHeight - box.top + 6 + 'px' : 'auto',
      maxHeight: Math.max(100, room - 16) + 'px'
    });
    menu.showPopover();
    menu.querySelector<HTMLButtonElement>('[aria-checked=true]')?.focus();
  }
  return <div className="xt-language" data-tour="language">
    <button type="button" ref={trigger} className="xt-trigger" aria-label={active.label + ' · ' + active.name}
      aria-haspopup="menu" {...{popovertarget:id}} onClick={e => {
        e.preventDefault();
        if (list.current?.matches(':popover-open')) list.current.hidePopover();
        else show();
      }} onKeyDown={e => {
        if (['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); show(); }
      }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2C6 7 6 17 12 22 18 17 18 7 12 2Z"/></svg>
      {active.code.toUpperCase()}
      <svg className="xt-chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>
    </button>
    <div id={id} ref={list} role="menu" aria-label={active.label} className="xt-options" {...{popover:'auto'}}
      onBlur={e=>{if (!e.currentTarget.contains(e.relatedTarget) && e.relatedTarget !== trigger.current) e.currentTarget.hidePopover()}}
      onKeyDown={e => {
        const n = languages.length;
        const current = Array.from(e.currentTarget.children).indexOf(document.activeElement!);
        const keys: Record<string,number> = {Home:0, End:n-1, ArrowDown:(current+1)%n, ArrowUp:(current+n-1)%n};
        if (Object.prototype.hasOwnProperty.call(keys,e.key)) {
          e.preventDefault();
          (e.currentTarget.children[keys[e.key]] as HTMLElement).focus();
        }
      }}>
      {languages.map(({code,name})=><button key={code} type="button" lang={code}
        role="menuitemradio" aria-checked={active.code===code} tabIndex={-1}
        onClick={() => {
          list.current?.hidePopover();
          trigger.current?.focus({preventScroll:true});
          if (value!==code) onChange(code);
        }}>
        {name}{active.code===code && <span aria-hidden="true">✓</span>}
      </button>)}
    </div>
  </div>;
}
