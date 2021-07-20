import { IDummyProps } from './types';

export const rootStyle = ({ borderRadius }: IDummyProps) => {
	return {
		borderRadius: borderRadius ? borderRadius : 'var(--epods--skeleton-border-radius)',
	};
};

export const rowStyle = ({ borderRadius, rowHeight }: IDummyProps) => {
	return {
		height: rowHeight ? rowHeight : 'var(--epods--skeleton-row-height)',
		marginBottom: 'var(--epods--skeleton-margin-bottom)',
		borderRadius: borderRadius ? borderRadius : 'var(--epods--skeleton-border-radius)',
	};
};
