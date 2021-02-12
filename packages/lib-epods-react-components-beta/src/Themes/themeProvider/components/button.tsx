import { ThemeColors } from '../theme-colors';
import { ColorPalette } from '../../base/colorPalette';

export const Buttons = {
	//TODO: remove css variables and apply color palette and theme media queries
	buttonPrimaryFill: ThemeColors.primary,
	buttonPrimaryText: 'var(--epods--color-white)',
	buttonPrimaryHover: 'var(--epods--color-background-btn-primary-hover)',
	buttonPrimaryActive: 'var(--epods--color-background-btn-primary-active)',
	buttonPrimarySelectedFill: 'var(--epods--color-background-btn-primary-active)',
	buttonPrimarySelectedText: 'var(--epods--color-white)',
	buttonPrimarySpinnerForeground: '#F6F6F6',
	buttonPrimarySpinnerBackground: '#757575',

	buttonSecondaryFill: 'var(--epods--color-background-btn-secondary)',
	buttonSecondaryText: ColorPalette.grey700,
	buttonSecondaryHover: 'var(--epods--color-background-btn-secondary-hover)',
	buttonSecondaryActive: 'var(--epods--color-background-btn-secondary-active)',
	buttonSecondarySelectedFill: 'var(--epods--color-background-btn-secondary-active)',
	buttonSecondarySelectedText: 'var(--epods--color-btn-secondary-active)',
	buttonSecondarySpinnerForeground: '#333333',
	buttonSecondarySpinnerBackground: '#CBCBCB',

	buttonOutlineFill: 'var(--epods--color-background-btn-outline)',
	buttonOutlineHover: 'var(--epods--color-background-btn-outline-hover)',
	buttonOutlineActive: 'var(--epods--color-btn-outline-active)',
	buttonOutlineDisabledFill: 'var(--epods--color-btn-outline-disabledd)',

	buttonTertiaryFill: 'transparent',
	buttonTertiaryText: '#1C2E45',
	buttonTertiaryHover: 'transparent',
	buttonTertiaryActive: '#EEEEEE',
	buttonTertiarySelectedFill: 'transparent',
	buttonTertiarySelectedText: ThemeColors.black,
	buttonTertiarySpinnerForeground: '#333333',
	buttonTertiarySpinnerBackground: '#CBCBCB',

	buttonMinimalFill: 'transparent',
	buttonMinimalText: '#1C2E45',
	buttonMinimalHover: 'transparent',
	buttonMinimalActive: 'transparent',
	buttonMinimalSelectedFill: 'transparent',
	buttonMinimalSelectedText: 'var(--epods--color-btn-link-active)',
	buttonMinimalSpinnerForeground: '#333333',
	buttonMinimalSpinnerBackground: '#CBCBCB',

	buttonDisabledFill: 'var(--epods--color-background-btn-primary-disabled)',
	buttonDisabledText: 'var(--epods--color-btn-primary-disabled)',
	buttonDisabledSpinnerForeground: '#AFAFAF',
	buttonDisabledSpinnerBackground: '#E2E2E2',
};

//Add here custom vars
export const customButtons = {};
