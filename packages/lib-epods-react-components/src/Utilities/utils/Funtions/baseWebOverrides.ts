import { mergeOverrides } from 'baseui';
import { Overrides } from 'baseui/overrides';

export function mergeAllOverrides<T>(props: T, baseOverrides?: Overrides<unknown>) {
  const { overrides } = (props as unknown) as {
    overrides: Overrides<unknown> | undefined;
  };

  return mergeOverrides(baseOverrides, overrides);
}