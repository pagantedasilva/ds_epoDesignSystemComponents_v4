import React from 'react';
import { createTheme, lightThemePrimitives } from 'baseui';
import { EpoIcon } from '../../components/icon';
import { IIconSVG } from '../../components/icon/types';

/** REVIEW: render needed because icon tag cannot be overrided using theme **/
export const CloseIcon = (props: IIconSVG) => {
	return <EpoIcon icon="close" color={props.color}></EpoIcon>;
};

/** REVIEW: separate variables in groups, maybe for easy use separate in different files,
 * also try to define all base token colors and place here or in a different file **/
export const ColorPalette = {
	colorPrimary: 'var(--epods--color-primary)',
	colorSecondary: 'var(--epods--color-secondary)',
	colorOutline: 'var(--epods--color-outline)',

	// Primary Palette
	primary: 'var(--epods--color-primary)',
	primary50: '#F6F6F6',
	primary100: '#EEEEEE',
	primary200: '#E2E2E2',
	primary300: '#CBCBCB',
	primary400: '#AFAFAF',
	primary500: '#757575',
	primary600: '#545454',
	primary700: '#333333',

	// Accent Palette
	accent: 'var(--epods--color-signal-info)',
	accent50: '#EEF3FE',
	accent100: '#D4E2FC',
	accent200: '#A0BFF9',
	accent300: '#5B91F4',
	accent400: '#276EF1',
	accent500: '#1E54B7',
	accent600: '#174291',
	accent700: '#102C60',

	// Alert Palette
	negative: 'var(--epods--color-signal-error)',
	negative50: '#FDF0EF',
	negative100: '#FADBD7',
	negative200: '#F4AFA7',
	negative300: '#EB7567',
	negative400: '#D44333',
	negative500: '#AE372A',
	negative600: '#892C21',
	negative700: '#5C1D16',

	// Warning Palette
	warning: 'var(--epods--color-signal-warning)',
	warning50: '#FEF3EF',
	warning100: '#FBE2D6',
	warning200: '#F7BFA5',
	warning300: '#F19164',
	warning400: '#ED6E33',
	warning500: '#B45427',
	warning600: '#8E421F',
	warning700: '#5F2C14',

	// Success Palette
	positive: 'var(--epods--color-signal-success)',
	positive50: '#F0F9F4',
	positive100: '#DAF0E3',
	positive200: '#AEDDC2',
	positive300: '#73C496',
	positive400: '#3AA76D',
	positive500: '#368759',
	positive600: '#2B6B46',
	positive700: '#1C472F',

	// Monochrome Palette
	white: 'var(--epods--color-white)',
	mono100: '#FFFFFF',
	mono200: '#F6F6F6',
	mono300: '#EEEEEE',
	mono400: '#E2E2E2',
	mono500: '#CBCBCB',
	mono600: '#AFAFAF',
	mono700: '#757575',
	mono800: '#545454',
	mono900: '#333333',
	mono1000: 'var(--epods--color-black)',
	black: 'var(--epods--color-black)',

	// Rating Palette
	rating200: '#FFE3AC',
	rating400: '#FFC043',

	primaryFontFamily: 'var(--epods--color-brand-grey)',
};

/**
 * REVIEW: Some variables need to be updated when final tag states will be defined
 */
