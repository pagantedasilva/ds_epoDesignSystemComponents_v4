import { ThemeColors } from '../theme-colors';
import { ColorPalette } from '../../base/colorPalette';

export const Toggle = {
	toggleFill: ThemeColors.white,
	toggleFillChecked: ThemeColors.white,
	toggleFillDisabled: ThemeColors.white,
	toggleTrackFill: ColorPalette.grey600,
	toggleTrackFillDisabled: ColorPalette.grey300,
};

export const CustomToggle = {
	toggleTrackHover: ColorPalette.grey500,
	toggleTrackBorder: ThemeColors.white,
	toggleTrackCheckedHover: ColorPalette.blue600,
	toggleTrackError: ColorPalette.deepOrange700,
	toggleTrackErrorUncheckedHover: ColorPalette.grey500,
	toggleTrackErrorBorder: ColorPalette.deepOrange700,
	toggleTrackDisabledChecked: ColorPalette.blue100,
	toggleCircleBackground: ThemeColors.white,
};
