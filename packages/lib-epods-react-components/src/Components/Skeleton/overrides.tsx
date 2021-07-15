import { rootStyle, rowStyle } from './styles';
import { IDummyProps } from './types';

export const overrides = (props: IDummyProps) => {
	return {
		Root: {
			style: () => {
				return {
					...rootStyle(props),
				};
			},
		},
		Row: {
			style: () => {
				return {
					...rowStyle(props),
				};
			},
		},
	};
};
