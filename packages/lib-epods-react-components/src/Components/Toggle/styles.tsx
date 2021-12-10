
import { StyleObject } from 'styletron-standard';
import {
	borderColor,
	borderRadius,
	borderStyle,
	borderWidth,
	marginSize,
	paddingSize,
} from '../../Utilities/utils/Theming';
import { focusRing } from '../../Themes/base/focusRing';
import { ISmartCustomProps } from './types';

// Toggle base styles
export const ToggleBaseStyles = {
	alignItems: 'center',
	display: 'inline-flex',
	marginBottom: 0,
};

export const ToggleTrackBaseStyles = {
	minHeight: '2.2rem',
	...borderRadius('1.3rem'),
	paddingLeft: '0.2rem',
};

export const ToggleCircleStyles = ({ $theme, $error, $checked, $isFocused }: any) => {
	return {
		width: '1.8rem',
		height: '1.8rem',
		backgroundColor: $theme.toggle.toggleCircleBackground,
		...borderWidth($error && !$checked ? '0.1rem' : '0'),
		borderStyle: 'solid',
		...borderColor($theme.toggle.toggleTrackErrorBorder),
		...marginSize('0px !important', '0px !important', '0px !important', '0px !important'),
		boxShadow: 'none',
	};
};

// Toggle track default styles
export const ToggleTrack: any = ($theme: any, $isHovered: any, $error: any, $checked: any, $disabled: any, $isFocused: boolean) => {
	// Default
	let result: any = {
		backgroundColor: $theme.colors.toggleTrackFill,
		...borderWidth('0rem'),
		...($isFocused ? focusRing : {}),
	};
	if ($isHovered) {
		result = { ...result, backgroundColor: $theme.toggle.toggleTrackHover };
	}

	// Checked
	if ($checked) {
		result = { ...result, backgroundColor: $theme.colors.primary };
		if ($isHovered) {
			result = { ...result, backgroundColor: $theme.toggle.toggleTrackCheckedHover };
		}
	}

	// Error
	if ($error) {
		result = {
			...result,
			...borderWidth('0.1rem'),
			...borderStyle('solid'),
			...borderColor($theme.toggle.toggleTrackErrorBorder),
			// override focusRing color
			'--epods--color-bg-primary': $theme.toggle.toggleTrackErrorBorder,
		};

		if ($isHovered) {
			result = {
				...result,
				backgroundColor: $theme.toggle.toggleTrackErrorHover,
			};
		}
		if ($checked) {
			result = {
				...result,
				...borderWidth('0rem'),
				...borderStyle('solid'),
				backgroundColor: $theme.toggle.toggleTrackErrorChecked,
			};

			if ($isHovered) {
				result = {
					...result,
					backgroundColor: $theme.toggle.toggleTrackErrorCheckedHover,
				};
			}
		}
	}

	// Disabled
	if ($disabled) {
		result = {
			...result,
			backgroundColor: $theme.colors.toggleTrackFillDisabled,
		};
		if ($checked) {
			result = {
				...result,
				backgroundColor: $theme.toggle.toggleTrackDisabledChecked,
			};
		}
	}

	return result;
};

export const ToggleTrackInnerLabelStyles = ({ $theme, $checked }: any, props: ISmartCustomProps): StyleObject =>
	props.innerLabels
		? {
				position: 'relative',
				width: '54px',
				'::before': {
					position: 'absolute',
					left: '10px',
					top: '50%',
					transform: 'translateY(-50%)',
					// Note: what comes after "/" is the alternative text
					content: props.innerLabels && '"' + props.innerLabels[0] + '"',
					opacity: $checked ? 1 : 0,
				},
				'::after': {
					position: 'absolute',
					right: '10px',
					top: '50%',
					transform: 'translateY(-50%)',
					// Note: what comes after "/" is the alternative text
					content: props.innerLabels && '"' + props.innerLabels[1] + '"',
					opacity: $checked ? 0 : 1,
				},
				'::before, ::after': {
					color: $theme.colors.white,
					transition: 'opacity 200ms ease-out',
				},
		  }
		: {};

export const ToggleInnerLabelStyles = ({ $theme, $checked }: any, props: ISmartCustomProps): StyleObject =>
	props.innerLabels
		? {
				transform: $checked ? 'translateX(calc(100% + 14px))' : 'translateX(0)',
		  }
		: {};

export const ToggleLabelStyles = ({ $theme }: any): StyleObject => ({
	...marginSize('0', '0', '0', '0'),
	...paddingSize('0', '0', '0', '0'),
	lineHeight: $theme.radio.labelHeight, // TODO: Need to review the CSS framework, it shod be 2.4rem when fontsize is 1.6rem
	fontFamily: 'var(--epods--font-base)',
	fontSize: $theme.radio.labelSize,
	color: 'var(--epods--color-text-primary)',
});
