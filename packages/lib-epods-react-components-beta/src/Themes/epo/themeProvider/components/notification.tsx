import { ThemeColors } from '../theme-colors';
import { ColorPalette } from '../../base/colorPalette';

export const CustomNotification = {
	notificationInfoBackground: ColorPalette.blue50,
	notificationInfoText: ThemeColors.black,
	notificationPositiveBackground: ColorPalette.lightGreen50,
	notificationPositiveText: ThemeColors.black,
	notificationWarningBackground: ColorPalette.amber50,
	notificationWarningText: ThemeColors.black,
	notificationNegativeBackground: ColorPalette.deepOrange50,
	notificationNegativeText: ThemeColors.black,
	borderColorInfo: ColorPalette.blue700,
	borderColorNegative: ColorPalette.deepOrange700,
	borderColorWarning: ColorPalette.amber700,
	borderColorPositive: ColorPalette.lightGreen700,
	notificationBodyPaddingTopBottom: 'var(--epods--notification-body-padding-topBottom)',
	notificationBodyPaddingRight: 'var(--epods--notification-body-padding-right)',
	notificationBodyPaddingLeft: 'var(--epods--notification-body-padding-left)',
};