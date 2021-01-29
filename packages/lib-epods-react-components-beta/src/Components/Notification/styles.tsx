export const notificationColor = (kind: 'info' | 'warning' | 'negative' | 'positive' | undefined, $theme: any) => {
	if (kind === 'positive') {
		return {
			backgroundColor: $theme.notification.notificationPositiveBackground,
			borderColor: $theme.notification.borderColorPositive,
			color: $theme.notificationPositiveText,
		};
	} else if (kind === 'warning') {
		return {
			backgroundColor: $theme.notification.notificationWarningBackground,
			borderColor: $theme.notification.borderColorWarning,
			color: $theme.notificationWarningText,
		};
	} else if (kind === 'negative') {
		return {
			backgroundColor: $theme.notification.notificationNegativeBackground,
			borderColor: $theme.notification.borderColorNegative,
			color: $theme.notificationNegativeText,
		};
	} else {
		return {
			backgroundColor: $theme.notification.notificationInfoBackground,
			borderColor: $theme.notification.borderColorInfo,
			color: $theme.notificationInfoText,
		};
	}
};

export const notificationBaseStyle = (kind: 'info' | 'warning' | 'negative' | 'positive' | undefined, $theme: any) => {
	return {
		width: 'var(--epods--property-fit-content)',
		maxWidth: '100%',
		fontFamily: 'var(--epods--font-secondary-semibold)',
		fontSize: 'var(--epods--feedback-text-font-size)',
		lineHeight: 'var(--epods--feedback-staticText-line-height)',
		border: '1px solid',
		borderRadius: 'var(--epods--space-inset-xs)',
		boxShadow: '0px 8px 16px 0px rgba(94, 124, 143, 0.3)',
		paddingTop: $theme.notification.notificationBodyPaddingTopBottom,
		paddingBottom: $theme.notification.notificationBodyPaddingTopBottom,
		paddingLeft: $theme.notification.notificationBodyPaddingLeft,
		paddingRight: $theme.notification.notificationBodyPaddingRight,
		...notificationColor(kind, $theme),
	};
};

export const notificationTextStyle = {
	color: 'var(--epods--color-grey-950)',
};

export const notificationActionStyle = {
	marginTop: 'var(--epods--notification-action-margin-top)',
};

export const notificationExternalLinkStyle = {
	marginRight: 'var(--epods--notification-action-margin-between)',
};

export const notificationCloseStyle = {
	color: 'var(--epods--color-grey-950)',
	fill: 'var(--epods--color-grey-950)',
	width: '24px',
	height: '24px',
	alignSelf: 'flex-start',
	marginLeft: 'var(--epods--notification-close-margin-left)',
	cursor: 'pointer',
};