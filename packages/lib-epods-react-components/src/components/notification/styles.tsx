export const notificationColor = (kind: 'info' | 'warning' | 'negative' | 'positive' | undefined) => {
	if (kind === 'positive') {
		return {
			color: '#7d8289',
			backgroundColor: '#efefef',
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

export const notificationBaseStyle = (kind: 'info' | 'warning' | 'negative' | 'positive' | undefined) => {
	return {
		// color: 'var(--epods--color-progress-steps)',
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--font-size-p)',
		fontWeight: 'normal' as 'normal',
		fontStretch: 'normal',
		fontStyle: 'normal',
		lineHeight: 'var(--epods--line-height-p)',
		letterSpacing: 'normal',
		boxShadow: 'none',
		display: 'flex',
		alignItems: 'start',
		border: '1px solid #c8c8c8',
		width: '100%',
		maxWidth: '450px',
		...notificationColor(kind),
	};
};

export const notificationIconHeaderStyle = {
	flexDirection: 'row' as 'row',
	justifyContent: 'var(--epods--property-justify-content-space-between)',
	marginLeft: '0',
	marginRight: 'var(--epods--space-inset-m)',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '0px',
};

export const notificationBodyStyle = {
	display: 'var(--epods--property-flex)',
	flexDirection: 'row' as 'row',
	justifyContent: 'var(--epods--property-justify-content-space-between)',
};

export const notificationTextStyle = {
	flexDirection: 'row' as 'row',
	justifyContent: 'var(--epods--property-justify-content-space-between)',
	color: 'var(--epods--color-text-snackbar)',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '0px',
};

export const notificationCloseStyle = {
	color: 'var(--epods--color-drawer)',
	width: 'var(--epods--space-inset-l)',
	height: 'var(--epods--line-height-40)',
	marginTop: 'var(--epods--space-inset-s)',
	marginBottom: 'var(--epods--space-inset-s)',
	marginLeft: 'var(--epods--space-inset-s)',
	marginRight: 'var(--epods--space-inset-xs)',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '0px',
};
