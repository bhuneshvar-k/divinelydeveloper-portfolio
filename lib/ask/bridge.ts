/**
 * Lets any part of the desktop (widgets, the bot) run a suggested question in the
 * Ask window, even when that window is not mounted yet.
 */
const EVENT = "ask:run";

let pendingLabel: string | null = null;

export function queueAsk(label: string): void {
  pendingLabel = label;
  window.dispatchEvent(new CustomEvent(EVENT, { detail: label }));
}

export function takePendingAsk(): string | null {
  const label = pendingLabel;
  pendingLabel = null;
  return label;
}

export function onAskRun(handler: (label: string) => void): () => void {
  const listener = (event: Event) => {
    pendingLabel = null;
    handler((event as CustomEvent<string>).detail);
  };
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
