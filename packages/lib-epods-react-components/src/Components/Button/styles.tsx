import { ButtonProps } from '.';
import { focusRing } from '../../Themes/base/focusRing';
import { borderColor, borderRadius, borderStyle, borderWidth, marginSize } from '../../Utilities/utils/Theming';

const getshapeComplex = (scaleA: string, scaleB: string, scaleC: string, scaleD: string) => {
	return {
		borderBottomLeftRadius: scaleA,
		borderBottomRightRadius: scaleB,
		borderTopRightRadius: scaleC,
		borderTopLeftRadius: scaleD,
	};
};

const onlyIcon = (childrenText: any, initProps: any) => {
	let enhancers = 0;
	initProps.iconBefore && enhancers++;
	initProps.iconAfter && enhancers++;
	initProps.startEnhancer && enhancers++;
	initProps.endEnhancer && enhancers++;

	return (!childrenText || childrenText === '') && enhancers == 1;
};

export const buttonBaseStyle = (_props: any) => {
	return {
		//fontSize: '1.6rem',
		...marginSize('0', '0', '0', '0'),
		//fontFamily: 'var(--epods--font-secondary-semibold)',
		verticalAlign: 'middle',
		...borderWidth('0'),
		position: 'relative',
		transitionDuration: '0 !important', //TODO: check to remove !important,
		textDecoration: 'none',
		':hover': {
			cursor: 'pointer',
		},
	};
};

export const buttonSizes = (props: ButtonProps, initProps: any, childrenText: any) => {

	return props.size === 'compact'
		? {
			fontFamily: 'var(--epods--font-secondary-semibold)',
			fontSize: 'var(--epods--button-compact-font-size)',
			fontWeight: 100,
			paddingTop: 'var(--epods--button-compact-vertical-padding)', //'var(--epods--topBottom-space-button)',
			paddingBottom: 'var(--epods--button-compact-vertical-padding)',
			paddingLeft: 'var(--epods--button-compact-horizontal-padding)', //'var(--epods--side-space-button)',
			paddingRight: 'var(--epods--button-compact-horizontal-padding)', //'var(--epods--side-space-button)',
			height: 'var(--epods--button-compact-height)', //'var(--epods--height-button-compact)', // button height
			maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-compact-width)' : 'unset',
			minWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-compact-width)' : 'unset',
		}
		: props.size === 'mini'
			? {
				fontFamily: 'var(--epods--font-secondary-semibold)',
				fontSize: 'var(--epods--button-mini-font-size)',
				fontWeight: 100,
				paddingTop: 'var(--epods--button-mini-vertical-padding)', //'var(--epods--topBottom-space-button)',
				paddingBottom: 'var(--epods--button-mini-vertical-padding)',
				paddingLeft: 'var(--epods--button-mini-horizontal-padding)', //'var(--epods--side-space-button)',
				paddingRight: 'var(--epods--button-mini-horizontal-padding)', //'var(--epods--side-space-button)',
				height: 'var(--epods--button-mini-height)', //'var(--epods--height-button)',
				maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-mini-width)' : 'unset',
				minWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-mini-width)' : 'unset',
			}
			: props.size === 'large'
				? {
					fontFamily: 'var(--epods--font-secondary-semibold)',
					fontSize: 'var(--epods--button-large-font-size)',
					fontWeight: 100,
					paddingTop: 'var(--epods--button-large-vertical-padding)', //'var(--epods--topBottom-space-button)',
					paddingBottom: 'var(--epods--button-large-vertical-padding)',
					paddingLeft: 'var(--epods--button-large-horizontal-padding)', //'var(--epods--side-space-button)',
					paddingRight: 'var(--epods--button-large-horizontal-padding)', //'var(--epods--side-space-button)',
					height: 'var(--epods--button-large-height)', //'var(--epods--height-button-large)',
					maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-large-width)' : 'unset',
					minWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-large-width)' : 'unset',
				}
				: {
					fontFamily: 'var(--epods--font-secondary-semibold)',
					fontSize: 'var(--epods--button-default-font-size)',
					fontWeight: 100,
					paddingTop: 'var(--epods--button-default-vertical-padding)', //'var(--epods--topBottom-space-button)',
					paddingBottom: 'var(--epods--button-default-vertical-padding)',
					paddingLeft: 'var(--epods--button-default-horizontal-padding)', //'var(--epods--side-space-button)',
					paddingRight: 'var(--epods--button-default-horizontal-padding)', //'var(--epods--side-space-button)',
					height: 'var(--epods--button-default-height)', //'var(--epods--height-button)',

					maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-default-width)' : 'unset',
					minWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-default-width)' : 'unset',
				};
};

