/* AaryaAI shared UI: React components with no build step (plain JS, no JSX).
   Load ui.css once, wrap the page in <Page>, and pass content as props. */
import { createContext, createElement as h, useContext, useEffect, useState } from 'react';
import { cover, flow, scenes } from './art.js';

const LinkContext = createContext(null);

/** Gives in-site links the app's router. `component` must accept `to`, e.g. React Router's Link. */
export function LinkProvider({ component, children }) {
  return h(LinkContext.Provider, { value: component }, children);
}

/** In-site paths use the router, everything else is a plain link. */
export function Anchor({ href, children, ...rest }) {
  const Router = useContext(LinkContext);
  if (Router && href.startsWith('/') && !href.startsWith('//')) return h(Router, { to: href, ...rest }, children);
  return h('a', { href, ...rest }, children);
}

const cx = (...names) => names.filter(Boolean).join(' ');

export function Page({ vertical = 'hub', theme, className, children }) {
  return h('div', { className: cx('aa-page', className), 'data-vertical': vertical, 'data-theme': theme },
    h('a', { className: 'aa-skip', href: '#main' }, 'Skip to the page'), children);
}

export function Button({ href, tone, children, ...rest }) {
  const className = cx('aa-btn', tone && `aa-btn-${tone}`);
  return href ? h(Anchor, { href, className, ...rest }, children) : h('button', { type: 'button', className, ...rest }, children);
}

const actions = (list, tones) => list?.length
  ? h('div', { className: 'aa-acts' }, list.map((a, i) => h(Button, { key: a.label, href: a.href, tone: tones[i] ?? tones.at(-1) }, a.label))) : null;

/* Art strings come only from art.js, never from props or content. */
const svg = (html, className) => h('div', { className, dangerouslySetInnerHTML: { __html: html } });
/** A section drawing ("articles", "use-cases", "labs", "exams") or an article cover by slug. */
export function Art({ name, className }) {
  return svg(Object.hasOwn(scenes, name) ? scenes[name] : cover(name), className);
}
/** The steps of an agent. `steps` is a list of true (a person decides) or false. */
export function Flow({ steps, className }) {
  return svg(flow(steps.map(Boolean)), cx('aa-flow', className));
}

const GLYPHS = {
  hub: 'M9 23h5v-5h5v-5h6', articles: 'M11 11h12M11 17h12M11 23h7',
  usecases: 'M17 10v5M17 15l-6 5M17 15l6 5M17 9.5a.5.5 0 1 0 .01 0M10.5 21.5a.5.5 0 1 0 .01 0M23.5 21.5a.5.5 0 1 0 .01 0',
  labs: 'M10 12l5 5.5-5 5.5M18 23h6', exams: 'M10.5 18l4.5 4.5L24 13', roleprep: 'M10 12h14v9h-7l-4 4v-4h-3z',
  compass: 'M22 11l-3 8-7 6 3-8z', spark: 'M17 9v5M17 22v5M8.5 18h5M20.5 18h5M12 13l2 2M22 13l-2 2',
  deutsch: 'M11 12h6M11 18h5M11 12v12h6M20 12v8a3 3 0 0 0 4 0v-8',
};
export function VerticalIcon({ vertical }) {
  return h('svg', { className: 'aa-icon', viewBox: '0 0 34 38', 'aria-hidden': true, 'data-vertical': vertical },
    h('path', { d: 'M17 1l16 9v18l-16 9-16-9V10z' }), h('path', { d: GLYPHS[vertical] }));
}

/** The solid mark from BRAND.md section 2, then the logotype. */
export function Brand({ href = '/', section }) {
  return h(Anchor, { href, className: 'aa-brand', 'aria-label': section ? `AaryaAI ${section}` : 'AaryaAI home' },
    h('svg', { viewBox: '0 0 64 64', 'aria-hidden': true },
      h('path', { d: 'M32 2 L58 17 V47 L32 62 L6 47 V17 Z', fill: '#5b4bd6' }),
      h('path', { d: 'M19 50 L32 25 L45 50 M23 41 H41 M22 12 L32 22 L42 12', stroke: '#fff', strokeWidth: 4.2, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }),
      h('circle', { cx: 32, cy: 15.5, r: 3.6, fill: '#fff' })),
    h('span', null, 'aarya', h('i', null, 'ai')), section && h('em', null, section));
}

export function Header({ home, section, links = [], current }) {
  const [open, setOpen] = useState(false);
  const items = links.map((l) => h(Anchor, { key: l.href, href: l.href, 'aria-current': l.href === current ? 'page' : undefined }, l.label));
  return h('header', { className: 'aa-header' }, h('div', { className: 'aa-wrap' },
    h(Brand, { href: home, section }),
    h('nav', { className: 'aa-nav', 'aria-label': 'Main' }, items),
    h('details', { className: 'aa-menu', open, onToggle: (e) => setOpen(e.currentTarget.open), onKeyDown: (e) => { if (e.key === 'Escape') setOpen(false); } },
      h('summary', null, open ? 'Close' : 'Menu'),
      h('div', { onClick: (e) => { if (e.target.closest('a')) setOpen(false); } }, h('nav', { 'aria-label': 'Menu' }, items)))));
}

