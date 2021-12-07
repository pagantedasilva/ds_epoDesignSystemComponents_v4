import { createTheme } from 'baseui';
import React from 'react';
import { Icon, MIcon } from '../../Components/Icon';
import { IIconSVG } from '../../Components/Icon/types';
import { ColorPalette } from '../base/colorPalette';
import * as components from './components/index';
import { ThemeColors } from './theme-colors';

export const CloseIcon = (props: IIconSVG) => {
	return <MIcon icon="close" size="small" color={props.color} />;
};

export const ArrowRightIcon = (props: IIconSVG) => {
	return <MIcon icon="keyboard_arrow_right" size="small" color={props.color} />;
};

export const ArrowLeftIcon = (props: IIconSVG) => {
	return <MIcon icon="keyboard_arrow_left" size="small" color={props.color} />;
};

const primitives = {
	...ColorPalette,
	primaryFontFamily: 'var(--epods--font-secondary-bold)',
};

const overrides = {
	...components.IconsOverwrite,
	breakpoints: {
		small: 1024,
		medium: 1600,
		large: 2560,
	},
	mediaQuery: {
		small: '@media screen and (min-width: 1024px)',
		medium: '@media screen and (min-width: 1600px)',
		large: '@media screen and (min-width: 2560px)',
	},
	colors: {
		...ThemeColors,
		// Components
		...components.Buttons,
		...components.Input,
		...components.Calendar,
		...components.Datepicker,
		...components.Tab,
		...components.Link,
		...components.Input,
		...components.Feedback,
		...components.Checkbox,
		...components.Toggle,
		...components.Panel,
		...components.Breadcrumbs,
		...components.Treeview,

		background: 'var(--epods--color-bg)',
		backgroundAlt: 'var(--epods--color-bg-canvas)',
		backgroundInv: 'var(--epods--color-bg-contrast)',
		foreground: 'var(--epods--color-text-primary)',
		foregroundAlt: 'var(--epods--color-tag-active)',
		foregroundInv: 'var(--epods--color-text-inverted)',

		accent: ColorPalette.focus,

		// Border
		borderStateDisabled: 'var(--epods-color-tag-outline-border-disabled)',
		borderAccent: 'var(--epods--color-signal-info-border)',
		borderAccentLight: 'var(--epods--color-signal-info-border)',
		borderNegative: 'var(--epods--color-signal-error-border)',
		borderWarning: 'var(--epods--color-signal-warning-border)',
		borderPositive: 'var(--epods--color-signal-success-border)',

		border: 'var(--epods--color-border)',
		borderAlt: '#AFAFAF',
		borderFocus: ColorPalette.focus,
		borderError: '#D44333',

		// Combobox
		comboboxListItemFocus: ColorPalette.focus,
		comboboxListItemHover: ThemeColors.mono300,

		shadowFocus: ColorPalette.focus,
		shadowError: 'rgba(229, 73, 55, 0.32)',

		// Slider/Toggle
		sliderTrackFill: 'var(--epods--color-toggle-active-uncheck)',
		sliderTrackFillHover: 'var(--epods--color-toggle-active-uncheck)',
		sliderTrackFillActive: '#AFAFAF',
		sliderTrackFillSelected: ThemeColors.primary,
		sliderTrackFillSelectedHover: ThemeColors.primary,
		sliderTrackFillSelectedActive: '#757575',
		sliderTrackFillDisabled: '#EEEEEE',
		sliderHandleFill: ThemeColors.white,
		sliderHandleFillHover: ThemeColors.white,
		sliderHandleFillActive: ThemeColors.white,
		sliderHandleFillSelected: ThemeColors.white,
		sliderHandleFillSelectedHover: ThemeColors.white,
		sliderHandleFillSelectedActive: ThemeColors.white,
		sliderHandleFillDisabled: '#CBCBCB',
		sliderHandleInnerFill: '#E2E2E2',
		sliderHandleInnerFillDisabled: 'var(--epods--color-toggle-inactive)',
		sliderHandleInnerFillSelectedHover: ThemeColors.primary,
		sliderHandleInnerFillSelectedActive: '#757575',

		sliderBorder: '#CBCBCB',
		sliderBorderHover: ThemeColors.black,
		sliderBorderDisabled: '#AFAFAF',

		// Menu
		menuFill: 'var(--epods--dropdown-panels-color-bg)',
		menuFillHover: 'var(--epods--item-hover)',
		menuFontDefault: 'var(--epods--color-text-primary)',
		menuFontDisabled: '#CBCBCB',
		menuFontHighlighted: ThemeColors.black,
		menuFontSelected: ThemeColors.black,

		// Modal
		modalCloseColor: ThemeColors.mono1000,
		modalCloseColorHover: ThemeColors.mono800,
		modalCloseColorFocus: ColorPalette.focus,

		// Pagination
		paginationTriangleDown: '#545454',

		// Header navigation
		headerNavigationFill: 'transparent',

		// Spinner
		spinnerTrackFill: '#333333',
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
			fontSize: '1.2rem',
			fontWeight: 'normal',
			lineHeight: '2rem',
		},
		font150: {
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: '1.2rem',
			fontWeight: '500',
			lineHeight: '2rem',
		},
		font200: {
			fontFamily: 'var(--epods--font-secondary-semibold)', // tabs
			fontSize: 'var(--epods--font-size-p)',
			fontWeight: 'normal',
			lineHeight: '2.2rem',
		},
		font250: {
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: '1.4rem',
			fontWeight: 500,
			lineHeight: '2rem',
		},
		font300: {
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: '1.6rem',
			fontWeight: 'normal',
			lineHeight: '2.4rem',
		},
		font350: {
			// modified from button settings
			fontFamily: 'var(--epods--font-secondary-semibold)',
			fontSize: '1.4rem',
			fontWeight: 'normal',
			lineHeight: '1.8rem',
		},
		font400: {
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: '1.6rem',
			fontWeight: 'normal',
			lineHeight: '2.8rem',
		},
		font450: {
			// modified from button settings
			fontFamily: 'var(--epods--font-secondary-semibold)',
			fontSize: '1.6rem',
			fontWeight: 'normal',
			lineHeight: '2.2rem',
		},
		font550: {
			// modified from button settings
			fontFamily: 'var(--epods--font-secondary-semibold)',
			fontSize: '1.8rem',
			fontWeight: 'normal',
			lineHeight: '2.8rem',
		},
		font650: {
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: '2.4rem',
			fontWeight: 500,
			lineHeight: '3.2rem',
		},
		font750: {
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: '2.8rem',
			fontWeight: 500,
			lineHeight: '3.6rem',
		},
		font850: {
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: '3.2rem',
			fontWeight: 500,
			lineHeight: '4rem',
		},
		font950: {
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: '3.6rem',
			fontWeight: 500,
			lineHeight: '4.4rem',
		},
		font1050: {
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: '4rem',
			fontWeight: 500,
			lineHeight: '5.2rem',
		},
		font1150: {
			fontFamily: 'var(--epods--font-secondary-bold)',
			fontSize: '3.6rem',
			fontWeight: 500,
			lineHeight: '4.4rem',
		},
		font1250: {
			fontFamily: 'var(--epods--font-secondary-bold)',
			fontSize: '4.4rem',
			fontWeight: 500,
			lineHeight: '5.2rem',
		},
		font1350: {
			fontFamily: 'var(--epods--font-secondary-bold)',
			fontSize: '5.2rem',
			fontWeight: 500,
			lineHeight: '6.4rem',
		},
		font1450: {
			fontFamily: 'var(--epods--font-secondary-bold)',
			fontSize: '9.6rem',
			fontWeight: 500,
			lineHeight: '11.2rem',
		},
	},
	sizing: {
		scale0: '0.2rem',
		scale100: '0.4rem',
		scale200: '0.6rem',
		scale300: '0.8rem',
		scale400: '1rem',
		scale500: '1.2rem',
		scale550: '0.8rem', // Button
		scale600: '1.6rem', // base
		scale650: '1.8rem',
		scale700: '2rem',
		scale750: '2.2rem',
		scale800: '2.4rem',
		scale900: '3.2rem',
		scale1000: '4rem',
		scale1200: '4.8rem',
		scale1400: '5.6rem',
		scale1600: '6.4rem',
		scale2400: '9.6rem',
		scale3200: '12.8rem',
		scale4800: '19.2rem',
	},
	lighting: {
		shadow400: '0 0.1rem 0.4rem 0.4rem hsla(0, 0%, 0%, 0.16)',
		shadow500: '0 0.2rem 0.8rem 0.8rem hsla(0, 0%, 0%, 0.16)',
		shadow600: '0 0.4rem 1.6rem hsla(0, 0%, 0%, 0.16)',
		shadow700: '0 0.8rem 2.4rem hsla(0, 0%, 0%, 0.16)',
		overlay0: 'inset 0 0 0 100rem hsla(0, 0%, 0%, 0)',
		overlay100: 'inset 0 0 0 100rem hsla(0, 0%, 0%, 0.04)',
		overlay200: 'inset 0 0 0 100rem hsla(0, 0%, 0%, 0.08)',
		overlay300: 'inset 0 0 0 100rem hsla(0, 0%, 0%, 0.12)',
		overlay400: 'inset 0 0 0 100rem hsla(0, 0%, 0%, 0.16)',
		overlay500: 'inset 0 0 0 100rem hsla(0, 0%, 0%, 0.2)',
		overlay600: 'inset 0 0 0 100rem hsla(0, 0%, 0%, 0.24)',
	},
	borders: {
		borderCustom: '0.1rem solid black',

		border100: {
			borderColor: 'hsla(0, 0%, 0%, 0.04)',
			borderStyle: 'solid',
			borderTopWidth: '0.1rem',
			borderBottomWidth: '0.1rem',
			borderLeftWidth: '0.1rem',
			borderRightWidth: '0.1rem',
		},
		border200: {
			borderColor: 'hsla(0, 0%, 0%, 0.08)',
			borderStyle: 'solid',
			borderTopWidth: '0.1rem',
			borderBottomWidth: '0.1rem',
			borderLeftWidth: '0.1rem',
			borderRightWidth: '0.1rem',
		},
		border300: {
			// zero is for table component
			borderColor: 'hsla(0, 0%, 0%, 0.12)',
			borderStyle: 'solid',
			borderWidth: '0rem',
		},
		border400: {
			borderColor: 'hsla(0, 0%, 0%, 0.16)',
			borderStyle: 'solid',
			borderTopWidth: '0.1rem',
			borderBottomWidth: '0.1rem',
			borderLeftWidth: '0.1rem',
			borderRightWidth: '0.1rem',
		},
		border500: {
			borderColor: 'hsla(0, 0%, 0%, 0.2)',
			borderStyle: 'solid',
			borderTopWidth: '0.1rem',
			borderBottomWidth: '0.1rem',
			borderLeftWidth: '0.1rem',
			borderRightWidth: '0.1rem',
		},
		border600: {
			borderColor: 'hsla(0, 0%, 0%, 0.24)',
			borderStyle: 'solid',
			borderTopWidth: '0.1rem',
			borderBottomWidth: '0.1rem',
			borderLeftWidth: '0.1rem',
			borderRightWidth: '0.1rem',
		},
		radius100: '0.2rem',
		radius200: 'var(--epods--border-radius)',
		radius300: '0.8rem',
		radius400: '1.2rem',
		useRoundedCorners: true,
		buttonBorderRadius: 'var(--epods--border-radius)',
		inputBorderRadius: 'var(--epods--border-radius)',
		popoverBorderRadius: '0rem',
		surfaceBorderRadius: '0rem',
	},
	icons: {
		Delete: CloseIcon,
		ArrowRight: ArrowRightIcon,
		ArrowLeft: ArrowLeftIcon,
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
};

