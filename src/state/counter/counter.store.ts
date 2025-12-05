import { createStore, createEvent } from "effector";

export const increment = createEvent<number>();
export const decrement = createEvent<number>();
export const reset = createEvent();
export const setStep = createEvent<number>();

export const $count = createStore(0)
  .on(increment, (state, step) => state + step)
  .on(decrement, (state, step) => state - step)
  .reset(reset);

export const $step = createStore(1).on(setStep, (_, s) => s);

export const $lastUpdatedBy = createStore<string | null>(null)
  .on(increment, () => "increment")
  .on(decrement, () => "decrement")
  .on(reset, () => "reset");
