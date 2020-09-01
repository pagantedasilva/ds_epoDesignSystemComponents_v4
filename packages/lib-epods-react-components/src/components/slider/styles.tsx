export const sliderBaseStyle = {
	height: 'var(--epods--font-size-h3)',
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--font-size-p)',
	fontWeight: 'normal' as 'normal',
	fontStretch: 'var(--epods--property-normal)',
	fontStyle: 'var(--epods--property-normal)',
	lineHeight: 'var(--epods--line-height-input)',
	letterSpacing: 'var(--epods--property-normal)',
	color: 'var(--epods--color-toggle-label)',
};
export const sliderThumbStyle = {
	height: 'var(--epods--font-size-h3)',
	width: 'calc(var(--epods--space-inset-strech-st) * 2)',
	borderTopRightRadius: 'var(--epods--radius-slider)',
	borderTopLeftRadius: 'var(--epods--radius-slider)',
	borderBottomLeftRadius: 'var(--epods--radius-slider)',
	borderBottomRightRadius: 'var(--epods--radius-slider)',
	boxShadow: '0 0 5px -1px var(--epods--color-slider-box-shadow)',
	backgroundColor: 'var(--epods--color-white)',
	zIndex: '0 !important',
};
export const sliderThumbValueStyle = {
	position: 'absolute' as 'absolute',
	top: '-24px',
	backgroundColor: 'var(--epods--property-transparent)',
};
export const sliderThumbStyleD = {
	height: 'var(--epods--font-size-h3)',
	width: 'var(--epods--space-inset-strech-st)',
	boxShadow: '0 0 5px -1px var(--epods--color-slider-box-shadow)',
	zIndex: '0 !important',
	backgroundColor: 'var(--epods--color-white)',
};
export const sliderThumbInnerStyle = {
	width: '2px',
	height: '60%',
	border: '0',
	color: 'var(--epods--color-slider-inner)',
};
export const sliderThumbCircle = {
	height: 'var(--epods--icon-size-large)',
	width: 'var(--epods--icon-size-large)',
	display: 'var(--epods--property-flex)',
	alignItems: 'var(--epods--property-center)',
	justifyContent: 'var(--epods--property-center)',
	borderTopLeftRadius: 'var(--epods--icon-size-large)',
	borderTopRightRadius: 'var(--epods--icon-size-large)',
	borderBottomRightRadius: 'var(--epods--icon-size-large)',
	borderBottomLeftRadius: 'var(--epods--icon-size-large)',
	textAlign: 'center' as 'center',
	backgroundColor: 'var(--epods--color-white)',
	fontSize: 'var(--epods--font-size-p)',
	boxShadow: '0 0 5px -1px var(--epods--color-slider-box-shadow)',
	zIndex: '0 !important',
};
