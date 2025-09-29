import { StyleObject } from 'styletron-react';

export const focusRing: StyleObject = {
  // using boxShadow instead of outline makes "focus-ring" follow
  boxShadow:
    '0 0 0 2px var(--epods--color-border-inverted, var(--epods--color-corporate-neutral-white)), 0 0 0 4px var(--epods--color-border-focus) !important',
  // set the outline 0 to override outline if it is comming from neutral
  outline: 'var(--epods--focus-ring-outline)', // 0 !important
  zIndex: 1,
};

export const focusRingInset: StyleObject = {
  boxShadow:
    'inset 0 0 0 2px var(--epods--color-border-focus), inset 0 0 0 4px var(--epods--color-border-inverted, var(--epods--color-corporate-neutral-white))',
};
