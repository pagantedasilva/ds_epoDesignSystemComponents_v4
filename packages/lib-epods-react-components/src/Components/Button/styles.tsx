import { ButtonProps } from '.';
import { focusRing, focusRingNoGap } from '../../Themes/base/focusRing';
import { borderColor, borderRadius, borderStyle, borderWidth, marginSize } from '../../Utilities/utils/Theming';
import { SHAPE, THEME } from './types';

const getShapeComplex = (scaleA: string, scaleB: string, scaleC: string, scaleD: string) => {
	return {
		borderBottomLeftRadius: scaleA,
		borderBottomRightRadius: scaleB,
		borderTopRightRadius: scaleC,
		borderTopLeftRadius: scaleD,
	};
};

const onlyIcon = (childrenText: any, initProps: ButtonProps) => {
	let enhancers = 0;
	initProps.iconBefore && enhancers++;
	initProps.iconAfter && enhancers++;
	initProps.startEnhancer && enhancers++;
	initProps.endEnhancer && enhancers++;

	return (!childrenText || childrenText === '') && enhancers == 1;
};

export const buttonBaseStyle = () => {
	return {
		...marginSize('0', '0', '0', '0'),
		fontFamily: 'var(--epods--font-base-semibold)', // todo check if needed
		width: 'auto',
		verticalAlign: 'middle',
		...borderWidth('0'),
		position: 'relative',
		transitionDuration: '0 !important', //TODO: check to remove !important,
		textDecoration: 'none',
		boxShadow: 'none',
		':hover': {
			cursor: 'pointer',
		},
	};
};

export const buttonSizes = (props: ButtonProps, initProps: ButtonProps, childrenText: any) => {
	const size = props.size || 'default';
	return {
		fontSize: `var(--epods--button-${size}-font-size)`,
		lineHeight: `var(--epods--button-${size}-line-height)`,
		fontWeight: 100,
		paddingTop: `var(--epods--button-${size}-vertical-padding)`,
		paddingBottom: `var(--epods--button-${size}-vertical-padding)`,
		paddingLeft: `var(--epods--button-${size}-horizontal-padding)`,
		paddingRight: `var(--epods--button-${size}-horizontal-padding)`,
		height: `var(--epods--button-${size}-height)`,
		maxWidth: onlyIcon(childrenText, initProps) ? `var(--epods--button-onlyicon-${size}-width)` : `unset`,
		minWidth: onlyIcon(childrenText, initProps) ? `var(--epods--button-onlyicon-${size}-width)` : `unset`,
	};
};

export const shapes = (props: ButtonProps) => {
	const _shape: keyof typeof SHAPE = props.buttonGroupShape || props.shape || 'default';
	const shapeMap = {
		default: { ...borderRadius('var(--epods--border-radius)') },
		pill: { ...borderRadius('18px') },
		round: { ...borderRadius('var(--epods--border-radius)') },
		square: { ...borderRadius('0px') },
		last: { ...getShapeComplex('0px', 'var(--epods--border-radius)', 'var(--epods--border-radius)', '0px') },
		first: { ...getShapeComplex('var(--epods--border-radius)', '0px', '0px', 'var(--epods--border-radius)') },
		'last-vertical': {
			...getShapeComplex('var(--epods--border-radius)', 'var(--epods--border-radius)', '0px', '0px'),
		},
		'first-vertical': {
			...getShapeComplex('0px', '0px', 'var(--epods--border-radius)', 'var(--epods--border-radius)'),
		},
	};
	return shapeMap[_shape] || { ...borderRadius('var(--epods--border-radius)') };
};

export const buttonKinds = (props: ButtonProps, isSelected: boolean) => {
	const theme = props.theme || 'primary';
	const themesMap = {
		primary: buttonThemePrimary,
		secondary: buttonThemeSecondary,
		tertiary: buttonThemeTertiary,
		minimal: buttonThemeMinimal,
		toggle: buttonThemeToggle,
		outline: buttonThemeOutline,
		'tertiary-phantom': buttonThemePhantomTertiary,
		'toggle-phantom': buttonThemePhantomToggle,
	};
	const selectedThemeFunction = themesMap[theme] || buttonThemePrimary;

	// return selectedThemeFunction(theme, isSelected);
	const selected: boolean = props.isSelected || isSelected;
	return buttonTheme(theme, selected, !!props.disabled);
};

