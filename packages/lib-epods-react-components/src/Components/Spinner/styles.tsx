import { IDummyProps } from './types';

type themeOptions = {
	[key: string]: string;
};

const trackPathThemes: themeOptions = {
	success: 'var(--epods--color-signal-success-bg)',
	warning: 'var(--epods--color-signal-warning-bg)',
	error: 'var(--epods--color-signal-error-bg)',
	default: 'var(--epods--color-signal-info-bg)',
};

const activePathThemes: themeOptions = {
	success: 'var(--epods--color-signal-success-border)',
	warning: 'var(--epods--color-signal-warning-border)',
	error: 'var(--epods--color-signal-error-border)',
	default: 'var(--epods--color-signal-info-border)',
};

const presetSizes = {
	small: 'var(--epods--spinner-small-size)',
	medium: 'var(--epods--spinner-medium-size)',
	large: 'var(--epods--spinner-large-size)',
};

export const spinnerActivePath = ({ theme = 'default' }: IDummyProps) => {
	return {
		fill: activePathThemes[theme],
	};
};

export const spinnerTrackPath = ({ theme = 'default' }: IDummyProps) => {
	return {
		opacity: 1,
		fill: trackPathThemes[theme],
	};
};

export const spinnerSvgSize = ({ presetSize }: IDummyProps, $theme: any) => {
	return (
		presetSize && {
			height: presetSizes[presetSize],
			width: presetSizes[presetSize],
		}
	);
};
