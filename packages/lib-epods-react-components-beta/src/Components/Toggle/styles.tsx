// Toggle base styles
export const ToggleBaseStyles = {
	alignItems: 'center',
	display: 'inline-flex',
};

export const ToggleTrackBaseStyles = {
	minHeight: '22px',
	borderRadius: '13px',
	paddingLeft: '2px',
};

export const ToggleCircleStyles = ({ $theme, $error, $checked, $isFocused }: any) => {
	return {
		width: '18px',
		height: '18px',
		backgroundColor: $theme.toggle.toggleCircleBackground,
		border: $error ? '1px solid' : '',
		borderColor: $checked ? $theme.toggle.toggleTrackBorder : $theme.toggle.toggleTrackErrorBorder,
		boxShadow: $isFocused ? `0 0 0 2px ${$theme.colors.focus}` : '',
	};
};

// Toggle track default styles
export const ToggleTrack = ($theme: any) => {
	return { backgroundColor: $theme.colors.toggleTrackFill };
};

export const ToggleTrackHover = ($theme: any) => {
	return {
		backgroundColor: $theme.toggle.toggleTrackHover,
	};
};

export const ToggleTrackChecked = ($theme: any) => {
	return {
		backgroundColor: $theme.colors.primary,
	};
};

export const ToggleTrackCheckedHover = ($theme: any) => {
	return {
		backgroundColor: $theme.toggle.toggleTrackCheckedHover,
	};
};

// Toggle track error styles
export const ToggleTrackError = ($theme: any) => {
	return {
		border: '1px solid',
		borderColor: $theme.toggle.toggleTrackErrorBorder,
	};
};

export const ToggleTrackErrorHover = ($theme: any) => {
	return {
		backgroundColor: $theme.toggle.toggleTrackErrorUncheckedHover,
	};
};

export const ToggleTrackErrorChecked = ($theme: any) => {
	return {
		backgroundColor: $theme.toggle.toggleTrackError,
	};
};

// Toggle track disabled
export const ToggleTrackDisabled = ($theme: any) => {
	return {
		backgroundColor: $theme.colors.toggleTrackFillDisabled,
	};
};

export const ToggleTrackDisabledChecked = ($theme: any) => {
	return {
		backgroundColor: $theme.toggle.toggleTrackDisabledChecked,
	};
};
