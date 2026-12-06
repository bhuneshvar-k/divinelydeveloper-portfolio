import { describe, expect, test } from "vitest";
import { activeWindow, initialState, windowReducer, type WindowState } from "@/components/os/windows";

const apply = (state: WindowState, ...actions: Parameters<typeof windowReducer>[1][]) =>
  actions.reduce(windowReducer, state);

describe("windowReducer", () => {
  test("opening an app marks it open and puts it on top", () => {
    const state = apply(initialState, { type: "open", id: "ask" }, { type: "open", id: "projects" });
    expect(state.windows.ask.open).toBe(true);
    expect(state.order).toEqual(["ask", "projects"]);
    expect(activeWindow(state)).toBe("projects");
  });

  test("focusing an app raises it without reopening anything else", () => {
    const state = apply(initialState, { type: "open", id: "ask" }, { type: "open", id: "projects" }, { type: "focus", id: "ask" });
    expect(state.order).toEqual(["projects", "ask"]);
  });

  test("closing removes the window from the stack and clears maximize", () => {
    const state = apply(
      initialState,
      { type: "open", id: "ask" },
      { type: "toggleMaximize", id: "ask" },
      { type: "close", id: "ask" },
    );
    expect(state.windows.ask).toEqual({ open: false, minimized: false, maximized: false });
    expect(state.order).toEqual([]);
  });

  test("minimizing hides the window and hands focus to the next one", () => {
    const state = apply(initialState, { type: "open", id: "ask" }, { type: "open", id: "projects" }, { type: "minimize", id: "projects" });
    expect(state.windows.projects.minimized).toBe(true);
    expect(activeWindow(state)).toBe("ask");
  });

  test("opening a minimized app restores it", () => {
    const state = apply(initialState, { type: "open", id: "ask" }, { type: "minimize", id: "ask" }, { type: "open", id: "ask" });
    expect(state.windows.ask.minimized).toBe(false);
    expect(activeWindow(state)).toBe("ask");
  });

  test("toggleMaximize flips the flag and raises the window", () => {
    const state = apply(initialState, { type: "open", id: "ask" }, { type: "open", id: "home" }, { type: "toggleMaximize", id: "ask" });
    expect(state.windows.ask.maximized).toBe(true);
    expect(activeWindow(state)).toBe("ask");
  });

  test("actions on a closed window are ignored", () => {
    const state = apply(initialState, { type: "minimize", id: "ask" }, { type: "focus", id: "ask" }, { type: "toggleMaximize", id: "ask" });
    expect(state).toEqual(initialState);
  });

  test("no window is active when everything is closed", () => {
    expect(activeWindow(initialState)).toBeNull();
  });
});
