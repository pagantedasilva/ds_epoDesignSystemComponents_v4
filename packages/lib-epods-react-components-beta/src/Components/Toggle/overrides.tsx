import {
	ToggleTrackBaseStyles,
	ToggleBaseStyles,
	ToggleTrackChecked,
	ToggleTrack,
	ToggleTrackHover,
	ToggleTrackCheckedHover,
	ToggleCircleStyles,
	ToggleTrackError,
	ToggleTrackErrorChecked,
	ToggleTrackErrorHover,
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
				} else if ($disabled && $checked && $isHovered) {
					toggleProps = ToggleTrackDisabledChecked($theme);
				} else if ($checked && $isHovered) {
					toggleProps = ToggleTrackCheckedHover($theme);
				} else if ($disabled && $checked) {
					toggleProps = ToggleTrackDisabledChecked($theme);
				} else if ($disabled && $isHovered) {
					toggleProps = ToggleTrackDisabled($theme);
				} else if ($checked) {
					toggleProps = ToggleTrackChecked($theme);
				} else if ($error && $isHovered) {
					toggleProps = {
						...ToggleTrackErrorHover($theme),
						...ToggleTrackError($theme),
					};
				} else if ($isHovered) {
					toggleProps = ToggleTrackHover($theme);
				} else if ($error) {
					toggleProps = ToggleTrackError($theme);
				} else if ($disabled) {
					toggleProps = ToggleTrackDisabled($theme);
				} else {
					toggleProps = ToggleTrack($theme);
				}
				return { ...toggleProps, ...ToggleTrackBaseStyles };
			},
		},
	};
};
