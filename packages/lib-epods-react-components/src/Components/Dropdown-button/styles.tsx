export const COLOR_OPTIONS = {
	primary: 'var(--epods--color-grey-0)',
	secondary: 'var(--epods--color-grey-700)',
	tertiary: 'var(--epods--color-bluegrey-500)',
	toggle: 'var(--epods--color-bluegrey-500)',
};

export const popoverStyle = () => {
	return {
		paddingTop: 0,
		paddingBottom: 0,
	}
};

export const popoverInnerStyle = () => {
	return {
		paddingTop: 0,
		paddingBottom: 0,
		paddingRight: 0,
		paddingLeft: 0,
		backgroundColor: 'var(--epods--color-bg)',
	};
};

export const popoverArrow = () => {
	return {
		display: 'none',
	};
};
