import { IDummyProps } from './types';

type themeOptions = {
	[key: string]: string;
};

export const trackPathThemes: themeOptions = {
	success: 'var(--epods--color-bg-spinner-track-validated)',
	warning: 'var(--epods--color-bg-spinner-track-warning)',
	error: 'var(--epods--color-bg-spinner-track-error)',
	default: 'var(--epods--color-bg-spinner-track)',
};

export const activePathThemes: themeOptions = {
	success: 'var(--epods--color-bg-spinner-validated)',
	warning: 'var(--epods--color-bg-spinner-warning)',
	error: 'var(--epods--color-bg-spinner-error)',
	default: 'var(--epods--color-bg-spinner)',
};

export const presetSizes = {
	small: '24px',
	medium: '32px',
	large: '40px',
};

export const presetBorderSizes = {
	small: '2px',
	medium: '4px',
	large: '6px',
};
