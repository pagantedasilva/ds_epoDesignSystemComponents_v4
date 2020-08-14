export const toggleBaseStyle = {
	alignItems: 'center',
	margin: '0', // TODO: Review integration with 0 margin 'var(--epods--space-inset-s) var(--epods--space-inset-m) 0',
};

export const toggleLabel = (props: any) => {
	return {
		alignItems: 'center',
		overflow: 'var(--epods--property-hidden)',
		whiteSpace: 'nowrap' as 'nowrap',
		textOverflow: 'var(--epods--property-ellipsis)',
		height: 'var(--epods--line-height-h2)',
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--font-size-p)',
		fontStretch: 'var(--epods--property-normal)',
		fontStyle: 'var(--epods--property-normal)',
		lineHeight: 'var(--epods--line-height-h2)',
		letterspacing: 'var(--epods--property-normal)',
		color: props.disabled
			? 'var(--epods--radiobutton-background-hover)'
			: props.positive
			? 'var(--epods--color-signal-success-text)'
			: props.error
			? 'var(--epods--color-signal-error-text)'
			: 'var(--epods--color-toggle-label)',
	};
};

export const toggleTgTrack = {
	minWidth: 'var(--epods--min-width-toggle-track)',
	minHeight: 'var(--epods--min-height-toggle-track)',
	width: 'var(--epods--toggle-width)',
	height: 'var(--epods--line-height-26)',
	borderTopLeftRadius: 'var(--epods--toggle-radius-13)',
	borderTopRightRadius: 'var(--epods--toggle-radius-13)',
	borderBottomLeftRadius: 'var(--epods--toggle-radius-13)',
	borderBottomRightRadius: 'var(--epods--toggle-radius-13)',
};

export const toggleTgTrackI = {
	minWidth: 'var(--epods--min-width-toggle-track)',
	minHeight: 'var(--epods--min-height-toggle-track)',
	width: 'var(--epods--toggle-width)',
	height: 'var(--epods--line-height-26)',
	borderTopLeftRadius: 'var(--epods--toggle-radius-13)',
	borderTopRightRadius: 'var(--epods--toggle-radius-13)',
	borderBottomLeftRadius: 'var(--epods--toggle-radius-13)',
	borderBottomRightRadius: 'var(--epods--toggle-radius-13)',
	backgroundColor: 'var(--epods--color-toggle-inactive)',
};

export const toggleTgTrackDisabled = {
	minWidth: 'var(--epods--min-width-toggle-track)',
	minHeight: 'var(--epods--min-height-toggle-track)',
	width: 'var(--epods--toggle-width)',
	height: 'var(--epods--line-height-26)',
	borderTopLeftRadius: 'var(--epods--toggle-radius-13)',
	borderTopRightRadius: 'var(--epods--toggle-radius-13)',
	borderBottomLeftRadius: 'var(--epods--toggle-radius-13)',
	borderBottomRightRadius: 'var(--epods--toggle-radius-13)',
	backgroundColor: 'var(--epods--color-toggle-disabled)',
};

export const toggle = (checked: any) => {
	return {
		minWidth: 'var(--epods--min-toggle)',
		minHeight: 'var(--epods--min-toggle)',
		width: 'var(--epods--font-size-h2)',
		height: 'var(--epods--font-size-h2)',
		borderTopLeftRadius: 'var(--epods--toggle-radius-13)',
		borderTopRightRadius: 'var(--epods--toggle-radius-13)',
		borderBottomLeftRadius: 'var(--epods--toggle-radius-13)',
		borderBottomRightRadius: 'var(--epods--toggle-radius-13)',
		backgroundColor: 'var(--epods--color-white)',
		overflow: 'var(--epods--property-visible)',
		borderWidth: 'var(--epods--border-width-input)',
		// borderWidth: "var(--epods--border-width-input)", // borderTopWidth: "var(--epods--border-width-input)", borderBottomWidth: "var(--epods--border-width-input)", borderLeftWidth: "var(--epods--border-width-input)", borderRightWidth: "var(--epods--border-width-input)",
		borderStyle: 'var(--epods--border-style-input)',
		borderColor: checked ? 'var(--epods--color-primary)' : 'var(--epods--color-toggle-inactive)',
		top: 'var(--epods--border-radius)',
		marginBottom: '0',
		padding: 0,
		//position: "var(--epods--property-position-relative)",
	};
};

export const toggleI = {
	minWidth: 'var(--epods--min-toggle)',
	minHeight: 'var(--epods--min-toggle)',
	width: 'var(--epods--font-size-h2)',
	height: 'var(--epods--font-size-h2)',
	borderTopLeftRadius: 'var(--epods--toggle-radius-13)',
	borderTopRightRadius: 'var(--epods--toggle-radius-13)',
	borderBottomLeftRadius: 'var(--epods--toggle-radius-13)',
	borderBottomRightRadius: 'var(--epods--toggle-radius-13)',
	backgroundColor: 'var(--epods--color-white)',
	overflow: 'var(--epods--property-visible)',
	// borderWidth: "var(--epods--border-width-input)", // borderTopWidth: "var(--epods--border-width-input)", borderBottomWidth: "var(--epods--border-width-input)", borderLeftWidth: "var(--epods--border-width-input)", borderRightWidth: "var(--epods--border-width-input)",
	borderStyle: 'var(--epods--border-style-input)',
	borderColor: 'var(--epods--color-toggle-inactive)',
	top: 'var(--epods--border-radius)',
	position: 'var(--epods--property-position-relative)',
	padding: 0,
};

export const toggleTgInner = {
	position: 'absolute' as 'absolute',
	right: 'var(--epods--font-size-h2)',
	backgroundColor: 'var(--epods--color-white)',
	marginBottomWidth: '0',
};

export const toggleCheck = {
	position: 'relative' as 'relative',
	right: 'var(--epods--font-size-h2)',
	fontSize: 'var(--epods--font-size-h6)',
	fontWeight: 'bold' as 'bold',
	color: 'var(--epods--color-white)',
	marginBottomWidth: '0',
};

export const toggleUnCheck = {
	position: 'relative' as 'relative',
	left: 'var(--epods--font-size-h2)',
	fontSize: 'var(--epods--font-size-h6)',
	fontWeight: 'bold' as 'bold',
	color: 'var(--epods--color-white)',
	marginBottomWidth: '0',
};
