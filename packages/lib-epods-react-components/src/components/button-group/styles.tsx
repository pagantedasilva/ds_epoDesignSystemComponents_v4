// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const groupStyles = (_toolbar: boolean) => {
	return {
		borderRadius: _toolbar ? '0' : 'var(--epods--border-radius)',
		overflow: 'var(--epods--property-hidden)',
		display: 'var(--epods--property-inline-block)',
		border: 'var(--epods--property-none)',
		marginTop: _toolbar ? '-1px' : '0',
	};
};
