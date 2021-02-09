// Toggle base styles
export const ToggleBaseStyles = {
	alignItems: 'center',
	display: 'inline-flex',
};

const borderRadius = (value: string) => {
	return {
		borderTopLeftRadius: value,
		borderTopRightRadius: value,
		borderBottomRightRadius: value,
		borderBottomLeftRadius: value,
	}
}

export const ToggleTrackBaseStyles = {
	minHeight: '22px',
	...borderRadius('13px'),
	paddingLeft: '2px',
};

export const ToggleCircleStyles = ({ $theme, $error, $checked, $isFocused }: any) => {
	return {
		width: '18px',
		height: '18px',
		backgroundColor: $theme.toggle.toggleCircleBackground,
		border: $error && !$checked ? `1px solid ${$theme.toggle.toggleTrackErrorBorder}` : '',
		boxShadow: $isFocused ? `0 0 0 2px ${$theme.colors.focus}` : '',
	};
};

// Toggle track default styles
export const ToggleTrack = ($theme: any, $isHovered: any, $error: any, $checked: any, $disabled: any) => {
	// Default
	let result = {
		backgroundColor: $theme.colors.toggleTrackFill,
		border: '',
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
			border: `1px solid ${$theme.toggle.toggleTrackErrorBorder}`,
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
				border: '0px solid',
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