const buttonTheme = (theme: keyof typeof THEME, isSelected: boolean, disabled: boolean) => {
	const isThemePrimary = theme === 'primary';
	const borderStyles = isThemePrimary
		? {}
		: {
				...borderColor('var(--epods--color-border)'),
				...borderWidth('1px'),
				...borderStyle('solid'),
		  };

	return {
		backgroundColor: isSelected ? `var(--epods--color-bg-${theme}-active)` : `var(--epods--color-bg-${theme})`,
		color: `var(--epods--color-text-button)`, //MIGRATION: Needs theme for non primary
		fill: `var(--epods--color-text-button)`, //MIGRATION: Needs theme for non primary
		':hover': {
			color: `var(--epods--color-text-button)`, //MIGRATION: Needs theme for non primary
			fill: `var(--epods--color-text-button)`, //MIGRATION: Needs theme for non primary
			backgroundColor: disabled
				? `var(--epods--color-bg-${theme}-disabled)`
				: isSelected
				  ? `var(--epods--color-bg-${theme}-active)`
				  : `var(--epods--color-bg-${theme}-hover)`,
			// Note: we need to override the styles on the css framework
			textDecoration: `none !important`,
		},
		':active': {
			backgroundColor: `var(--epods--color-bg-${theme}-active)`,
			color: `var(--epods--color-text-button)`,
			fill: `var(--epods--color-text-button)`,
		},
		':disabled, [aria-disabled="true"]': {
			// Note: we need to use !important here, otherwise when the button
			// has aria-disabled, it will be overriden by button:hover styles
			// as it has more specificity
			// :hover:not([aria-disabled="true"]) doesn`t seem to work either
			backgroundColor: `var(--epods--color-bg-${theme}-disabled)`,
			color: `var(--epods--color-text-button)`,
			fill: `var(--epods--color-text-button)`,
			cursor: `default`,
		},
		':focus': focusRing,
		':visited': {
			color: `var(--epods--color-text-button)`,
		},
		...borderStyles,
	};
};

const buttonThemePrimary = (props: ButtonProps, isSelected: boolean) => {
	return {
		backgroundColor:
			props.isSelected || isSelected ? 'var(--epods--color-bg-primary-active)' : 'var(--epods--color-bg-primary)',
		color: 'var(--epods--color-text-button)',
		fill: 'var(--epods--color-text-button)',
		':hover': {
			color: 'var(--epods--color-text-button)',
			fill: 'var(--epods--color-text-button)',
			backgroundColor: props.disabled
				? 'var(--epods--color-bg-primary-disabled)'
				: props.isSelected || isSelected
				  ? 'var(--epods--color-bg-primary-active)'
				  : 'var(--epods--color-bg-primary-hover)',
			// Note: we need to override the styles on the css framework
			textDecoration: 'none !important',
		},
		':active': {
			backgroundColor: 'var(--epods--color-bg-primary-active)',
			color: 'var(--epods--color-text-button)',
			fill: 'var(--epods--color-text-button)',
		},
		':disabled, [aria-disabled="true"]': {
			// Note: we need to use !important here, otherwise when the button
			// has aria-disabled, it will be overriden by button:hover styles
			// as it has more specificity
			// :hover:not([aria-disabled="true"]) doesn't seem to work either
			backgroundColor: 'var(--epods--color-bg-primary-disabled)',
			color: 'var(--epods--color-text-button)',
			fill: 'var(--epods--color-text-button)',
			cursor: 'default',
		},
		':focus': focusRing,
		':visited': {
			color: 'var(--epods--color-text-button)',
		},
	};
};

const buttonThemeSecondary = (props: ButtonProps, isSelected: boolean) => {
	return {
		backgroundColor:
			props.isSelected || isSelected
				? 'var(--epods--color-bg-secondary-active)'
				: 'var(--epods--color-bg-secondary)',
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-secondary-active)'
				: 'var(--epods--color-text-button-secondary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-secondary-active)'
				: 'var(--epods--color-text-button-secondary)',

		...borderColor('var(--epods--color-border)'),
		...borderWidth('1px'),
		...borderStyle('solid'),

		':hover': {
			backgroundColor: props.disabled
				? 'var(--epods--color-bg-secondary-disabled)'
				: 'var(--epods--color-bg-secondary-hover)',
			// Note: we need to override the styles on the css framework
			textDecoration: 'none !important',
		},
		':active': {
			backgroundColor: 'var(--epods--color-bg-secondary-active)',
			color: props.disabled
				? 'var(--epods--color-text-button-secondary-active)'
				: 'var(--epods--color-text-button-secondary-active)',
			fill: props.disabled
				? 'var(--epods--color-text-button-secondary-active)'
				: 'var(--epods--color-text-button-secondary-active)',
		},
		':disabled': {
			...borderColor('var(--epods--color-border-light)'),
			backgroundColor: 'var(--epods--color-bg-secondary-disabled)',
			color: 'var(--epods--color-text-button-secondary-disabled)',
			fill: 'var(--epods--color-text-button-secondary-disabled)',
			cursor: 'default',
		},
		':focus': focusRing,
		':visited': {
			color:
				props.isSelected || isSelected
					? 'var(--epods--color-text-button-secondary-active)'
					: 'var(--epods--color-text-button-secondary)',
		},
	};
};