// Tag
export const Tags = {
	tagSolidRampUnit: '400',
	tagSolidHoverRampUnit: '50',
	tagSolidActiveRampUnit: '100',
	tagSolidDisabledRampUnit: '50',
	tagSolidFontRampUnit: '50',
	tagSolidFontHoverRampUnit: '500',
	tagLightRampUnit: '50',
	tagLightHoverRampUnit: '100',
	tagLightActiveRampUnit: '100',
	tagLightDisabledRampUnit: '50',
	tagLightFontRampUnit: '500',
	tagLightFontHoverRampUnit: '500',
	tagOutlinedRampUnit: '400',
	tagOutlinedHoverRampUnit: '500',
	tagOutlinedActiveRampUnit: '600',
	tagOutlinedDisabledRampUnit: '50',
	tagOutlinedFontRampUnit: '500',
	tagOutlinedFontHoverRampUnit: '50',
	tagFontDisabledRampUnit: '200',

	tagNeutralSolidBackground: 'var(--epods--color-tag-default)',
	tagNeutralSolidHover: 'var(--epods--color-tag-default-hover)',
	tagNeutralSolidActive: 'var(--epods--color-tag-default-active)',
	tagNeutralSolidDisabled: 'var(--epods--color-tag-default-disabled)',
	tagNeutralSolidFont: 'var(--epods--color-tag-font-solid)',
	tagNeutralSolidFontHover: 'var(--epods--color-tag-font-solid)',
	tagNeutralLightBackground: 'var(--epods--color-tag-light)',
	tagNeutralLightHover: 'var(--epods--color-tag-light)',
	tagNeutralLightActive: 'var(--epods--color-tag-active)',
	tagNeutralLightDisabled: 'var(--epods--color-tag-light)',
	tagNeutralLightFont: 'var(--epods--color-tag-font-default)',
	tagNeutralLightFontHover: 'var(--epods--color-tag-font-default)',
	tagNeutralOutlinedBackground: 'var(--epods--color-tag-font-default)',
	tagNeutralOutlinedHover: 'var(--epods--color-tag-default-action)',
	tagNeutralOutlinedActive: 'var(--epods--color-tag-default-active)',
	tagNeutralOutlinedDisabled: 'var(--epods--color-tag-default-disabled)',
	tagNeutralOutlinedFont: 'var(--epods--color-tag-font-default)',
	tagNeutralOutlinedFontHover: 'var(--epods--color-tag-font-default)',
	tagNeutralFontDisabled: 'var(--epods--color-tag-default-text-disabled)',

	tagPrimarySolidBackground: ColorPalette.colorPrimary,
	tagPrimarySolidHover: 'var(--epods--color-background-btn-primary-hover)',
	tagPrimarySolidActive: 'var(--epods--color-background-btn-primary-active)',
	tagPrimarySolidDisabled: 'var(--epods--color-background-btn-primary-disabled)',
	tagPrimarySolidFont: 'var(--epods--color-tag-font-solid)',
	tagPrimarySolidFontHover: 'var(--epods--color-tag-font-solid)',
	tagPrimaryLightBackground: ColorPalette.colorSecondary,
	tagPrimaryLightHover: 'var(--epods--color-tag-hover)',
	tagPrimaryLightActive: 'var(--epods--color-tag-active)',
	tagPrimaryLightDisabled: 'var(--epods--color-background-btn-secondary-disabled)',
	tagPrimaryLightFont: ColorPalette.colorPrimary,
	tagPrimaryLightFontHover: ColorPalette.colorPrimary,
	tagPrimaryOutlinedBackground: ColorPalette.colorSecondary,
	tagPrimaryOutlinedHover: ColorPalette.colorSecondary,
	tagPrimaryOutlinedActive: 'var(--epods--color-tag-active)',
	tagPrimaryOutlinedDisabled: 'var(--epods--color-tag-default-disabled)',
	tagPrimaryOutlinedFont: ColorPalette.colorPrimary,
	tagPrimaryOutlinedFontHover: 'var(--epods--color-tag-font-default)',
	tagPrimaryFontDisabled: 'var(--epods--color-tag-default-text-disabled)',

	tagAccentSolidBackground: 'var(--epods--color-signal-info)',
	tagAccentSolidHover: 'var(--epods--color-signal-info-text)',
	tagAccentSolidActive: 'var(--epods--color-signal-info-background-hover)',
	tagAccentSolidDisabled: 'var(--epods--color-signal-info-background-hover)',
	tagAccentSolidFont: 'var(--epods--color-tag-font-solid)',
	tagAccentSolidFontHover: 'var(--epods--color-tag-font-solid)',
	tagAccentLightBackground: 'var(--epods--color-signal-info-background)',
	tagAccentLightHover: 'var(--epods--color-signal-info-background-hover)',
	tagAccentLightActive: 'var(--epods--color-signal-info-background)',
	tagAccentLightDisabled: 'var(--epods--color-signal-info-background-hover)',
	tagAccentLightFont: 'var(--epods--color-signal-info-text)',
	tagAccentLightFontHover: 'var(--epods--color-signal-info-text)',
	tagAccentOutlinedBackground: 'var(--epods--color-signal-info-stroke)',
	tagAccentOutlinedHover: 'var(--epods--color-signal-info-stroke)',
	tagAccentOutlinedActive: 'var(--epods--color-signal-info-background-hover)',
	tagAccentOutlinedDisabled: 'var(--epods--color-tag-default-disabled)',
	tagAccentOutlinedFont: 'var(--epods--color-signal-info-text)',
	tagAccentOutlinedFontHover: 'var(--epods--color-signal-info-background-hover)',
	tagAccentFontDisabled: 'var(--epods--color-signal-info)',

	tagPositiveSolidBackground: 'var(--epods--color-signal-success)',
	tagPositiveSolidHover: 'var(--epods--color-signal-success-text)',
	tagPositiveSolidActive: 'var(--epods--color-signal-success-background-hover)',
	tagPositiveSolidDisabled: 'var(--epods--color-signal-success-background)',
	tagPositiveSolidFont: 'var(--epods--color-tag-font-solid)',
	tagPositiveSolidFontHover: 'var(--epods--color-tag-font-solid)',
	tagPositiveLightBackground: 'var(--epods--color-signal-success-background)',
	tagPositiveLightHover: 'var(--epods--color-signal-success-background-hover)',
	tagPositiveLightActive: 'var(--epods--color-signal-success-background)',
	tagPositiveLightDisabled: 'var(--epods--color-signal-success-background)',
	tagPositiveLightFont: 'var(--epods--color-signal-success-text)',
	tagPositiveLightFontHover: 'var(--epods--color-signal-success-text)',
	tagPositiveOutlinedBackground: 'var(--epods--color-signal-success-stroke)',
	tagPositiveOutlinedHover: 'var(--epods--color-signal-success-stroke)',
	tagPositiveOutlinedActive: 'var(--epods--color-signal-success-background-hover)',
	tagPositiveOutlinedDisabled: 'var(--epods--color-signal-success-background)',
	tagPositiveOutlinedFont: 'var(--epods--color-signal-success-text)',
	tagPositiveOutlinedFontHover: 'var(--epods--color-signal-success-background)',
	tagPositiveFontDisabled: 'var(--epods--color-signal-success)',

	tagWarningSolidBackground: 'var(--epods--color-signal-warning)',
	tagWarningSolidHover: 'var(--epods--color-signal-warning-text)',
	tagWarningSolidActive: 'var(--epods--color-signal-warning-background-hover)',
	tagWarningSolidDisabled: 'var(--epods--color-signal-warning-background)',
	tagWarningSolidFont: 'var(--epods--color-tag-font-solid)',
	tagWarningSolidFontHover: 'var(--epods--color-tag-font-solid)',
	tagWarningLightBackground: 'var(--epods--color-signal-warning-background)',
	tagWarningLightHover: 'var(--epods--color-signal-warning-background-hover)',
	tagWarningLightActive: 'var(--epods--color-signal-warning-background)',
	tagWarningLightDisabled: 'var(--epods--color-signal-warning-background)',
	tagWarningLightFont: 'var(--epods--color-signal-warning-text)',
	tagWarningLightFontHover: 'var(--epods--color-signal-warning-text)',
	tagWarningOutlinedBackground: 'var(--epods--color-signal-warning-stroke)',
	tagWarningOutlinedHover: 'var(--epods--color-signal-warning-stroke)',
	tagWarningOutlinedActive: 'var(--epods--color-signal-warning-background-hover)',
	tagWarningOutlinedDisabled: 'var(--epods--color-signal-warning-background)',
	tagWarningOutlinedFont: 'var(--epods--color-signal-warning-text)',
	tagWarningOutlinedFontHover: 'var(--epods--color-signal-warning-background)',
	tagWarningFontDisabled: 'var(--epods--color-signal-warning)',

	tagNegativeSolidBackground: 'var(--epods--color-signal-error)',
	tagNegativeSolidHover: 'var(--epods--color-signal-error-text)',
	tagNegativeSolidActive: 'var(--epods--color-signal-error-background)-hover)',
	tagNegativeSolidDisabled: 'var(--epods--color-signal-error-background)',
	tagNegativeSolidFont: 'var(--epods--color-tag-font-solid)',
	tagNegativeSolidFontHover: 'var(--epods--color-tag-font-solid)',
	tagNegativeLightBackground: 'var(--epods--color-signal-error-background)',
	tagNegativeLightHover: 'var(--epods--color-signal-error-background)-hover)',
	tagNegativeLightActive: 'var(--epods--color-signal-error-background)',
	tagNegativeLightDisabled: 'var(--epods--color-signal-error-background)',
	tagNegativeLightFont: 'var(--epods--color-signal-error-text)',
	tagNegativeLightFontHover: 'var(--epods--color-signal-error-text)',
	tagNegativeOutlinedBackground: 'var(--epods--color-signal-error-stroke)',
	tagNegativeOutlinedHover: 'var(--epods--color-signal-error-stroke)',
	tagNegativeOutlinedActive: 'var(--epods--color-signal-error-background)-hover)',
	tagNegativeOutlinedDisabled: 'var(--epods--color-signal-error-background)',
	tagNegativeOutlinedFont: 'var(--epods--color-signal-error-text)',
	tagNegativeOutlinedFontHover: 'var(--epods--color-signal-error-text)',
	tagNegativeFontDisabled: 'var(--epods--color-signal-error)',

	tableHeadBackgroundColor: ColorPalette.white,
	tableBackground: ColorPalette.white,
	tableStripedBackground: '#F6F6F6',
	tableFilter: '#AFAFAF',
	tableFilterHeading: '#757575',
	tableFilterBackground: ColorPalette.white,
	tableFilterFooterBackground: '#F6F6F6',

	toastText: '#182433',
	toastPrimaryBackground: '#757575',
	toastInfoBackground: '#ecf2f9',
	toastPositiveBackground: '#ebf3e6',
	toastWarningBackground: '#fff8e5',
	toastNegativeBackground: '#fbefed',
	spinnerTrackFill: '#333333',
	progressbarTrackFill: '#333333',
	tooltipBackground: ColorPalette.primary,
	tooltipText: ColorPalette.white,
};

