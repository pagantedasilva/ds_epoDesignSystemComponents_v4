import { ToggleTrackBaseStyles, ToggleBaseStyles, ToggleTrack, ToggleCircleStyles } from './styles';
import { IDummyProps } from './types';

export const overrides = (props: IDummyProps) => {
	return {
		Root: {
			style: ToggleBaseStyles,
			props: {
				'data-epo': 'epo-toggle',
				className: props.spacing,
				id: props.id,
				name: props.name,
			},
		},
		Toggle: {
			style: ({ $theme, $error, $checked, $isFocused }: any) =>
				ToggleCircleStyles({ $theme, $error, $checked, $isFocused }),
		},
		ToggleTrack: {
			props: {
				'aria-label': props.ariaLabel,
				'aria-labelledby': props.ariaLabelledBy,
			},
			style: ({ $theme, $checked, $isHovered, $error, $disabled }: any) => {
				let toggleProps = {};
				toggleProps = ToggleTrack($theme, $isHovered, $error, $checked, $disabled);
				return { ...toggleProps, ...ToggleTrackBaseStyles };
			},
		},
	};
};
