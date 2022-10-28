import { StyleObject } from 'styletron-react';

export const STYLES: Record<string, StyleObject> = {
	CONTAINER: {
		display: 'flex',
		height: '100%',
		flexDirection: 'column',
		backgroundColor: 'var(--epods--color-bg)',
	},
	SCROLLABLE_CONTAINER: {
		display: 'flex',
		flexDirection: 'column',
		overflowY: 'auto',
		padding: 'var(--epods--space-inset-s)'
	},
};