export const shapes = (props: any) => {
	return props.shape === 'default'
		? { ...borderRadius('var(--epods--border-radius)') } // TODO: review 3.0
		: props.shape === 'pill'
		? { ...borderRadius('1.8rem') }
		: props.shape === 'round'
		? { ...borderRadius('var(--epods--border-radius)') }
		: props.shape === 'square'
		? { ...borderRadius('0rem') }
		: props.shape === 'last'
		? { ...getshapeComplex('0rem', 'var(--epods--border-radius)', 'var(--epods--border-radius)', '0rem') }
		: props.shape === 'first'
		? { ...getshapeComplex('var(--epods--border-radius)', '0rem', '0rem', 'var(--epods--border-radius)') }
		: { ...borderRadius('var(--epods--border-radius)') };
};

export const buttonKinds = (
	props: any,
	isSelected: boolean,
	navigationStyle: boolean | undefined,
	parentTheme?: string,
) => {
	const _theme = parentTheme || props.theme;

	return navigationStyle
		? buttonThemeNavigation(props, isSelected)
		: _theme === 'primary'
			? buttonThemePrimary(props, isSelected)
			: _theme === 'secondary'
				? buttonThemeSecondary(props, isSelected)
				: _theme === 'tertiary'
					? buttonThemeTertiary(props, isSelected)
					: _theme === 'tertiary-phantom'
						? buttonThemePhantomTertiary(props, isSelected)
						: _theme === 'toggle'
							? buttonThemeToggle(props, isSelected)
							: _theme === 'toggle-phantom'
								? buttonThemePhantomToggle(props, isSelected)
								: _theme === 'minimal'
									? buttonThemeMinimal(props, isSelected)
									: _theme === 'bluebrand'
										? buttonThemeBluebrand(props, isSelected)
										: _theme === 'outline'
											? buttonThemeOutline(props, isSelected)
											: _theme === 'tab'
												? buttonThemeTab(props, isSelected)
												: buttonThemePrimary(props, isSelected);
};

