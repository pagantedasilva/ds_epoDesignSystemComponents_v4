export const tabStyles = (active: boolean) => {
	return {
		// TODO: Update vars from css-framework and replace these lines: 
		color: active ? 'var(--epods--color-primary)' : '#1C2E45',
		// color: active ? 'var(--epods--color-primary)' : 'var(--epods--tab-color-base)',
		fontFamily: 'var(--epods--font-secondary-semibold)',
		fontSize: 'var(--epods--font-size-p)',
		':hover': { color: 'var(--epods--color-primary)' },
	};
};
