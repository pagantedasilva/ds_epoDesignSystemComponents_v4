import { ISmartProps } from './types';
import { barLabelStyle, barProgressLargeStyle, barContainerStyle, barStyle } from './styles';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';

export const overrides = (props: ISmartProps, HTMLAttrs: any) => {
	return {
		Root: {
			props: {
				className: props.className,
				'data-epo': 'epo-progressbar',
				id: props.id,
				...HTMLAttrs.ariaProps,
				...HTMLAttrs.dataProps,
				...getBaseCustomProps(props),
			},
		},
		BarContainer: {
			style: ({ $theme }: any) => {
				return {
					...barContainerStyle($theme),
				};
			},
		},
		BarProgress: {
			style: ({ $theme }: any) => {
				const barColor = props.barcolor
					? { backgroundColor: props.barcolor }
					: { backgroundColor: $theme.colors.primary };

				let barSize = props.size == 'large' ? barProgressLargeStyle(props.value, props.showLabel, $theme) : {};

				return {
					...barColor,
					...barSize,
				};
			},
		},
		Bar: {
			style: ({ $theme }: any) => {
				return {
					...barStyle(props, $theme),
				};
			},
		},
		Label: {
			style: ({ $theme }: any) => {
				return {
					...barLabelStyle($theme),
				};
			},
		},
	};
};
