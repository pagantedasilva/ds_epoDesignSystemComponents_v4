import { StyleObject } from 'styletron-react';

export const focusRing: StyleObject = {
	// using boxShadow instead of outline makes "focus-ring" follow
	// the button's border radius.
	boxShadow: '0 0 0 0.2rem var(--epods--color-border-focus) !important',
	// keep transparent outline so it is visible on Windows High-Contrast Mode.
	// https://sarahmhigley.com/writing/whcm-quick-tips/
	outline: '0.2rem solid transparent !important',
	outlineOffset: 0,
	zIndex: 1,
};

export const focusRingOutline: StyleObject = {
	outlineWidth: '0.2rem !important',
	outlineStyle: 'solid  !important',
	outlineColor: 'var(--epods--color-border-focus)  !important',
	outlineOffset: 0,
};
