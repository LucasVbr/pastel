import {getContext, setContext} from 'svelte';

/** What a RadioGroup shares with its Radio children. Getters keep it reactive. */
export type RadioGroupContext = {
  readonly name: string;
  readonly value: string | undefined;
  select(value: string): void;
};

const key = Symbol('pastel-radio-group');

export const setRadioGroup = (context: RadioGroupContext) => setContext(key, context);

export function getRadioGroup(): RadioGroupContext {
  const context = getContext<RadioGroupContext | undefined>(key);
  if (!context) throw new Error('Pastel: put each Radio inside a RadioGroup.');
  return context;
}
