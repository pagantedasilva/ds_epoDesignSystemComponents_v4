import { spinnerActivePath, spinnerTrackPath, spinnerSvgSize } from './styles';
import { ISmartProps } from './types';

export const overrides = (props: ISmartProps) => {
	return {
		ActivePath: {
			style: () => {
				return {
					...spinnerActivePath(props),
				};
			},
		},
		TrackPath: {
			style: () => {
				return {
					...spinnerTrackPath(props),
				};
			},
		},
		Svg: {
			style: ({ $theme }: any) => {
				return {
					...spinnerSvgSize(props, $theme),
				};
			},
			props: {
				'data-epo': 'epo-spinner',
			},
		},
	};
};
