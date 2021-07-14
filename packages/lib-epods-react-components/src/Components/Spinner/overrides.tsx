import { spinnerActivePathKind, spinnerTrackPathKind } from './styles';
import { ISmartProps } from './types';

export const overrides = (props: ISmartProps) => {
	return {
		ActivePath: {
			style: () => {
				return {
					...spinnerActivePathKind(props),
				};
			},
		},
		TrackPath: {
			style: () => {
				return {
					...spinnerTrackPathKind(props),
				};
			},
		},
		Svg: {
			style: ({ $theme }: any) => {
				if (props.size) return {};

				return {
					height: $theme.spinner.size,
					width: $theme.spinner.size,
				};
			},
			props: {
				'data-epo': 'epo-spinner',
			},
		},
	};
};
