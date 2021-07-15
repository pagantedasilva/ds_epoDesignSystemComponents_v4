import { IDummyProps } from './types';

export const rootStyle = ({ borderRadius }: IDummyProps) => {
	return {
		borderRadius: borderRadius ? borderRadius : '0.4rem',
	};
};

export const rowStyle = ({ borderRadius, rowHeight }: IDummyProps) => {
	return {
		height: rowHeight ? rowHeight : '3.2rem',
		marginBottom: '1.6rem',
		borderRadius: borderRadius ? borderRadius : '0.4rem',
	};
};
