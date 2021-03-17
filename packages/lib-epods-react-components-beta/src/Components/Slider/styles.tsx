import { focusRing } from "../../Themes/base/focusRing";
import { borderRadius, borderWidth } from "../../Utilities/utils/Theming";

export const sliderBaseStyle = {
	height: 'var(--epods--font-size-h3)',
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--font-size-p)',
	fontWeight: 'normal' as 'normal',
	fontStretch: 'normal',
	fontStyle: 'normal',
	lineHeight: '1.38',
	letterSpacing: 'normal',
	color: 'var(--epods--color-toggle-label)',
};
export const sliderThumbStyle = {
	height: 'var(--epods--font-size-h3)',
	width: 'calc(var(--epods--space-inset-strech-st) * 2)',
	...borderRadius('var(--epods--radius-slider)'),
	boxShadow: '0 0 5px -1px var(--epods--color-slider-box-shadow)',
	backgroundColor: 'var(--epods--color-white)',
	zIndex: '0 !important',
	':focus': focusRing,
};
export const sliderThumbValueStyle = {
	position: 'absolute' as 'absolute',
	top: '-24px',
	backgroundColor: 'transparent',
};
export const sliderThumbStyleD = {
	height: 'var(--epods--font-size-h3)',
	width: 'var(--epods--space-inset-strech-st)',
	boxShadow: '0 0 5px -1px var(--epods--color-slider-box-shadow)',
	zIndex: '0 !important',
	backgroundColor: 'var(--epods--color-white)',
	':focus': focusRing,
};
export const sliderThumbInnerStyle = {
	width: '2px',
	height: '60%',
	...borderWidth('0'),
	color: 'var(--epods--color-slider-inner)',
};
export const sliderThumbCircle = {
	height: 'var(--epods--icon-size-large)',
	width: 'var(--epods--icon-size-large)',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	...borderRadius('var(--epods--icon-size-large)'),
	textAlign: 'center' as 'center',
	backgroundColor: 'var(--epods--color-white)',
	fontSize: 'var(--epods--font-size-p)',
	boxShadow: '0 0 5px -1px var(--epods--color-slider-box-shadow)',
	zIndex: '0 !important',
	':focus': focusRing,
};