export const Theme = createTheme(
	{
		...lightThemePrimitives,
		// add all the properties here you'd like to override from the light theme primitives
		primaryFontFamily: 'var(--epods--font-secondary-bold)',
	},
	{
		breakpoints: {
			small: 320,
			medium: 600,
			large: 1136,
		},

		icons: {
			Delete: CloseIcon,
		},

		colors: {
			...ColorPalette,

			background: ColorPalette.white,
			backgroundAlt: ColorPalette.white,
			backgroundInv: ColorPalette.black,
			foreground: ColorPalette.black,
			foregroundAlt: 'var(--epods--color-tag-active)',
			foregroundInv: ColorPalette.white,

			// Border
			borderStateDisabled: 'var(--epods-color-tag-outline-border-disabled)',
			borderAccent: 'var(--epods--color-signal-info-stroke)',
			borderAccentLight: 'var(--epods--color-signal-info-stroke)',
			borderNegative: 'var(--epods--color-signal-error-stroke)',
			borderWarning: 'var(--epods--color-signal-warning-stroke)',
			borderPositive: 'var(--epods--color-signal-success-stroke)',

			border: 'var(--epods--border-color)',
			borderAlt: '#AFAFAF',
			borderFocus: 'var(--epods--color-focus)',
			borderError: '#D44333',

			// Buttons
			buttonPrimaryFill: ColorPalette.primary,
			buttonPrimaryText: 'var(--epods--color-white)',
			buttonPrimaryHover: 'var(--epods--color-background-btn-primary-hover)',
			buttonPrimaryActive: 'var(--epods--color-background-btn-primary-active)',
			buttonPrimarySelectedFill: 'var(--epods--color-background-btn-primary-active)',
			buttonPrimarySelectedText: 'var(--epods--color-white)',
			buttonPrimarySpinnerForeground: '#F6F6F6',
			buttonPrimarySpinnerBackground: '#757575',

			buttonSecondaryFill: 'var(--epods--color-background-btn-secondary)',
			buttonSecondaryText: 'var(--epods--color-btn-secondary-active)',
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
			buttonTertiarySelectedText: ColorPalette.black,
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

			// Breadcrumbs
			breadcrumbsText: '#333333',
			breadcrumbsSeparatorFill: '#757575',

			// Datepicker
			datepickerBackground: ColorPalette.white,
			datepickerDayFont: ColorPalette.black,
			datepickerDayFontDisabled: '#CBCBCB',
			datepickerDayPseudoSelected: '#EEEEEE',
			datepickerDayPseudoHighlighted: '#E2E2E2',

			// Calendar
			calendarBackground: ColorPalette.white,
			calendarForeground: ColorPalette.black,
			calendarForegroundDisabled: '#CBCBCB',
			calendarHeaderBackground: ColorPalette.primary,
			calendarHeaderForeground: ColorPalette.white,
			calendarHeaderBackgroundActive: '#333333',
			calendarHeaderForegroundDisabled: '#757575',
			calendarDayBackgroundPseudoSelected: '#EEEEEE',
			calendarDayForegroundPseudoSelected: ColorPalette.black,
			calendarDayBackgroundPseudoSelectedHighlighted: '#E2E2E2',
			calendarDayForegroundPseudoSelectedHighlighted: ColorPalette.black,
			calendarDayBackgroundSelected: ColorPalette.white,
			calendarDayForegroundSelected: ColorPalette.black,
			calendarDayBackgroundSelectedHighlighted: ColorPalette.black,
			calendarDayForegroundSelectedHighlighted: ColorPalette.white,

			// Combobox
			comboboxListItemFocus: ColorPalette.mono200,
			comboboxListItemHover: ColorPalette.mono300,

			// FileUploader
			fileUploaderBackgroundColor: '#F6F6F6',
			fileUploaderBackgroundColorActive: '#F6F6F6',
			fileUploaderBorderColorActive: ColorPalette.black,
			fileUploaderBorderColorDefault: '#CBCBCB',
			fileUploaderMessageColor: '#AFAFAF',

			// Icon
			iconSizeXS: '16px',
			iconSizeS: '20px',
			iconSizeM: '24px',
			iconSizeL: '36px',
			iconSizeXL: '42px',

			// Links
			linkText: 'var(--epods--color-link)',
			linkVisited: 'var(--epods--color-btn-link-hover)',
			linkHover: 'var(--epods--color-btn-link-hover)',
			linkActive: 'var(--epods--color-link-current)',
			linkIconColor: 'var(--epods--color-link)',

			shadowFocus: 'rgba(39, 110, 241, 0.32)',
			shadowError: 'rgba(229, 73, 55, 0.32)',

			// List
			listHeaderFill: ColorPalette.white,
			listBodyFill: '#F6F6F6',
			listIconFill: '#CBCBCB',
			listBorder: '#CBCBCB',

			// ProgressSteps
			progressStepsCompletedText: ColorPalette.white,
			progressStepsCompletedFill: ColorPalette.black,
			progressStepsActiveText: ColorPalette.white,
			progressStepsActiveFill: ColorPalette.primary,
			progressStepsIconActiveFill: ColorPalette.black,

			// Toggle
			toggleFill: ColorPalette.white,
			toggleFillChecked: ColorPalette.primary,
			toggleFillDisabled: ColorPalette.mono600,
			toggleTrackFill: ColorPalette.mono400,
			toggleTrackFillDisabled: ColorPalette.mono300,

			// Tick
			tickFill: ColorPalette.white,
			tickFillHover: '#F6F6F6',
			tickFillActive: '#EEEEEE',
			tickFillSelected: ColorPalette.primary,
			tickFillSelectedHover: ColorPalette.primary,
			tickFillSelectedHoverActive: ColorPalette.primary,

			tickFillError: '#FDF0EF',
			tickFillErrorHover: '#FADBD7',
			tickFillErrorHoverActive: '#F4AFA7',
			tickFillErrorSelected: '#D44333',
			tickFillErrorSelectedHover: '#AE372A',
			tickFillErrorSelectedHoverActive: '#892C21',

			tickFillDisabled: '#EEEEEE',

			tickBorder: ColorPalette.primary,
			tickBorderError: '#D44333',

			tickMarkFill: ColorPalette.white,
			tickMarkFillError: ColorPalette.white,
			tickMarkFillDisabled: '#AFAFAF',

			// Slider/Toggle
			sliderTrackFill: 'var(--epods--color-toggle-active-uncheck)',
			sliderTrackFillHover: 'var(--epods--color-toggle-active-uncheck)',
			sliderTrackFillActive: '#AFAFAF',
			sliderTrackFillSelected: ColorPalette.primary,
			sliderTrackFillSelectedHover: ColorPalette.primary,
			sliderTrackFillSelectedActive: '#757575',
			sliderTrackFillDisabled: '#EEEEEE',
			sliderHandleFill: ColorPalette.white,
			sliderHandleFillHover: ColorPalette.white,
			sliderHandleFillActive: ColorPalette.white,
			sliderHandleFillSelected: ColorPalette.white,
			sliderHandleFillSelectedHover: ColorPalette.white,
			sliderHandleFillSelectedActive: ColorPalette.white,
			sliderHandleFillDisabled: '#CBCBCB',
			sliderHandleInnerFill: '#E2E2E2',
			sliderHandleInnerFillDisabled: 'var(--epods--color-toggle-inactive)',
			sliderHandleInnerFillSelectedHover: ColorPalette.primary,
			sliderHandleInnerFillSelectedActive: '#757575',

			sliderBorder: '#CBCBCB',
			sliderBorderHover: ColorPalette.black,
			sliderBorderDisabled: '#AFAFAF',

			// Inputs
			inputFill: '#EEEEEE',
			inputFillError: '#FDF0EF',
			inputFillDisabled: '#F6F6F6',
			inputFillActive: '#F6F6F6',
			inputFillPositive: '#F0F9F4',
			inputTextDisabled: '#AFAFAF',
			inputBorderError: '#F4AFA7',
			inputBorderPositive: '#AEDDC2',
			inputEnhancerFill: '#EEEEEE',
			inputEnhancerFillDisabled: '#EEEEEE',
			inputEnhancerTextDisabled: '#AFAFAF',

			// Menu
			menuFill: ColorPalette.white,
			menuFillHover: '#F6F6F6',
			menuFontDefault: '#545454',
			menuFontDisabled: '#CBCBCB',
			menuFontHighlighted: ColorPalette.black,
			menuFontSelected: ColorPalette.black,

			// Modal
			modalCloseColor: ColorPalette.mono1000,
			modalCloseColorHover: ColorPalette.mono800,
			modalCloseColorFocus: ColorPalette.mono800,

			// Pagination
			paginationTriangleDown: '#545454',

			// Header navigation
			headerNavigationFill: 'transparent',

			// Tab
			tabBarFill: 'white',
			tabColor: 'rgba(28, 46, 69, 0.61)',
			tabColorActive: 'var(--epods--color-primary)',
			tabColorHover: '#1C3554',
			tabColorDisabled: 'rgba(28, 53, 84, 0.26)',
			tabMarkSize: '2px',
			tabMarkLength: '141px',

			// Notification
			notificationPrimaryBackground: '#F6F6F6',
			notificationPrimaryText: '#757575',
			notificationInfoBackground: '#EEF3FE',
			notificationInfoText: '#1E54B7',
			notificationPositiveBackground: '#F0F9F4',
			notificationPositiveText: '#368759',
			notificationWarningBackground: '#FEF3EF',
			notificationWarningText: '#B45427',
			notificationNegativeBackground: '#FDF0EF',
			notificationNegativeText: '#AE372A',

			// Tag
			...Tags,

			// Table
			tableHeadBackgroundColor: ColorPalette.white,
			tableBackground: ColorPalette.white,
			tableStripedBackground: '#F6F6F6',
			tableFilter: '#AFAFAF',
			tableFilterHeading: '#757575',
			tableFilterBackground: ColorPalette.white,
			tableFilterFooterBackground: '#F6F6F6',

			// Toast
			toastText: '#182433',
			toastPrimaryBackground: '#757575',
			toastInfoBackground: '#ecf2f9',
			toastPositiveBackground: '#ebf3e6',
			toastWarningBackground: '#fff8e5',
			toastNegativeBackground: '#fbefed',

			// Spinner
			spinnerTrackFill: '#333333',

			// Progress bar
			progressbarTrackFill: '#333333',

			// Tooltip
			tooltipBackground: ColorPalette.primary,
			tooltipText: ColorPalette.white,
		},
		typography: {
			fontBaseP: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: 'var(--epods--font-size-p)',
				fontWeight: 'normal',
				lineHeight: 'var(--epods--line-height-p)',
			},
			fontBaseH1: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: 'var(--epods--font-size-h1)',
				fontWeight: 'normal',
				lineHeight: 'var(--epods--line-height-h1)',
			},
			fontBaseH2: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: 'var(--epods--font-size-h2)',
				fontWeight: 'normal',
				lineHeight: 'var(--epods--line-height-h2)',
			},
			fontBaseH3: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: 'var(--epods--font-size-h3)',
				fontWeight: 'normal',
				lineHeight: 'var(--epods--line-height-h3)',
			},
			fontBaseH4: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: 'var(--epods--font-size-h4)',
				fontWeight: 'normal',
				lineHeight: 'var(--epods--line-height-h4)',
			},
			fontBaseH5: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: 'var(--epods--font-size-h5)',
				fontWeight: 'normal',
				lineHeight: 'var(--epods--line-height-h5)',
			},
			fontBaseH6: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: 'var(--epods--font-size-h6)',
				fontWeight: 'normal',
				lineHeight: 'var(--epods--line-height-h6)',
			},
			font100: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: '12px',
				fontWeight: 'normal',
				lineHeight: '20px',
			},
			font150: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: '12px',
				fontWeight: '500',
				lineHeight: '20px',
			},
			font200: {
				fontFamily: 'var(--epods--font-secondary-semibold)', // tabs
				fontSize: '16px',
				fontWeight: 'normal',
				lineHeight: '22px',
			},
			font250: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: '14px',
				fontWeight: 500,
				lineHeight: '20px',
			},
			font300: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: '16px',
				fontWeight: 'normal',
				lineHeight: '24px',
			},
			font350: {
				// modified from button settings
				fontFamily: 'var(--epods--font-secondary-semibold)',
				fontSize: '14px',
				fontWeight: 'normal',
				lineHeight: '18px',
			},
			font400: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: '16px',
				fontWeight: 'normal',
				lineHeight: '28px',
			},
			font450: {
				// modified from button settings
				fontFamily: 'var(--epods--font-secondary-semibold)',
				fontSize: '16px',
				fontWeight: 'normal',
				lineHeight: '22px',
			},
			font550: {
				// modified from button settings
				fontFamily: 'var(--epods--font-secondary-semibold)',
				fontSize: '18px',
				fontWeight: 'normal',
				lineHeight: '28px',
			},
			font650: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: '24px',
				fontWeight: 500,
				lineHeight: '32px',
			},
			font750: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: '28px',
				fontWeight: 500,
				lineHeight: '36px',
			},
			font850: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: '32px',
				fontWeight: 500,
				lineHeight: '40px',
			},
			font950: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: '36px',
				fontWeight: 500,
				lineHeight: '44px',
			},
			font1050: {
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: '40px',
				fontWeight: 500,
				lineHeight: '52px',
			},
			font1150: {
				fontFamily: 'var(--epods--font-secondary-bold)',
				fontSize: '36px',
				fontWeight: 500,
				lineHeight: '44px',
			},
			font1250: {
				fontFamily: 'var(--epods--font-secondary-bold)',
				fontSize: '44px',
				fontWeight: 500,
				lineHeight: '52px',
			},
			font1350: {
				fontFamily: 'var(--epods--font-secondary-bold)',
				fontSize: '52px',
				fontWeight: 500,
				lineHeight: '64px',
			},
			font1450: {
				fontFamily: 'var(--epods--font-secondary-bold)',
				fontSize: '96px',
				fontWeight: 500,
				lineHeight: '112px',
			},
		},
		sizing: {
			scale0: '2px',
			scale100: '4px',
			scale200: '6px',
			scale300: '8px',
			scale400: '10px',
			scale500: '12px', // base?
			scale550: '8px', // Button
			scale600: '16px', // base
			scale650: '18px',
			scale700: '20px',
			scale750: '22px',
			scale800: '24px',
			scale900: '32px',
			scale1000: '40px',
			scale1200: '48px',
			scale1400: '56px',
			scale1600: '64px',
			scale2400: '96px',
			scale3200: '128px',
			scale4800: '192px',
		},
		lighting: {
			shadow400: '0 1px 4px hsla(0, 0%, 0%, 0.16)',
			shadow500: '0 2px 8px hsla(0, 0%, 0%, 0.16)',
			shadow600: '0 4px 16px hsla(0, 0%, 0%, 0.16)',
			shadow700: '0 8px 24px hsla(0, 0%, 0%, 0.16)',
			overlay0: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0)',
			overlay100: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.04)',
			overlay200: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.08)',
			overlay300: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.12)',
			overlay400: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.16)',
			overlay500: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.2)',
			overlay600: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.24)',
		},
		borders: {
			borderCustom: '1px solid black',

			border100: {
				borderColor: 'hsla(0, 0%, 0%, 0.04)',
				borderStyle: 'solid',
				borderTopWidth: '1px',
				borderBottomWidth: '1px',
				borderLeftWidth: '1px',
				borderRightWidth: '1px',
			},
			border200: {
				borderColor: 'hsla(0, 0%, 0%, 0.08)',
				borderStyle: 'solid',
				borderTopWidth: '1px',
				borderBottomWidth: '1px',
				borderLeftWidth: '1px',
				borderRightWidth: '1px',
			},
			border300: {
				// zero is for table component
				borderColor: 'hsla(0, 0%, 0%, 0.12)',
				borderStyle: 'solid',
				borderWidth: '0px',
			},
			border400: {
				borderColor: 'hsla(0, 0%, 0%, 0.16)',
				borderStyle: 'solid',
				borderTopWidth: '1px',
				borderBottomWidth: '1px',
				borderLeftWidth: '1px',
				borderRightWidth: '1px',
			},
			border500: {
				borderColor: 'hsla(0, 0%, 0%, 0.2)',
				borderStyle: 'solid',
				borderTopWidth: '1px',
				borderBottomWidth: '1px',
				borderLeftWidth: '1px',
				borderRightWidth: '1px',
			},
			border600: {
				borderColor: 'hsla(0, 0%, 0%, 0.24)',
				borderStyle: 'solid',
				borderTopWidth: '1px',
				borderBottomWidth: '1px',
				borderLeftWidth: '1px',
				borderRightWidth: '1px',
			},
			radius100: '2px',
			radius200: '4px',
			radius300: '8px',
			radius400: '12px',
			useRoundedCorners: true,
			buttonBorderRadius: '4px',
			inputBorderRadius: '4px',
			popoverBorderRadius: '0px',
			surfaceBorderRadius: '0px',
		},

		animation: {
			timing100: '0.25s',
			timing400: '0.4s',
			timing700: '0.6s',
			easeOutCurve: 'cubic-bezier(.2, .8, .4, 1)',
			easeInCurve: 'cubic-bezier(.8, .2, .6, 1)',
			easeInOutCurve: 'cubic-bezier(0.4, 0, 0.2, 1)',
		},
		direction: 'auto',
		zIndex: {
			modal: 2000,
		},
		name: 'epo-theme',
	},
);