const baseTheme = createTheme(primitives, overrides);

//TODO: Review typing interface
export const Theme: any = {
	...baseTheme,
	//Add here custom colors and vars
	avatar: {
		...components.CustomAvatar,
	},
	textarea: {
		...components.CustomTextarea,
		...components.CustomTextareaColors,
	},
	input: {
		...components.CustomInput,
	},
	button: {
		...components.customButtons,
	},
	radio: {
		...components.CustomRadio,
	},
	tab: {
		...components.CustomTab,
	},
	dropdown: {
		...components.CustomDropdown,
	},
	link: {
		...components.CustomLink,
	},
	feedback: {
		...components.CustomFeedback,
	},
	checkbox: {
		...components.CustomCheckbox,
	},
	toggle: {
		...components.CustomToggle,
	},
	notification: {
		...components.CustomNotification,
	},
	tooltip: {
		...components.CustomTooltip,
	},
	panel: {
		...components.CustomPanel,
	},
	popover: {
		...components.CustomPopover,
	},
	dialog: {
		...components.CustomDialog,
	},
	slider: {
		...components.CustomSlider,
	},
	breadcrumbs: {
		...components.CustomBreadcrumbs,
	},
	calendar: {
		...components.CustomCalendar,
	},
	datepicker: {
		...components.CustomDatepicker,
	},
	card: {
		...components.CustomCard,
	},
	tag: {
		...components.CustomTag,
	},
	treeview: {
		...components.CustomTreeview,
	},
	list: {
		...components.List,
	},
	skeleton: {
		...components.Skeleton,
	},
	applicationNumber: {
		...components.ApplicationNumber,
	},
	spinner: {
		...components.Spinner,
	},
};
