import { IDummyProps } from './types';

type themeOptions = {
	[key: string]: string;
};

const activePathThemes: themeOptions = {
	default: 'var(--epods--color-blue-a-700)',
	error: 'var(--epods--color-deeporange-900)',
	positive: 'var(--epods--color-green-900)',
	warning: 'var(--epods--color-amber-900)',
};

const trackPathThemes: themeOptions = {
	default: 'var(--epods--color-grey-200)',
	error: 'var(--epods--color-deeporange-100)',
	positive: 'var(--epods--color-green-100)',
	warning: 'var(--epods--color-amber-100)',
};

const presetSizes = {
	small: 'var(--epods--spinner-small-size)',
	medium: 'var(--epods--spinner-medium-size)',
	large: 'var(--epods--spinner-large-size)',
};

export const spinnerActivePath = ({ theme }: IDummyProps) => {
	if (theme) {
		return {
			fill: activePathThemes[theme],
		};
	}
};

export const spinnerTrackPath = ({ theme }: IDummyProps) => {
	if (theme) {
		return {
			opacity: 1,
			fill: trackPathThemes[theme],
		};
	}
};

export const spinnerSvgSize = ({ presetSize }: IDummyProps, $theme: any) => {
	return (
		presetSize && {
			height: presetSizes[presetSize],
			width: presetSizes[presetSize],
		}
	);
};