const buttonThemeTertiary = (props: ButtonProps, isSelected: boolean) => {
	return {
		...borderColor('var(--epods--color-border)'),
		...borderWidth('1px'),
		...borderStyle('solid'),
		backgroundColor:
			props.isSelected || isSelected
				? 'var(--epods--color-bg-tertiary-active)'
				: 'var(--epods--color-bg-tertiary)',
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-tertiary-active)'
				: 'var(--epods--color-text-button-tertiary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-tertiary-active)'
				: 'var(--epods--color-text-button-tertiary)',

		'button:first-child': {
			borderLeft: '1px',
		},
		':hover': {
			color: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: 'var(--epods--color-text-button-tertiary-hover)',
			fill: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: 'var(--epods--color-text-button-tertiary-hover)',
			backgroundColor: props.disabled
				? 'var(--epods--color-bg-tertiary-disabled)'
				: props.isSelected
				  ? 'var(--epods--color-bg-tertiary-active)'
				  : 'var(--epods--color-bg-tertiary-hover)',
			// Note: we need to override the styles on the css framework
			textDecoration: 'none !important',
		},
		':active': {
			color: 'var(--epods--color-text-button-tertiary-active)',
			fill: 'var(--epods--color-text-button-tertiary-active)',
			backgroundColor: 'var(--epods--color-bg-tertiary-active)',
		},
		':disabled': {
			...borderColor('var(--epods--color-border-light)'),
			backgroundColor: 'var(--epods--color-bg-tertiary-disabled)',
			color: 'var(--epods--color-text-button-tertiary-disabled)',
			fill: 'var(--epods--color-text-button-tertiary-disabled)',
			cursor: 'default',
		},
		':focus': {
			...focusRingNoGap,
			...borderColor('transparent !important'),
		},
		':visited': {
			color:
				props.isSelected || isSelected
					? 'var(--epods--color-text-button-tertiary-active)'
					: 'var(--epods--color-text-button-tertiary)',
		},
	};
};

const buttonThemePhantomTertiary = (props: ButtonProps, isSelected: boolean) => {
	return {
		...borderColor('transparent'),
		...borderWidth('1px'),
		...borderStyle('solid'),
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-bg-tertiary-active)' : 'transparent',
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-tertiary-active)'
				: 'var(--epods--color-text-button-tertiary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-tertiary-active)'
				: 'var(--epods--color-text-button-tertiary)',

		'button:first-child': {
			borderLeft: '1px',
		},
		':hover': {
			color: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: 'var(--epods--color-text-button-tertiary-hover)',
			fill: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: 'var(--epods--color-text-button-tertiary-hover)',
			backgroundColor: props.disabled
				? 'var(--epods--color-bg-tertiary-disabled)'
				: props.isSelected
				  ? 'var(--epods--color-bg-tertiary-active)'
				  : 'var(--epods--color-bg-tertiary-hover)',
			// Note: we need to override the styles on the css framework
			textDecoration: 'none !important',
		},
		':active': {
			color: 'var(--epods--color-text-button-tertiary-active)',
			fill: 'var(--epods--color-text-button-tertiary-active)',
			backgroundColor: 'var(--epods--color-bg-tertiary-active)',
		},
		':disabled': {
			backgroundColor: 'var(--epods--color-bg-tertiary-disabled)',
			color: 'var(--epods--color-text-button-tertiary-disabled)',
			fill: 'var(--epods--color-text-button-tertiary-disabled)',
			cursor: 'default',
		},
		':focus': focusRing,
		':visited': {
			color:
				props.isSelected || isSelected
					? 'var(--epods--color-text-button-tertiary-active)'
					: 'var(--epods--color-text-button-tertiary)',
		},
	};
};

