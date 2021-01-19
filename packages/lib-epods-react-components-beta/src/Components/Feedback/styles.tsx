export const snackbarColor = (kind: 'info' | 'positive' | 'warning' | 'negative' | undefined, $theme: any) => {
	if (kind === 'positive') {
		return {
			color: $theme.feedback.toastPositiveBackground,
			border: '1px solid',
			borderColor: $theme.feedback.borderColorPositive,
		};
	} else if (kind === 'warning') {
		return {
			color: $theme.feedback.toastWarningBackground,
			border: '1px solid',
			borderColor: $theme.feedback.borderColorWarning,
		};
	} else if (kind === 'negative') {
		return {
			color: $theme.feedback.toastNegativeBackground,
			border: '1px solid',
			borderColor: $theme.feedback.borderColorNegative,
		};
	} else {
		return {
			color: $theme.feedback.toastInfoBackground,
			border: '1px solid',
			borderColor: $theme.feedback.borderColorInfo,
		};
	}
};

export const snackbarBaseStyle = (kind: 'info' | 'positive' | 'warning' | 'negative' | undefined, $theme: any) => {
	return {
		width: 'var(--epods--property-fit-content)',
		height: $theme.feedback.feedbackHeight,
		borderTopRightRadius: 'var(--epods--space-inset-xs)',
		borderTopLeftRadius: 'var(--epods--space-inset-xs)',
		borderBottomRightRadius: 'var(--epods--space-inset-xs)',
		borderBottomLeftRadius: 'var(--epods--space-inset-xs)',
		boxShadow: '0px 8px 16px 0px rgba(94, 124, 143, 0.3)',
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
		paddingTop: $theme.feedback.feedbackBodyPaddingTopBottom,
		paddingBottom: $theme.feedback.feedbackBodyPaddingTopBottom,
		paddingLeft: '0px',
		paddingRight: '0px',
		...snackbarColor(kind, $theme),
	};
};

export const snackbarTextStyle = {
	// fontFamily: 'var(--epods--font-secondary)',
	// fontSize: 'max(var(--epods--font-size-p), 16px)', //TODO: remove max() when css-framework is updated
	// color: 'var(--epods--color-text-snackbar)',
	// paddingTop: '0px',
	// paddingBottom: '0px',
	// paddingLeft: '0px',
	// paddingRight: '4px',
	// overflow: 'hidden',
	// textOverflow: 'ellipsis',
	// whiteSpace: 'nowrap',
};

export const snackbarTitleStyle = {
	fontFamily: 'var(--epods--font-secondary-semibold)',
	fontSize: 'max(var(--epods--font-size-p), 16px)', //TODO: remove max() when css-framework is updated
	color: 'var(--epods--color-text-snackbar)',
	alignSelf: 'center',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '4px',
	paddingRight: '4px',
};

export const snackbarIconStyle = {
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '4px',
};


export const staticBodyContentStyle = {
	display: 'flex',
	backgroundColor: 'yellow',
};

export const staticBodyStyle = {
	alignItems: 'center',
};


export const fluidBodyContentStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'max(var(--epods--font-size-p), 16px)', //TODO: remove max() when css-framework is updated
	color: 'var(--epods--color-text-snackbar)',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '4px',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	whiteSpace: 'nowrap',
	backgroundColor: 'pink',
};

export const fluidBodyStyle = {
	flex: '1 1 100%',
	minWidth: '0',
};


export const snackbarBodyStyle = {
	display: 'flex',
	marginLeft: '11px',
	alignItems: 'center',
};

export const snackbarLinkStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'max(var(--epods--font-size-p), 16px)', //TODO: remove max() when css-framework is updated
	color: 'var(--epods--color-icon-info)',
	paddingLeft: '11px',
	paddingRight: '11px',
	marginLeft: '4px',
	marginRight: '4px',
	alignSelf: 'center',
	':hover': {
		lineSize: 'var(--epods--line-height-breadcrumbs)',
		cursor: 'var(--epods--property-pointer)',
		color: 'var(--epods--color-background-btn-primary-active)',
		textDecoration: 'var(--epods--property-underline)',
	},
};

export const snackbarCloseStyle = {
	color: 'var(--epods--color-grey-950)', // new definition? neutral / brand blue (steel)
	fill: 'var(--epods--color-grey-950)', // new definition? neutral / brand blue (steel)
	width: '24px',
	height: '24px',
	fontWeight: '400',
	marginRight: '11px',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '0px',
};