export function Hero({ title, lead, actions: list, note, children }) {
  return h('div', { className: 'aa-hero' }, h('div', { className: 'aa-wrap' },
    h('div', null, h('h1', null, title), h('p', { className: 'aa-lead' }, lead), actions(list, ['white', 'line']), note && h('p', { className: 'aa-small' }, note)),
    children));
}

/** A drawing with a short text under it, for a hero's right-hand side. */
export function Feature({ art, flow: steps, code, kicker, title, text, action }) {
  return h('div', { className: 'aa-glass' },
    code ? h('code', { className: 'aa-code' }, code.map((line, i) => h('i', { key: i }, line)))
      : steps ? h(Flow, { steps, className: 'aa-glass-art' }) : h(Art, { name: art, className: 'aa-glass-art' }),
    h('div', { className: 'aa-glass-text' }, kicker && h('span', { className: 'aa-kicker' }, kicker), h('h2', null, title), h('p', null, text),
      action && h(Button, { href: action.href, tone: 'white' }, action.label)));
}

/** One full-width line that links somewhere. Gold (`tone="date"`) is only for dates that matter. */
export function Strip({ lead, children, href, tone }) {
  return h(Anchor, { href, className: cx('aa-strip', tone === 'date' && 'aa-strip-date') }, h('div', { className: 'aa-wrap' }, h('b', null, lead), h('span', null, children)));
}

export function Section({ title, lead, split, id, children }) {
  return h('section', { className: cx('aa-section', split && 'aa-split'), id }, h('div', { className: 'aa-wrap' },
    h('div', null, h('h2', { className: 'aa-section-title' }, title), lead && h('p', { className: 'aa-section-lead' }, lead)),
    h('div', { className: 'aa-section-body' }, children)));
}

/** Pick a need on the left, see where to start on the right, in that vertical's colour. */
export function Chooser({ label, options, onChoose }) {
  const [id, setId] = useState(options[0].id);
  const it = options.find((o) => o.id === id);
  return h('div', { className: 'aa-chooser' },
    h('div', { className: 'aa-options', role: 'group', 'aria-label': label }, options.map((o) => h('button', {
      key: o.id, type: 'button', className: 'aa-option', 'data-vertical': o.vertical, 'aria-pressed': o.id === id,
      onClick: () => { setId(o.id); onChoose?.(o.id); },
    }, h(VerticalIcon, { vertical: o.vertical }), o.label))),
    h('div', { className: 'aa-panel', 'data-vertical': it.vertical, 'aria-live': 'polite' },
      it.flow ? h(Flow, { key: id, steps: it.flow, className: 'aa-glass-art' }) : h(Art, { key: id, name: it.art, className: 'aa-glass-art' }),
      h('div', { className: 'aa-glass-text' }, h('span', { className: 'aa-kicker' }, it.kicker), h('h3', null, it.title), h('p', null, it.text),
        h(Button, { href: it.action.href, tone: 'white' }, it.action.label))));
}

export function Tiles({ children }) { return h('div', { className: 'aa-tiles' }, children); }
export function Tile({ span = 6, vertical, title, children }) {
  return h('div', { className: 'aa-tile', 'data-vertical': vertical, style: { '--aa-span': span } }, title && h('h3', null, title), children);
}
export function QuoteTile({ span = 5, vertical, quote, source, href }) {
  return h(Anchor, { href, className: 'aa-tile aa-quote', 'data-vertical': vertical, style: { '--aa-span': span } }, h('blockquote', null, quote), h('span', null, source));
}
export function FlowLinks({ items }) {
  return h('div', { className: 'aa-pics' }, items.map((i) => h(Anchor, { key: i.href, href: i.href }, h(Flow, { steps: i.flow, className: 'aa-light' }), i.title)));
}
export function PriceList({ items }) {
  return h('ul', { className: 'aa-prices' }, items.map((i) => h('li', { key: i.href }, h(Anchor, { href: i.href }, i.title), h('span', null, i.time), h('span', null, i.price), i.note && h('em', null, i.note))));
}

export function Rows({ items, columns = 1 }) {
  return h('ul', { className: cx('aa-rows', columns === 2 && 'aa-rows-2') }, items.map((i) => {
    const inner = [h('b', { key: 't' }, i.title), i.text && h('span', { key: 's' }, i.text), i.note && h('em', { key: 'n' }, i.note)];
    return h('li', { key: i.title }, i.href ? h(Anchor, { href: i.href, className: 'aa-row' }, inner) : h('div', { className: 'aa-row' }, inner));
  }));
}

export function Faq({ items }) {
  return h('dl', { className: 'aa-faq' }, items.map((i) => h('div', { key: i.q }, h('dt', null, i.q), h('dd', null, i.a))));
}

export function Family({ items }) {
  return h('div', { className: 'aa-family' }, items.map((i) => h(Anchor, { key: i.href, href: i.href, 'data-vertical': i.vertical },
    h(VerticalIcon, { vertical: i.vertical }), h('span', null, h('b', null, i.name), i.text))));
}