const buttonThemeToggle = (props: ButtonProps, isSelected: boolean) => {
	return {
		backgroundColor:
			props.isSelected || isSelected ? 'var(--epods--color-bg-toggle-active)' : 'var(--epods--color-bg-tertiary)',
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-tertiary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-tertiary)',
		...borderColor('var(--epods--color-border)'),
		...borderWidth('1px'),
		...borderStyle('solid'),
		':hover': {
			color: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: props.isSelected
				  ? 'var(--epods--color-text-button-toggle-active)'
				  : 'var(--epods--color-text-button-toggle-hover)',
			fill: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: props.isSelected
				  ? 'var(--epods--color-text-button-toggle-active)'
				  : 'var(--epods--color-text-button-toggle-hover)',
			backgroundColor: props.disabled
				? 'var(--epods--color-bg-toggle-disabled)'
				: props.isSelected
				  ? 'var(--epods--color-bg-toggle-active)'
				  : 'var(--epods--color-bg-toggle-hover)',
		},
		':active': {
			color: 'var(--epods--color-text-button-toggle-active)',
			fill: 'var(--epods--color-text-button-toggle-active)',
			backgroundColor: 'var(--epods--color-bg-toggle-active)',
		},
		':disabled': {
			...borderColor('var(--epods--color-border-light)'),
			cursor: 'default',
			color: 'var(--epods--color-text-button-tertiary-disabled)',
			fill: 'var(--epods--color-text-button-tertiary-disabled)',
			backgroundColor: 'var(--epods--color-bg-toggle-disabled)',
		},
		':focus': focusRing,
	};
};

const buttonThemePhantomToggle = (props: ButtonProps, isSelected: boolean) => {
	return {
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-bg-toggle-active)' : 'transparent',
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-tertiary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-tertiary)',

		...borderColor('transparent'),
		...borderWidth('1px'),
		...borderStyle('solid'),
		':hover': {
			color: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: props.isSelected
				  ? 'var(--epods--color-text-button-toggle-active)'
				  : 'var(--epods--color-text-button-toggle-hover)',
			fill: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: props.isSelected
				  ? 'var(--epods--color-text-button-toggle-active)'
				  : 'var(--epods--color-text-button-toggle-hover)',
			backgroundColor: props.disabled
				? 'var(--epods--color-bg-toggle-disabled)'
				: props.isSelected
				  ? 'var(--epods--color-bg-toggle-active)'
				  : 'var(--epods--color-bg-toggle-hover)',
		},
		':active': {
			color: 'var(--epods--color-text-button-toggle-active)',
			fill: 'var(--epods--color-text-button-toggle-active)',
			backgroundColor: 'var(--epods--color-bg-toggle-active)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-text-button-tertiary-disabled)',
			fill: 'var(--epods--color-text-button-tertiary-disabled)',
			backgroundColor: 'var(--epods--color-bg-toggle-disabled)',
		},
		':focus': focusRing,
	};
};

const buttonThemeMinimal = (props: ButtonProps, isSelected: boolean) => {
	return {
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-bg-visited)' : 'transparent',
		color: 'inherit',
		fill: 'inherit',

		':hover': {
			color: props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-ds-dark)',
			fill: props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-ds-dark)',
			backgroundColor: props.disabled
				? 'transparent'
				: props.isSelected
				  ? 'var(--epods--color-bg-visited)'
				  : 'transparent',
			textDecoration: 'none !important',
		},
		':active': {
			color: 'inherit',
			fill: 'inherit',
			backgroundColor: 'var(--epods--color-bg-visited)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-text-disabled)',
			fill: 'var(--epods--color-text-disabled)',
			backgroundColor: 'transparent',
		},
		':focus': focusRing,
	};
};

const buttonThemeOutline = (props: ButtonProps, isSelected: boolean) => {
	return {
		...borderWidth('1px'),
		...borderStyle('solid'),
		...borderColor('var(--epods--color-border)'),
		...borderRadius('0'),
		marginRight: '0px',
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-border-active)' : 'white',
		zIndex: props.isSelected || isSelected ? 1 : 0,
		':hover': {
			backgroundColor: 'var(--epods--color-border)',
		},
		':active': {
			backgroundColor: 'var(--epods--color-border-active)',
		},
		':disabled': {
			cursor: 'default',
			backgroundColor: 'white',
			':hover': {
				backgroundColor: 'white',
			},
		},
		':focus': focusRing,
	};
};

const buttonThemeTab = (props: ButtonProps, isSelected: boolean) => {
	return {
		backgroundColor: 'transparent',
		color: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--color-text-tab)',
		fill: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--color-text-tab)',
		':hover': {
			color: 'var(--epods--color-text-tab-hover)',
			fill: 'var(--epods--color-text-tab-hover)',
			backgroundColor: 'transparent',
		},
		':active': {
			color: 'var(--epods--color-text-primary-action)',
			fill: 'var(--epods--color-text-primary-action)',
			backgroundColor: 'transparent',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-text-tab-disabled)',
			fill: 'var(--epods--color-text-tab-disabled)',
			backgroundColor: 'transparent',
		},
		':focus': focusRing,
	};
};
