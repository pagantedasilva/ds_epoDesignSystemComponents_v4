import { ThemeColors } from '../theme-colors';

export const Toggle = {
	// Toggle // Deprecated
	toggleFill: ThemeColors.white,
	toggleFillChecked: ThemeColors.primary,
	toggleFillDisabled: ThemeColors.mono600,
	toggleTrackFill: ThemeColors.mono400,
	toggleTrackFillDisabled: ThemeColors.mono300,

	// From BaseUI web-page of checkbox
	tickFill: 'var(--epods--color-bluegrey-50)', // TODO: Preguntar a Marta : ThemeColors.blueGrey50,
	tickFillHover: 'var(--epods--color-bluegrey-100)',
	tickFillActive: 'var(--epods--color-bluegrey-200)', // TODO: not defined yet
	tickFillSelected: ThemeColors.primary,
	tickFillSelectedHover: 'var(--epods--color-blue-600)', // TODO: not defined yet
	tickFillSelectedHoverActive: 'var(--epods--color-blue-900)', // TODO: not defined yet
	tickFillError: 'var(--epods--color-deeporange-50)',
	tickFillErrorHover: 'var(--epods--color-deeporange-100)', // TODO: not defined yet
	tickFillErrorHoverActive: 'var(--epods--color-deeporange-100)', // TODO: not defined yet
	tickFillErrorSelected: 'var(--epods--color-deeporange-a-700)', // TODO: not defined yet
	tickFillErrorSelectedHover: 'var(--epods--color-deeporange-600)', // TODO: not defined yet
	tickFillErrorSelectedHoverActive: 'var(--epods--color-deeporange-900)', // TODO: not defined yet
	tickFillDisabled: 'var(--epods--color-bluegrey-50)',
	tickBorder: 'var(--epods--color-bluegrey-50)',
	tickBorderError: 'var(--epods--color-deeporange-50)', // TODO: not defined yet
	tickMarkFill: ThemeColors.white,
	tickMarkFillError: ThemeColors.white,
	tickMarkFillDisabled: ThemeColors.white
};

export const CustomToggle = {
	tickBorderWidth: '0',
	tickFillDisabledSelected: 'var(--epods--color-bluegrey-50)', // TODO: unknown yet
	tickFillPositive: 'var(--epods--color-lightgreen-50)',
	tickFillPositiveHover: 'var(--epods--color-lightgreen-100)', // TODO: not defined yet
	tickFillPositiveHoverActive: 'var(--epods--color-lightgreen-100)', // TODO: not defined yet
	tickFillPositiveSelected: 'var(--epods--color-lightgreen-a-700)', // TODO: not defined yet
	tickFillPositiveSelectedHover: 'var(--epods--color-lightgreen-600)', // TODO: not defined yet
	tickFillPositiveSelectedHoverActive: 'var(--epods--color-lightgreen-900)', // TODO: not defined yet
	tickBorderError: 'var(--epods--color-lightgreen-50)', // TODO: not defined yet
	tickSize: 'var(--epods--checkbox-size-base)',
	labelColor: 'var(--epods--color-grey-950)',
	labelColorDisabled: 'var(--epods--color-grey-500)',
	labelColorError: 'var(--epods--color-deeporange-900)',
	labelColorPositive: 'var(--epods--color-lightgreen-900)',
};

export const CustomToggleColors = {
	tickFillDisabledSelected: 'var(--epods--color-bluegrey-50)', // TODO: unknown yet
	tickFillPositive: 'var(--epods--color-lightgreen-50)',
	tickFillPositiveHover: 'var(--epods--color-lightgreen-100)', // TODO: not defined yet
	tickFillPositiveHoverActive: 'var(--epods--color-lightgreen-100)', // TODO: not defined yet
	tickFillPositiveSelected: 'var(--epods--color-lightgreen-a-700)', // TODO: not defined yet
	tickFillPositiveSelectedHover: 'var(--epods--color-lightgreen-600)', // TODO: not defined yet
	tickFillPositiveSelectedHoverActive: 'var(--epods--color-lightgreen-900)', // TODO: not defined yet
	tickBorderError: 'var(--epods--color-lightgreen-50)', // TODO: not defined yet
	labelColor: 'var(--epods--color-grey-950)',
	labelColorDisabled: 'var(--epods--color-grey-500)',
	labelColorError: 'var(--epods--color-deeporange-900)',
	labelColorPositive: 'var(--epods--color-lightgreen-900)',
};


export const CustomToggleSizes = {
	tickBorderWidth: '0',
	tickSize: 'var(--epods--checkbox-size-base)',
};

