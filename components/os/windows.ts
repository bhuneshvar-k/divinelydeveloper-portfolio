export type AppId = "home" | "ask" | "projects" | "experience" | "skills" | "contact" | "about" | "apps";

export interface WindowFlags {
  open: boolean;
  minimized: boolean;
  maximized: boolean;
}

export interface WindowState {
  windows: Record<AppId, WindowFlags>;
  /** Open windows from bottom to top. */
  order: AppId[];
}

export type WindowAction =
  | { type: "open"; id: AppId }
  | { type: "close"; id: AppId }
  | { type: "focus"; id: AppId }
  | { type: "minimize"; id: AppId }
  | { type: "toggleMaximize"; id: AppId };

const CLOSED: WindowFlags = { open: false, minimized: false, maximized: false };

export const APP_IDS: AppId[] = ["home", "about", "ask", "projects", "experience", "skills", "contact", "apps"];

export const initialState: WindowState = {
  windows: Object.fromEntries(APP_IDS.map((id) => [id, CLOSED])) as Record<AppId, WindowFlags>,
  order: [],
};

const raise = (order: AppId[], id: AppId): AppId[] => [...order.filter((item) => item !== id), id];

export function windowReducer(state: WindowState, action: WindowAction): WindowState {
  const current = state.windows[action.id];
  const update = (flags: WindowFlags, order: AppId[]): WindowState => ({
    windows: { ...state.windows, [action.id]: flags },
    order,
  });

  switch (action.type) {
    case "open":
      return update({ ...current, open: true, minimized: false }, raise(state.order, action.id));
    case "close":
      return update(CLOSED, state.order.filter((id) => id !== action.id));
    case "focus":
      return current.open ? update({ ...current, minimized: false }, raise(state.order, action.id)) : state;
    case "minimize":
      return current.open ? update({ ...current, minimized: true }, state.order) : state;
    case "toggleMaximize":
      return current.open
        ? update({ ...current, maximized: !current.maximized }, raise(state.order, action.id))
        : state;
  }
}

/** The top-most window that is visible, or null when nothing is showing. */
export function activeWindow(state: WindowState): AppId | null {
  for (let index = state.order.length - 1; index >= 0; index -= 1) {
    const id = state.order[index];
    if (!state.windows[id].minimized) return id;
  }
  return null;
}