const buttonThemePrimary = (props: any, isSelected: boolean) => {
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
			backgroundColor: 'var(--epods--color-bg-primary-disabled) !important', // TODO: review v3.0 ask Joao
			//backgroundColor: 'var(--epods--color-bg-primary-disabled)',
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

const buttonThemeSecondary = (props: any, isSelected: boolean) => {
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
		
		...borderColor('var(--epods--color-bluegrey-500)'), // TODO: review 3.0 use variables
		...borderWidth('0.1rem'),
		...borderStyle('solid'),

		':hover': {
			backgroundColor: props.disabled
				? 'var(--epods--color-bg-secondary-disabled)'
				: props.isSelected || isSelected
				/* 	? 'var(--epods--color-grey-400)'
					: 'var(--epods--color-grey-200)', */
				? 'var(--epods--color-bg-secondary-active)'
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

const buttonThemeTertiary = (props: any, isSelected: boolean) => {
	return {
		/* ...borderColor('var(--epods--color-bluegrey-500)'),
		...borderWidth('0.1rem'),
		...borderStyle('solid'),
		backgroundColor:
			props.isSelected || isSelected ? 'var(--epods--color-bluegrey-100)' : 'var(--epods--color-white)',
		color: props.isSelected || isSelected ? 'var(--epods--color-bluegrey-700)' : 'var(--epods--color-bluegrey-600)', */
		...borderColor('var(--epods--color-border)'),
		...borderWidth('0.1rem'),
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
			borderLeft: '0.1rem',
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
					/* ? 'var(--epods--color-bluegrey-100)'
					: 'var(--epods--color-bluegrey-50)', */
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
					/* ? 'var(--epods--color-bluegrey-700)'
					: 'var(--epods--color-bluegrey-600)', */
					? 'var(--epods--color-text-button-tertiary-active)'
					: 'var(--epods--color-text-button-tertiary)',
		},
	};
};

const buttonThemePhantomTertiary = (props: any, isSelected: boolean) => {
	return {
		...borderColor('transparent'),
		...borderWidth('1px'),
		...borderStyle('solid'),
		/* backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-bluegrey-100)' : 'transparent',
		color: props.isSelected || isSelected ? 'var(--epods--color-bluegrey-700)' : 'var(--epods--color-bluegrey-600)', */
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
					/* ? 'var(--epods--color-bluegrey-100)'
					: 'var(--epods--color-bluegrey-50)', */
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

const buttonThemeToggle = (props: any, isSelected: boolean) => {
	return {
		/* backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-blue-50)' : 'var(--epods--color-white)',
		color: props.isSelected || isSelected ? 'var(--epods--color-blue-a-700)' : 'var(--epods--color-bluegrey-500)',
		//fontSize: 'max(var(--epods--font-size-p), 1.6rem)',
		...borderColor('var(--epods--color-bluegrey-100)'), */
		backgroundColor:
			props.isSelected || isSelected ? 'var(--epods--color-bg-toggle-active)' : 'var(--epods--color-bg-toggle)',
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-tertiary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-tertiary)',
		...borderColor('var(--epods--color-border)'),
		...borderWidth('0.1rem'),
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
					/* ? 'var(--epods--color-blue-a-700)'
					: 'var(--epods--color-bluegrey-700)', */
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-toggle-hover)',
			backgroundColor: props.disabled
				? 'var(--epods--color-bg-toggle-disabled)'
				: props.isSelected
					/* ? 'var(--epods--color-blue-50)'
					: 'var(--epods--color-bluegrey-100)', */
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

const buttonThemePhantomToggle = (props: any, isSelected: boolean) => {
	return {
		/* backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-blue-50)' : 'transparent',
		color: props.isSelected || isSelected ? 'var(--epods--color-blue-a-700)' : 'var(--epods--color-bluegrey-500)',
		//fontSize: 'max(var(--epods--font-size-p), 16px)', */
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
					/* ? 'var(--epods--color-blue-a-700)'
					: 'var(--epods--color-bluegrey-700)', */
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
					/* ? 'var(--epods--color-blue-50)'
					: 'var(--epods--color-bluegrey-100)', */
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

const buttonThemeMinimal = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: 'transparent',
		/* color: 'var(--epods--color-progress-steps)',
		':hover': {
			color: 'var(--epods--color-progress-steps)',
			backgroundColor: 'transparent', */
		color: (props.isSelected || isSelected) && 'var(--epods--color-progress-steps)',
		fill: (props.isSelected || isSelected) && 'var(--epods--color-progress-steps)',

		':hover': {
			color: 'var(--epods--color-progress-steps)',
			fill: 'var(--epods--color-progress-steps)',
			backgroundColor: 'var(--epods--color-background-btn-secondary-hover)',
		},
		':active': {
			color: 'var(--epods--color-progress-steps)',
			fill: 'var(--epods--color-progress-steps)',
			backgroundColor: 'transparent',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-btn-link-disabled)',
			fill: 'var(--epods--color-btn-link-disabled)',
			backgroundColor: 'transparent',
		},
		':focus': focusRing,
	};
};

const buttonThemeBluebrand = (props: any, isSelected: boolean) => {
	return {
		/* backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-brand-blue)' : 'white',
		color: props.isSelected || isSelected ? 'white' : 'var(--epods--color-brand-blue)', */
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-brand-dark)' : 'white',
		color: props.isSelected || isSelected ? 'white' : 'var(--epods--color-brand-dark)',
		fill: props.isSelected || isSelected ? 'white' : 'var(--epods--color-brand-dark)',
		':hover': {
			color: props.isSelected || isSelected ? 'white' : '#3a5362', // Review those colours
			fill: props.isSelected || isSelected ? 'white' : '#3a5362', // Review those colours
			backgroundColor:
				props.isSelected || isSelected
					? 'var(--epods--color-brand-grey-hover)'
					: 'var(--epods--color-background-btn-secondary-hover)',
		},
		':active': {
			color: 'white',
			fill: 'white',
			backgroundColor: '#3a5362', // Review those colours
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-btn-link-disabled)',
			fill: 'var(--epods--color-btn-link-disabled)',
		},
		':focus': focusRing,
	};
};

const buttonThemeOutline = (props: any, isSelected: boolean) => {
	return {
		...borderWidth('0.1rem'),
		...borderStyle('solid'),
		...borderColor('var(--epods--color-border)'),
		...borderRadius('0'),
		marginRight: '0rem',
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-btn-outline-active)' : 'white',
		zIndex: props.isSelected || isSelected ? 1 : 0,
		':hover': {
			backgroundColor: 'var(--epods--color-border)',
		},
		':active': {
			backgroundColor: 'var(--epods--color-btn-outline-active)',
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

const buttonThemeTab = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: 'white',
		color: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--tab-color-default)',
		fill: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--tab-color-default)',
		':hover': {
			color: 'var(--epods--tab-color-hover)',
			fill: 'var(--epods--tab-color-hover)',
		},
		':active': {
			color: 'var(--epods--tab-color-active)',
			fill: 'var(--epods--tab-color-active)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--tab-color-disabled)',
			fill: 'var(--epods--tab-color-disabled)',
		},
		':focus': focusRing,
	};
};

