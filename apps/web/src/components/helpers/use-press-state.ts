import type { Accessor } from "solid-js";
import { createSignal } from "solid-js";

export type PressStateResult = {
  isPressed: Accessor<boolean>;
  handleClickFallback: () => void;
  handlePointerDown: (event?: PointerEvent) => void;
  handlePointerUp: (event?: PointerEvent) => void;
  handlePointerCancel: (event?: PointerEvent) => void;
  handlePointerLeave: () => void;
};

const MIN_PRESS_DURATION = 100;

/**
 * Tracks press state with minimum visible duration.
 * Ensures pressed state is visible even on fast clicks (trackpad tap-to-click).
 */
export function usePressState(isInteractive: () => boolean): PressStateResult {
  const [pressed, setPressed] = createSignal(false);
  let pressedAt = 0;
  let resetTimer: ReturnType<typeof setTimeout> | null = null;

  const clearTimer = () => {
    if (resetTimer) {
      clearTimeout(resetTimer);
      resetTimer = null;
    }
  };

  const scheduleReset = () => {
    clearTimer();
    const remaining = Math.max(0, MIN_PRESS_DURATION - (Date.now() - pressedAt));
    resetTimer = setTimeout(() => {
      setPressed(false);
      resetTimer = null;
    }, remaining);
  };

  return {
    isPressed: pressed,

    handleClickFallback: () => {
      if (!isInteractive() || pressed()) return;
      pressedAt = Date.now();
      setPressed(true);
      scheduleReset();
    },

    handlePointerDown: () => {
      if (!isInteractive()) return;
      clearTimer();
      pressedAt = Date.now();
      setPressed(true);
    },

    handlePointerUp: scheduleReset,
    handlePointerCancel: scheduleReset,
    handlePointerLeave: scheduleReset,
  };
}
