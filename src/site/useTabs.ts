import { useRef, useState, type KeyboardEvent } from 'react';

/** Tab buttons that work with the arrow, Home and End keys. */
export function useTabs(ids: string[], panel: string, onPick?: () => void) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (k: number, focus = false) => {
    const next = (k + ids.length) % ids.length;
    setI(next);
    onPick?.();
    if (focus) refs.current[next]?.focus();
  };
  const tab = (k: number) => ({
    ref: (el: HTMLButtonElement | null) => { refs.current[k] = el; },
    type: 'button' as const,
    role: 'tab',
    id: `${panel}-${ids[k]}`,
    'aria-selected': k === i,
    'aria-controls': panel,
    tabIndex: k === i ? 0 : -1,
    onClick: () => pick(k),
    onKeyDown: (e: KeyboardEvent) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ids.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      pick(to, true);
    },
  });
  return { i, tab, panelProps: { id: panel, role: 'tabpanel', 'aria-labelledby': `${panel}-${ids[i]}` } };
}