const buttonThemeNavigation = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-header-navigation-focus)' : 'transparent',
		color:
			props.isSelected || isSelected ? 'var(--epods--color-text-primary-action)' : 'var(--epods--color-outline)',
		fill:
			props.isSelected || isSelected ? 'var(--epods--color-text-primary-action)' : 'var(--epods--color-outline)',
		flexGrow: '0',
		flexShrink: '0',
		flexBasis: 'var(--epods-button-theme-navigation-width)',
		width: 'var(--epods-button-theme-navigation-width)',
		height: 'var(--epods-button-theme-navigation-height)',
		':hover': {
			backgroundColor: 'var(--epods--color-header-navigation-focus)',
		},
		':active': {
			backgroundColor: 'var(--epods--color-header-navigation-focus)',
			color: 'var(--epods--tab-color-active)',
			fill: 'var(--epods--tab-color-active)',
		},
		':disabled': {
			backgroundColor: 'transparent',
			cursor: 'default',
			color: 'var(--epods--tab-color-disabled)',
			fill: 'var(--epods--tab-color-disabled)',
		},
		':focus': {
			outlineColor: 'var(--epods--color-header-navigation-focus)',
			outlineStyle: 'solid',
			outlineWidth: '0.2rem',
		},
	};
};

/* export const buttonIconKinds = (props: any, isSelected: boolean, navigationStyle: boolean | undefined) =>
	navigationStyle
		? buttonIconThemeNavigation(props, isSelected)
		: props.theme === 'primary'
		? buttonIconThemePrimary(props, isSelected)
		: props.theme === 'secondary'
		? buttonIconThemeSecondary(props, isSelected)
		: props.theme === 'tertiary'
		? buttonIconThemeTertiary(props, isSelected)
		: props.theme === 'tertiary-phantom'
		? buttonIconThemePhantomTertiary(props, isSelected)
		: props.theme === 'toggle'
		? buttonIconThemeToggle(props, isSelected)
		: props.theme === 'toggle-phantom'
		? buttonIconThemePhantomToggle(props, isSelected)
		: props.theme === 'minimal'
		? buttonIconThemeMinimal(props, isSelected)
		: props.theme === 'bluebrand'
		? buttonIconThemeBluebrand(props, isSelected)
		: props.theme === 'outline'
		? buttonIconThemeOutline(props, isSelected)
		: props.theme === 'tab'
		? buttonIconThemeTab(props, isSelected)
		: buttonIconThemePrimary(props, isSelected);

const buttonIconThemePrimary = (props: any, isSelected: boolean) => {
	return {
		color: 'var(--epods--color-text-button)',
		fill: 'var(--epods--color-text-button)',
		':hover': {
			color: 'var(--epods--color-text-button)',
			fill: 'var(--epods--color-text-button)',
			// Note: we need to override the styles on the css framework
			textDecoration: 'none !important',
		},
		':active': {
			color: 'var(--epods--color-text-button)',
			fill: 'var(--epods--color-text-button)',
		},
		':disabled': {
			color: 'var(--epods--color-text-button)',
			fill: 'var(--epods--color-text-button)',
			cursor: 'default',
		},
		':visited': {
			color: 'var(--epods--color-text-button)',
		},
	};
};

const buttonIconThemeSecondary = (props: any, isSelected: boolean) => {
	return {
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-secondary-active)'
				: 'var(--epods--color-text-button-secondary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-secondary-active)'
				: 'var(--epods--color-text-button-secondary)',
		':hover': {
			// Note: we need to override the styles on the css framework
			textDecoration: 'none !important',
		},
		':active': {
			color: props.disabled
				? 'var(--epods--color-text-button-secondary-active)'
				: 'var(--epods--color-text-button-secondary-active)',
			fill: props.disabled
				? 'var(--epods--color-text-button-secondary-active)'
				: 'var(--epods--color-text-button-secondary-active)',
		},
		':disabled': {
			color: 'var(--epods--color-text-button-secondary-disabled)',
			fill: 'var(--epods--color-text-button-secondary-disabled)',
			cursor: 'default',
		},
		':visited': {
			color:
				props.isSelected || isSelected
					? 'var(--epods--color-text-button-secondary-active)'
					: 'var(--epods--color-text-button-secondary)',
		},
	};
};

const buttonIconThemeTertiary = (props: any, isSelected: boolean) => {
	return {
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-tertiary-active)'
				: 'var(--epods--color-text-button-tertiary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-tertiary-active)'
				: 'var(--epods--color-text-button-tertiary)',
		':hover': {
			color: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: 'var(--epods--color-text-button-tertiary-hover)',
			fill: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: 'var(--epods--color-text-button-tertiary-hover)',
			// Note: we need to override the styles on the css framework
			textDecoration: 'none !important',
		},
		':active': {
			color: 'var(--epods--color-text-button-tertiary-active)',
			fill: 'var(--epods--color-text-button-tertiary-active)',
		},
		':disabled': {
			color: 'var(--epods--color-text-button-tertiary-disabled)',
			fill: 'var(--epods--color-text-button-tertiary-disabled)',
			cursor: 'default',
		},
		':visited': {
			color:
				props.isSelected || isSelected
					? 'var(--epods--color-text-button-tertiary-active)'
					: 'var(--epods--color-text-button-tertiary)',
		},
	};
};

const buttonIconThemePhantomTertiary = (props: any, isSelected: boolean) => {
	return {
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-tertiary-active)'
				: 'var(--epods--color-text-button-tertiary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-tertiary-active)'
				: 'var(--epods--color-text-button-tertiary)',
		':hover': {
			color: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: 'var(--epods--color-text-button-tertiary-hover)',
			fill: props.disabled
				? 'var(--epods--color-text-button-tertiary-disabled)'
				: 'var(--epods--color-text-button-tertiary-hover)',
			// Note: we need to override the styles on the css framework
			textDecoration: 'none !important',
		},
		':active': {
			color: 'var(--epods--color-text-button-tertiary-active)',
			fill: 'var(--epods--color-text-button-tertiary-active)',
		},
		':disabled': {
			color: 'var(--epods--color-text-button-tertiary-disabled)',
			fill: 'var(--epods--color-text-button-tertiary-disabled)',
			cursor: 'default',
		},
		':visited': {
			color:
				props.isSelected || isSelected
					? 'var(--epods--color-text-button-tertiary-active)'
					: 'var(--epods--color-text-button-tertiary)',
		},
	};
};

const buttonIconThemeToggle = (props: any, isSelected: boolean) => {
	return {
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-tertiary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-tertiary)',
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
		},
		':active': {
			color: 'var(--epods--color-text-button-toggle-active)',
			fill: 'var(--epods--color-text-button-toggle-active)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-text-button-tertiary-disabled)',
			fill: 'var(--epods--color-text-button-tertiary-disabled)',
		},
	};
};

const buttonIconThemePhantomToggle = (props: any, isSelected: boolean) => {
	return {
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-tertiary)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-text-button-toggle-active)'
				: 'var(--epods--color-text-button-tertiary)',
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
		},
		':active': {
			color: 'var(--epods--color-text-button-toggle-active)',
			fill: 'var(--epods--color-text-button-toggle-active)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-text-button-tertiary-disabled)',
			fill: 'var(--epods--color-text-button-tertiary-disabled)',
		},
	};
};

const buttonIconThemeMinimal = (props: any, isSelected: boolean) => {
	return {
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-progress-steps)'
				: 'var(--epods--color-progress-steps)',
		fill:
			props.isSelected || isSelected
				? 'var(--epods--color-progress-steps)'
				: 'var(--epods--color-progress-steps)',
		':hover': {
			color: 'var(--epods--color-progress-steps)',
			fill: 'var(--epods--color-progress-steps)',
		},
		':active': {
			color: 'var(--epods--color-progress-steps)',
			fill: 'var(--epods--color-progress-steps)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-btn-link-disabled)',
			fill: 'var(--epods--color-btn-link-disabled)',
		},
	};
};

const buttonIconThemeBluebrand = (props: any, isSelected: boolean) => {
	return {
		color: props.isSelected || isSelected ? 'white' : 'var(--epods--color-brand-dark)',
		fill: props.isSelected || isSelected ? 'white' : 'var(--epods--color-brand-dark)',
		':hover': {
			color: props.isSelected || isSelected ? 'white' : '#3a5362', // Review those colours
			fill: props.isSelected || isSelected ? 'white' : '#3a5362', // Review those colours
		},
		':active': {
			color: 'white',
			fill: 'white',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-btn-link-disabled)',
			fill: 'var(--epods--color-btn-link-disabled)',
		},
		':focus': focusRing,
	};
};

const buttonIconThemeOutline = (props: any, isSelected: boolean) => {
	return {};
};

const buttonIconThemeTab = (props: any, isSelected: boolean) => {
	return {
		color: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--tab-color-default)',
		fill: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--tab-color-default)',
		':hover': {
			color: 'var(--epods--tab-color-hover)',
			fill: 'var(--epods--tab-color-hover)',
		},
		':active': {
			color: 'var(--epods--tab-color-active)',
			fill: 'var(--epods--tab-color-active)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--tab-color-disabled)',
			fill: 'var(--epods--tab-color-disabled)',
		},
		':focus': focusRing,
	};
};

const buttonIconThemeNavigation = (props: any, isSelected: boolean) => {
	return {
		color:
			props.isSelected || isSelected ? 'var(--epods--color-text-primary-action)' : 'var(--epods--color-outline)',
		fill:
			props.isSelected || isSelected ? 'var(--epods--color-text-primary-action)' : 'var(--epods--color-outline)',
		':hover': {},
		':active': {
			color: 'var(--epods--tab-color-active)',
			fill: 'var(--epods--tab-color-active)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--tab-color-disabled)',
			fill: 'var(--epods--tab-color-disabled)',
		},
	};
};
 */