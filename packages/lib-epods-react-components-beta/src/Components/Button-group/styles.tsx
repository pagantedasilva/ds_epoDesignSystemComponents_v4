// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const groupStyles = (_toolbar: boolean, labeled: boolean, navigationStyles: boolean) => {
	return {
		borderRadius: _toolbar || navigationStyles ? '0' : 'var(--epods--border-radius)',
		border: 'none',
		overflow: 'hidden',
		height: labeled ? '85px' : 'auto',
	};
};