/** One practice question. The reason shows as soon as an option is picked. */
export function Quiz({ title, scenario, question, options, correct, why, onAnswer }) {
  const [picked, setPicked] = useState(null);
  const right = picked === correct;
  return h('div', { className: 'aa-quiz' }, title && h('h3', null, title), scenario && h('p', { style: { marginTop: 8 } }, scenario), h('p', { className: 'aa-quiz-q' }, question),
    options.map((o, i) => h('button', {
      key: i, type: 'button', disabled: picked !== null, onClick: () => { setPicked(i); onAnswer?.(i === correct); },
      className: cx('aa-answer', picked !== null && i === correct && 'aa-answer-right', picked === i && !right && 'aa-answer-wrong'),
    }, h('b', null, 'ABCDEFGH'[i]), h('span', null, o))),
    h('div', { 'aria-live': 'polite' }, picked !== null && h('div', { className: cx('aa-why', !right && 'aa-why-wrong') },
      h('b', null, right ? 'Correct. ' : `Not quite. The answer is ${'ABCDEFGH'[correct]}. `), why)));
}

const HEX = 'M13 1.5l11 6.3v12.9l-11 6.3-11-6.3V7.8z';
/** An agent working through its steps, then waiting for the visitor to make the decision. */
export function AgentRun({ title, label, steps, decision, onDecide }) {
  const [done, setDone] = useState(0);
  const [choice, setChoice] = useState(null);
  const waiting = done >= steps.length;
  useEffect(() => {
    if (waiting) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setDone(still ? steps.length : done + 1), still ? 0 : 900);
    return () => clearTimeout(t);
  }, [done, waiting, steps.length]);
  const outcome = choice === null ? null : decision.options[choice];
  return h('div', { className: 'aa-glass aa-run' },
    h('div', { className: 'aa-run-top' }, h('b', null, title), h('span', null, label)),
    h('ol', null, steps.map((s, i) => h('li', { key: s, 'data-state': i < done ? 'done' : i === done ? 'now' : 'next' },
      h('svg', { viewBox: '0 0 26 29', 'aria-hidden': true }, h('path', { d: HEX }), h('path', { d: 'M8 14.5l3.8 3.8 6.6-7.4' })), h('span', null, s)))),
    h('div', { className: cx('aa-run-ask', !waiting && 'aa-run-wait'), 'aria-live': 'polite' },
      !waiting ? h('p', null, 'The agent is working. It stops here for you.')
        : outcome ? [h('h2', { key: 'h' }, outcome.title), h('p', { key: 'p' }, outcome.text), h('div', { key: 'a', className: 'aa-acts' },
            h(Button, { href: decision.next.href }, decision.next.label), h(Button, { tone: 'quiet', onClick: () => { setChoice(null); setDone(0); } }, 'Run it again'))]
        : [h('h2', { key: 'h' }, decision.title), h('p', { key: 'p' }, decision.text), h('div', { key: 'a', className: 'aa-acts' },
            decision.options.map((o, i) => h(Button, { key: o.label, tone: i ? 'quiet' : undefined, onClick: () => { setChoice(i); onDecide?.(o.label); } }, o.label)))]));
}

/** Pick what applies to you and read the answer straight away. */
export function Check({ question, options, onPick }) {
  const [id, setId] = useState(null);
  const it = options.find((o) => o.id === id);
  return h('div', { className: 'aa-glass aa-pad aa-check' }, h('h2', null, question),
    options.map((o) => h('button', { key: o.id, type: 'button', 'aria-pressed': o.id === id, onClick: () => { setId(o.id); onPick?.(o.id); } }, o.label)),
    h('div', { 'aria-live': 'polite' }, it && h('div', { className: cx('aa-result', it.due && 'aa-result-due') }, h('b', null, it.title), h('p', null, it.text),
      it.link && h('p', null, h(Anchor, { href: it.link.href }, it.link.label)))));
}

export function Closing({ title, action }) {
  return h('div', { className: 'aa-closing' }, h('div', { className: 'aa-wrap' }, h('h2', null, title), h(Button, { href: action.href, tone: 'white' }, action.label)));
}

export function Footer({ children, links = [] }) {
  return h('footer', { className: 'aa-footer' }, h('div', { className: 'aa-wrap' }, h('p', null, children),
    h('nav', { 'aria-label': 'More' }, links.map((l) => h(Anchor, { key: l.href, href: l.href }, l.label)))));
}

/** A whole landing page from one object: hero, one detail section, questions, closing. */
export function LandingPage({ page, header, footer, children }) {
  return h(Page, { vertical: page.vertical }, header, h('main', { id: 'main', tabIndex: -1 },
    h(Hero, page.hero, page.visual),
    h(Section, { title: page.detail.title, lead: page.detail.lead, id: page.detail.id, split: true }, page.detail.body), children,
    h(Section, { title: 'Fair questions', split: true }, h(Faq, { items: page.questions })),
    h(Closing, page.closing)), footer);
}
