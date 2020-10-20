export const iconBaseStyle = {
	paddingTop: 'var(--epods--space-inset-xxs)',
	paddingBottom: 'var(--epods--space-inset-xxs)',
	paddingLeft: 'var(--epods--space-inset-xs)',
	paddingRight: 'var(--epods--space-inset-xs)',
	display: 'flex',
	alignItem: 'center',
};

export const sidebarIconStyle = {
	paddingTop: 'var(--epods--space-inset-xxs)',
	paddingBottom: 'var(--epods--space-inset-xxs)',
	paddingLeft: 'var(--epods--space-inset-xs)',
	paddingRight: 'var(--epods--space-inset-m)',
	display: 'flex',
	alignItem: 'center',
};

export const tagIconStyle = {
	lineHeight: '100%',
	verticalAlign: 'sub',
	paddingTop: '0',
	paddingBottom: '0',
	paddingLeft: '0',
	paddingRight: '0',
	//fontSize: 'var(--epods--line-height-base-h4)',
	marginTop: '-1px',
};

export const buttonIconStyle = {
	verticalAlign: 'middle',
	paddingTop: '0',
	paddingBottom: '0',
	paddingLeft: 'var(--epods--space-inset-xs)',
	paddingRight: 'var(--epods--space-inset-xs)',
	//fontSize: '18px',
};

export const buttonIconStyleBefore = {
	verticalAlign: 'middle',
	paddingTop: '0',
	paddingBottom: '0',
	paddingLeft: 'var(--epods--space-inset-xs)',
	paddingRight: 'var(--epods--space-inset-s)',
	//fontSize: '18px',
};

export const buttonIconStyleAfter = {
	verticalAlign: 'middle',
	paddingTop: '0',
	paddingBottom: '0',
	paddingLeft: 'var(--epods--space-inset-s)',
	paddingRight: 'var(--epods--space-inset-xs)',
	//fontSize: '18px',
};

export const buttonOnlyIconStyle = {
	// height: 'auto',
	// verticalAlign: 'middle',
	paddingTop: '0',
	paddingBottom: '0',
	paddingLeft: '0',
	paddingRight: '0',
	//fontSize: '18px',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
};

export const notificationIconStyle = {
	//fontSize: '50px',
	lineHeight: '50px',
};

export const dialogIconStyle = {
	verticalAlign: 'middle',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0',
	paddingRight: 'var(--epods--space-inset-m)',
	//fontSize: 'var(--epods--line-height-base-h3)',
	margin: '0',
	lineHeight: 'var(--epods--line-height-h3)',
};

export const svgStyles = (props: any) => {
	let iconStyles;
	let iconSize;
	let iconColor = 'var(--epods--color-black)';
	switch (props.for) {
		case 'tag':
			iconStyles = tagIconStyle;
			iconSize = 'var(--epods--icon-size-x-small)';
			break;

		case 'buttonBefore':
			iconStyles = buttonIconStyleBefore;
			iconSize = 'var(--epods--icon-size-small)';
			break;

		case 'buttonAfter':
			iconStyles = buttonIconStyleAfter;
			iconSize = 'var(--epods--icon-size-small)';
			break;

		case 'onlyIconButton':
			iconStyles = buttonOnlyIconStyle;
			iconSize = 'var(--epods--icon-size-small)';
			break;

		case 'checkboxInset':
			iconStyles = buttonOnlyIconStyle;
			iconSize = 'var(--epods--icon-size-small)';
			break;

		case 'notification':
			iconStyles = notificationIconStyle;
			iconSize = 'var(--epods--icon-size-x-large)';
			break;

		case 'dialog':
			iconStyles = dialogIconStyle;
			iconSize = 'var(--epods--icon-size-large)';
			iconColor = 'var(--epods--color-brand-grey)';
			break;

		case 'sidebar':
			iconStyles = sidebarIconStyle;
			iconSize = 'var(--epods--icon-size-small)';
			break;

		default:
			iconStyles = iconBaseStyle;
			iconSize = 'var(--epods--icon-size-small)';
			break;
	}

	return {
		iconStyles,
		iconSize,
		iconColor,
	};
};
