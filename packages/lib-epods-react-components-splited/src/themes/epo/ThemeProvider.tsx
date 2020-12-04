import { createTheme, lightThemePrimitives } from 'baseui';
import { ColorPalette } from './themeProvider/base/colorPalette';
import { Breadcrumbs } from './themeProvider/components/breadcrumbs';
import { Buttons } from './themeProvider/components/button';
import { Calendar } from './themeProvider/components/calendar';
import { Datepicker } from './themeProvider/components/datepicker';
import { FileUploader } from './themeProvider/components/fileUploader';
import { Icon } from './themeProvider/components/icon';
import { Input } from './themeProvider/components/input';
import { Link } from './themeProvider/components/link';
import { List } from './themeProvider/components/list';
import { Notifications } from './themeProvider/components/notification';
import { ProgressBar } from './themeProvider/components/progressBar';
import { ProgressSteps } from './themeProvider/components/progressSteps';
import { Tab } from './themeProvider/components/tab';
import { Tags } from './themeProvider/components/tag';
import { Toast } from './themeProvider/components/toast';
import { Toggle } from './themeProvider/components/toggle';
import { Tooltip } from './themeProvider/components/tooltip';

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

			// Combobox
			comboboxListItemFocus: ColorPalette.mono200,
			comboboxListItemHover: ColorPalette.mono300,

			shadowFocus: 'rgba(39, 110, 241, 0.32)',
			shadowError: 'rgba(229, 73, 55, 0.32)',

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

			// Spinner
			spinnerTrackFill: '#333333',

			// Components
			...Breadcrumbs,
			...Buttons,
			...Calendar,
			...Datepicker,
			...FileUploader,
			...Icon,
			...Input,
			...Link,
			...List,
			...Notifications,
			...ProgressBar,
			...ProgressSteps,
			...Tab,
			...Tags,
			...Toast,
			...Toggle,
			...Tooltip,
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
