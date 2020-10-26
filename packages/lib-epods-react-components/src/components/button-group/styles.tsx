// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const groupStyles = (_toolbar: boolean, labeled: boolean, navigationStyles: boolean) => {
	return {
		borderRadius: _toolbar || navigationStyles ? '0' : 'var(--epods--border-radius)',
		display: 'var(--epods--property-inline-block)',
		border: 'var(--epods--property-none)',
		marginTop: _toolbar ? '-1px' : '0',
		overflow: 'var(--epods--property-hidden)',
		height: labeled ? '85px' : 'auto',
	};
};
