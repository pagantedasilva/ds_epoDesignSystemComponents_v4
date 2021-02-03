
const borderStyle = (value: string) => {
	return {
		borderTopStyle: value,
		borderBottomStyle: value,
		borderRightStyle: value,
		borderLeftStyle: value,
	}
}

const borderWidth = (value: string) => {
	return {
		borderTopWidth: value,
		borderBottomWidth: value,
		borderRightWidth: value,
		borderLeftWidth: value,
	}
}

export const snackbarColor = (kind: 'info' | 'positive' | 'warning' | 'negative' | undefined, $theme: any) => {
	if (kind === 'positive') {
		return {
			color: $theme.feedback.toastPositiveBackground,
			...borderWidth('1px'),
			...borderStyle('solid'),
			borderColor: $theme.feedback.borderColorPositive,
		};
	} else if (kind === 'warning') {
		return {
			color: $theme.feedback.toastWarningBackground,
			...borderWidth('1px'),
			...borderStyle('solid'),
			borderColor: $theme.feedback.borderColorWarning,
		};
	} else if (kind === 'negative') {
		return {
			color: $theme.feedback.toastNegativeBackground,
			...borderWidth('1px'),
			...borderStyle('solid'),
			borderColor: $theme.feedback.borderColorNegative,
		};
	} else {
		return {
			color: $theme.feedback.toastInfoBackground,
			...borderWidth('1px'),
			...borderStyle('solid'),
			borderColor: $theme.feedback.borderColorInfo,
		};
	}
};


const marginSize = (value: number) => {
	return {
		marginTop: value,
		marginBottom: value,
		marginRight: value,
		marginLeft: value,
	}
}

export const snackbarBaseStyle = (kind: 'info' | 'positive' | 'warning' | 'negative' | undefined, $theme: any) => {
	return {
		width: 'var(--epods--property-fit-content)',
		maxWidth: '100%',
		height: 'auto',
		borderTopRightRadius: 'var(--epods--space-inset-xs)',
		borderTopLeftRadius: 'var(--epods--space-inset-xs)',
		borderBottomRightRadius: 'var(--epods--space-inset-xs)',
		borderBottomLeftRadius: 'var(--epods--space-inset-xs)',
		boxShadow: '0px 8px 16px 0px rgba(94, 124, 143, 0.3)',
		alignItems: 'var(--epods--property-center)',
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--feedback-text-font-size)',
		...marginSize(0),
		paddingTop: $theme.feedback.feedbackBodyPaddingTopBottom,
		paddingBottom: $theme.feedback.feedbackBodyPaddingTopBottom,
		paddingLeft: $theme.feedback.feedbackBodyPaddingRightLeft,
		paddingRight: $theme.feedback.feedbackBodyPaddingRightLeft,
		...snackbarColor(kind, $theme),
	};
};

export const snackbarTitleStyle = {
	fontFamily: 'var(--epods--font-secondary-semibold)',
	fontSize: 'var(--epods--feedback-text-font-size)',
	color: 'var(--epods--color-text-snackbar)',
	marginRight: 'var(--epods--feedback-title-margin)',
	lineHeight: 'var(--epods--feedback-staticText-line-height)',
};

export const snackbarIconStyle = {
	flexShrink: 0,
	paddingRight: 'var(--epods--feedback-icon-padding-right)',
};

export const staticBodyContentStyle = {
	flexShrink: 0,
};

export const fluidBodyContentStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--feedback-text-font-size)',
	color: 'var(--epods--color-text-snackbar)',
	lineHeight: 'var(--epods--feedback-text-line-height)',
	overflow: 'hidden',
};

export const fluidBodyStyle = {
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	whiteSpace: 'nowrap' as const,
};

export const snackbarBodyStyle = {
	display: 'flex',
	alignItems: 'center',
};

export const snackbarLinkStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--feedback-text-font-size)',
	color: 'var(--epods--color-icon-info)',
	paddingLeft: 'var(--epods--feedback-link-padding)',
	paddingRight: 'var(--epods--feedback-link-padding)',
	flexShrink: 0,
	lineHeight: 'var(--epods--feedback-staticText-line-height)',
};

export const snackbarCloseStyle = {
	/* color: 'var(--epods--color-grey-950)',
	fill: 'var(--epods--color-grey-950)',
	width: '24px',
	height: '24px',
	marginLeft: 'var(--epods--feedback-icons-margin)', */
	cursor: 'pointer'
};

export const feedbackCloseStyle = {
	cursor: 'pointer',
};
