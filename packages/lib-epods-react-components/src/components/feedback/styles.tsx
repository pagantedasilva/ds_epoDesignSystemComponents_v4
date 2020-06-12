export const snackbarColor = (kind: 'info' | 'positive' | 'warning' | 'negative' | undefined) => {
	if (kind === 'positive') {
		return {
			color: 'var(--epods--color-icon-success)',
		};
	} else if (kind === 'warning') {
		return {
			color: 'var(--epods--color-icon-warning)',
		};
	} else if (kind === 'negative') {
		return {
			color: 'var(--epods--color-icon-error)',
		};
	} else {
		return {
			color: 'var(--epods--color-icon-info)',
		};
	}
};

export const snackbarBaseStyle = (kind: 'info' | 'positive' | 'warning' | 'negative' | undefined) => {
	return {
		width: 'var(--epods--property-fit-content)',
		height: 'var(--epods--line-height-40)',
		borderTopRightRadius: 'var(--epods--space-inset-xs)',
		borderTopLeftRadius: 'var(--epods--space-inset-xs)',
		borderBottomRightRadius: 'var(--epods--space-inset-xs)',
		borderBottomLeftRadius: 'var(--epods--space-inset-xs)',
		boxShadow:
			'0 var(--epods--border-width-input) var(--epods--space-inset-xxs) 0 var(--epods--color-border-snackbar), 0 0 0 var(--epods--border-width-input) var(--epods--color-border-snackbar-2)',
		alignItems: 'var(--epods--property-center)',
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--font-size-p)',
		fontWeight: 'normal' as 'normal',
		fontStretch: 'var(--epods--property-normal)',
		fontStyle: 'var(--epods--property-normal)',
		lineHeight: 'var(--epods--line-height-139)',
		letterSpacing: 'var(--epods--property-normal)',
		marginTop: '0px',
		marginBottom: '0px',
		marginLeft: '0px',
		marginRight: '0px',
		paddingTop: '0px',
		paddingBottom: '0px',
		paddingLeft: '0px',
		paddingRight: '0px',
		...snackbarColor(kind),
	};
};

export const snackbarTextStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--font-size-p)',
	display: 'var(--epods--property-display-inline)',
	flexDirection: 'row' as 'row',
	justifyContent: 'var(--epods--property-justify-content-space-between)',
	color: 'var(--epods--color-text-snackbar)',
	alignSelf: 'center',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '0px',
};
export const snackbarIconStyle = {
	display: 'var(--epods--property-display-inline)',
	flexDirection: 'row' as 'row',
	justifyContent: 'var(--epods--property-justify-content-space-between)',
	marginLeft: 'var(--epods--space-inset-m)',
	marginRight: 'var(--epods--space-inset-s)',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '0px',
};

export const snackbarBodyStyle = {
	display: 'flex',
	justifyItems: 'center',
	// display: "var(--epods--property-flex)",
	flexDirection: 'row' as 'row',
	justifyContent: 'var(--epods--property-justify-content-space-between)',
};

export const snackbarLinkStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--font-size-p)',
	color: 'var(--epods--color-icon-info)',
	marginLeft: 'var(--epods--space-inset-l)',
	marginRight: 'var(--epods--space-inset-m)',
	alignSelf: 'center',
	':hover': {
		lineSize: 'var(--epods--line-height-breadcrumbs)',
		cursor: 'var(--epods--property-pointer)',
		color: 'var(--epods--color-background-btn-primary-active)',
		textDecoration: 'var(--epods--property-underline)',
	},
};

export const snackbarCloseStyle = {
	color: 'var(--epods--color-drawer)',
	fill: 'var(--epods--color-progress-steps)',
	width: 'var(--epods--font-size-base-h1)',
	height: 'var(--epods--size-drawer-42)',
	marginTop: 'var(--epods--space-inset-s)',
	marginBottom: 'var(--epods--space-inset-s)',
	marginLeft: 'var(--epods--space-inset-s)',
	marginRight: 'var(--epods--space-inset-xs)',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '0px',
};
