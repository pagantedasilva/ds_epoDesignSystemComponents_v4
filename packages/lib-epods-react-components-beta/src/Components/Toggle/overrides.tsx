import {
	ToggleTrackBaseStyles,
	ToggleBaseStyles,
	ToggleTrackChecked,
	ToggleTrackUnChecked,
	ToggleTrackHovered,
	ToggleTrackCheckedHovered,
	ToggleCircleStyles,
	ToggleTrackErrorUnchecked,
	ToggleTrackErrorChecked,
	toggleTrackErrorUncheckedHover,
	ToggleTrackDisabled,
	ToggleTrackDisabledChecked,
} from './styles';
import { ISharedOwnProps } from './types';

export const overrides = (props: ISharedOwnProps) => {
	return {
		Root: {
			style: ToggleBaseStyles,
			props: {
				'data-epo': 'epo-toggle',
				className: props.spacing,
			},
		},
		Toggle: {
			style: ({ $theme, $error, $checked, $isFocused }: any) =>
				ToggleCircleStyles({ $theme, $error, $checked, $isFocused }),
		},
		ToggleTrack: {
			style: ({ $theme, $checked, $isHovered, $error, $disabled }: any) => {
				let toggleProps = {};
				if ($error && $checked) {
					toggleProps = ToggleTrackErrorChecked($theme);
				} else if ($checked && $isHovered) {
					toggleProps = ToggleTrackCheckedHovered($theme);
				} else if ($checked) {
					toggleProps = ToggleTrackChecked($theme);
				} else if ($error && $isHovered) {
					toggleProps = {
						...toggleTrackErrorUncheckedHover($theme),
						...ToggleTrackErrorUnchecked($theme),
					};
				} else if ($isHovered) {
					toggleProps = ToggleTrackHovered($theme);
				} else if ($error) {
					toggleProps = ToggleTrackErrorUnchecked($theme);
				} else if ($disabled) {
					toggleProps = ToggleTrackDisabled($theme);
				} else if ($disabled && $checked) {
					toggleProps = ToggleTrackDisabledChecked($theme);
				} else {
					toggleProps = ToggleTrackUnChecked($theme);
				}
				return { ...toggleProps, ...ToggleTrackBaseStyles };
			},
		},
	};
};
