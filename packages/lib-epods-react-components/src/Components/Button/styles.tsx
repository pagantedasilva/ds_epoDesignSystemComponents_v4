import { styled } from 'baseui';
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
	return (
		((!childrenText || childrenText == '') && !initProps?.text && !initProps?.iconBefore && initProps?.iconAfter) ||
		((!childrenText || childrenText == '') && !initProps?.text && !initProps?.iconAfter && initProps?.iconBefore)
	);
};

export const buttonBaseStyle = (_props: any) => {
	return {
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		...marginSize('0', '0', '0', '0'),
		fontFamily: 'var(--epods--font-secondary-semibold)',
		verticalAlign: 'middle',
		...borderWidth('0'),
		position: 'relative',
		transitionDuration: '0 !important',
		':hover': {
			cursor: 'pointer',
		},
	};
};

export const buttonSizes = (props: any, initProps: any, childrenText: any) =>
	props.size === 'action'
		? {
				paddingTop: 'var(--epods--topBottom-space-button)',
				paddingBottom: 'var(--epods--topBottom-space-button)',
				paddingLeft: onlyIcon(childrenText, initProps)
					? 'var(--epods--space-button-onlyIcon)'
					: 'var(--epods--side-space-button)',
				paddingRight: onlyIcon(childrenText, initProps)
					? 'var(--epods--space-button-onlyIcon)'
					: 'var(--epods--side-space-button)',
				width: '100%',
				height:
					initProps.for === 'buttongroups'
						? initProps.navigationStyle
							? '100%'
							: 'var(--epods--toolbar-button-height)'
						: 'var(--epods--height-button)',
				minWidth:
					initProps.for === 'buttongroups'
						? 'var(--epods--toolbar-button-width)'
						: 'var(--epods--height-button)', // button height
		  }
		: props.size === 'compact'
		? {
				paddingTop: 'var(--epods--topBottom-space-button)',
				paddingBottom: 'var(--epods--topBottom-space-button)',
				paddingLeft: onlyIcon(childrenText, initProps)
					? 'var(--epods--space-button-onlyIcon)'
					: 'var(--epods--side-space-button)',
				paddingRight: onlyIcon(childrenText, initProps)
					? 'var(--epods--space-button-onlyIcon)'
					: 'var(--epods--side-space-button)',
				height:
					initProps.for === 'buttongroups'
						? initProps.navigationStyle
							? '100%'
							: 'var(--epods--toolbar-button-height)'
						: 'var(--epods--height-button-compact)', // button height
				maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--height-button-compact)' : 'unset',
		  }
		: props.size === 'default'
		? {
				paddingTop: 'var(--epods--topBottom-space-button)',
				paddingBottom: 'var(--epods--topBottom-space-button)',
				paddingLeft: onlyIcon(childrenText, initProps)
					? 'var(--epods--space-button-onlyIcon)'
					: 'var(--epods--side-space-button)',
				paddingRight: onlyIcon(childrenText, initProps)
					? 'var(--epods--space-button-onlyIcon)'
					: 'var(--epods--side-space-button)',
				height:
					initProps.for === 'buttongroups'
						? initProps.navigationStyle
							? '100%'
							: 'var(--epods--toolbar-button-height)'
						: 'var(--epods--height-button)',
				maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--height-button)' : 'unset',
		  }
		: props.size === 'large'
		? {
				paddingTop: 'var(--epods--topBottom-space-button)',
				paddingBottom: 'var(--epods--topBottom-space-button)',
				paddingLeft: onlyIcon(childrenText, initProps)
					? 'var(--epods--space-button-onlyIcon)'
					: 'var(--epods--side-space-button)',
				paddingRight: onlyIcon(childrenText, initProps)
					? 'var(--epods--space-button-onlyIcon)'
					: 'var(--epods--side-space-button)',
				height:
					initProps.for === 'buttongroups'
						? initProps.navigationStyle
							? '100%'
							: 'var(--epods--toolbar-button-height)'
						: 'var(--epods--height-button-large)',
				maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--height-button-large)' : 'unset',
		  }
		: {
				paddingTop: 'var(--epods--topBottom-space-button)',
				paddingBottom: 'var(--epods--topBottom-space-button)',
				paddingLeft: onlyIcon(childrenText, initProps)
					? 'var(--epods--space-button-onlyIcon)'
					: 'var(--epods--side-space-button)',
				paddingRight: onlyIcon(childrenText, initProps)
					? 'var(--epods--space-button-onlyIcon)'
					: 'var(--epods--side-space-button)',
				height:
					initProps.for === 'buttongroups'
						? initProps.navigationStyle
							? '100%'
							: 'var(--epods--toolbar-button-height)'
						: 'var(--epods--height-button)',

				maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--height-button)' : 'unset',
		  };

export const shapes = (props: any) => {
	return props.shape === 'default'
		? { ...borderRadius('0px') }
		: props.shape === 'pill'
		? { ...borderRadius('18px') }
		: props.shape === 'round'
		? { ...borderRadius('4px') }
		: props.shape === 'square'
		? { ...borderRadius('0px') }
		: props.shape === 'last'
		? { ...getshapeComplex('0px', '4px', '4px', '0px') }
		: props.shape === 'first'
		? { ...getshapeComplex('4px', '0px', '0px', '4px') }
		: { ...borderRadius('4px') };
};

export const buttonKinds = (props: any, isSelected: boolean, navigationStyle: boolean | undefined) =>
	navigationStyle
		? buttonThemeNavigation(props, isSelected)
		: props.theme === 'primary'
		? buttonThemePrimary(props, isSelected)
		: props.theme === 'secondary'
		? buttonThemeSecondary(props, isSelected)
		: props.theme === 'tertiary'
		? buttonThemeTertiary(props, isSelected)
		: props.theme === 'tertiary-phantom'
		? buttonThemePhantomTertiary(props, isSelected)
		: props.theme === 'toggle'
		? buttonThemeToggle(props, isSelected)
		: props.theme === 'toggle-phantom'
		? buttonThemePhantomToggle(props, isSelected)
		: props.theme === 'minimal'
		? buttonThemeMinimal(props, isSelected)
		: props.theme === 'bluebrand'
		? buttonThemeBluebrand(props, isSelected)
		: props.theme === 'outline'
		? buttonThemeOutline(props, isSelected)
		: props.theme === 'tab'
		? buttonThemeTab(props, isSelected)
		: buttonThemePrimary(props, isSelected);

const buttonThemePrimary = (props: any, isSelected: boolean) => {
	return {
		backgroundColor:
			props.isSelected || isSelected ? 'var(--epods--color-blue-900)' : 'var(--epods--color-primary)',
		color: 'var(--epods--color-white)',
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		':hover': {
			color: 'var(--epods--color-white)',
			backgroundColor: props.disabled
				? 'var(--epods--color-blue-100)'
				: props.isSelected || isSelected
				? 'var(--epods--color-blue-900)'
				: 'var(--epods--color-blue-600)',
		},
		':active': {
			backgroundColor: 'var(--epods--color-blue-900)',
			color: 'var(--epods--color-white)',
		},
		':disabled': {
			backgroundColor: 'var(--epods--color-blue-100)',
			color: 'var(--epods--color-white)',
			cursor: 'default',
		},
		':focus': focusRing,
	};
};

const buttonThemeSecondary = (props: any, isSelected: boolean) => {
	return {
		backgroundColor:
			props.isSelected || isSelected ? 'var(--epods--color-grey-400)' : 'var(--epods--color-grey-300)',
		color: props.isSelected || isSelected ? 'var(--epods--color-grey-800)' : 'var(--epods--color-grey-700)',
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		':hover': {
			backgroundColor: props.disabled
				? 'var(--epods--color-grey-100)'
				: props.isSelected || isSelected
				? 'var(--epods--color-grey-400)'
				: 'var(--epods--color-grey-200)',
		},
		':active': {
			backgroundColor: 'var(--epods--color-grey-400)',
			color: props.disabled ? 'var(--epods--color-grey-400)' : 'var(--epods--color-grey-800)',
		},
		':disabled': {
			backgroundColor: 'var(--epods--color-grey-100)',
			color: 'var(--epods--color-grey-400)',
			cursor: 'default',
		},
		':focus': focusRing,
	};
};

const buttonThemeTertiary = (props: any, isSelected: boolean) => {
	return {
		...borderColor('var(--epods--color-bluegrey-100)'),
		...borderWidth('1px'),
		...borderStyle('solid'),
		backgroundColor:
			props.isSelected || isSelected ? 'var(--epods--color-bluegrey-100)' : 'var(--epods--color-white)',
		color: props.isSelected || isSelected ? 'var(--epods--color-bluegrey-700)' : 'var(--epods--color-bluegrey-500)',
		fontSize: 'max(var(--epods--font-size-p), 16px)',

		'button:first-child': {
			borderLeft: '1px',
		},
		':hover': {
			color: props.disabled ? 'var(--epods--color-bluegrey-100)' : 'var(--epods--color-bluegrey-600)',
			backgroundColor: props.disabled
				? 'var(--epods--color-white)'
				: props.isSelected
				? 'var(--epods--color-bluegrey-100)'
				: 'var(--epods--color-bluegrey-50)',
		},
		':active': {
			color: 'var(--epods--color-bluegrey-700)',
			backgroundColor: 'var(--epods--color-bluegrey-100)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-bluegrey-100)',
			backgroundColor: 'var(--epods--color-white)',
		},
		':focus': focusRing,
	};
};

const buttonThemePhantomTertiary = (props: any, isSelected: boolean) => {
	return {
		...borderColor('transparent'),
		...borderWidth('1px'),
		...borderStyle('solid'),
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-bluegrey-100)' : 'transparent',
		color: props.isSelected || isSelected ? 'var(--epods--color-bluegrey-700)' : 'var(--epods--color-bluegrey-500)',
		fontSize: 'max(var(--epods--font-size-p), 16px)',

		'button:first-child': {
			borderLeft: '1px',
		},
		':hover': {
			color: props.disabled ? 'var(--epods--color-bluegrey-100)' : 'var(--epods--color-bluegrey-600)',
			backgroundColor: props.disabled
				? 'var(--epods--color-white)'
				: props.isSelected
				? 'var(--epods--color-bluegrey-100)'
				: 'var(--epods--color-bluegrey-50)',
		},
		':active': {
			color: 'var(--epods--color-bluegrey-700)',
			backgroundColor: 'var(--epods--color-bluegrey-100)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-bluegrey-100)',
			backgroundColor: 'var(--epods--color-white)',
		},
		':focus': focusRing,
	};
};

const buttonThemeToggle = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-blue-50)' : 'var(--epods--color-white)',
		color: props.isSelected || isSelected ? 'var(--epods--color-blue-a-700)' : 'var(--epods--color-bluegrey-500)',
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		...borderColor('var(--epods--color-bluegrey-100)'),
		...borderWidth('1px'),
		...borderStyle('solid'),
		':hover': {
			color: props.disabled
				? 'var(--epods--color-bluegrey-100)'
				: props.isSelected
				? 'var(--epods--color-blue-a-700)'
				: 'var(--epods--color-bluegrey-700)',
			backgroundColor: props.disabled
				? 'var(--epods--color-white)'
				: props.isSelected
				? 'var(--epods--color-blue-50)'
				: 'var(--epods--color-bluegrey-100)',
		},
		':active': {
			color: 'var(--epods--color-blue-a-700)',
			backgroundColor: 'var(--epods--color-blue-50)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-bluegrey-100)',
			backgroundColor: 'var(--epods--color-white)',
		},
		':focus': focusRing,
	};
};

const buttonThemePhantomToggle = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-blue-50)' : 'transparent',
		color: props.isSelected || isSelected ? 'var(--epods--color-blue-a-700)' : 'var(--epods--color-bluegrey-500)',
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		...borderColor('transparent'),
		...borderWidth('1px'),
		...borderStyle('solid'),
		':hover': {
			color: props.disabled
				? 'var(--epods--color-bluegrey-100)'
				: props.isSelected
				? 'var(--epods--color-blue-a-700)'
				: 'var(--epods--color-bluegrey-700)',
			backgroundColor: props.disabled
				? 'var(--epods--color-white)'
				: props.isSelected
				? 'var(--epods--color-blue-50)'
				: 'var(--epods--color-bluegrey-100)',
		},
		':active': {
			color: 'var(--epods--color-blue-a-700)',
			backgroundColor: 'var(--epods--color-blue-50)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-bluegrey-100)',
			backgroundColor: 'var(--epods--color-white)',
		},
		':focus': focusRing,
	};
};

const buttonThemeMinimal = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: 'transparent',
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-progress-steps)'
				: 'var(--epods--color-progress-steps)',
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		':hover': {
			color: 'var(--epods--color-progress-steps)',
			backgroundColor: 'var(--epods--color-background-btn-secondary-hover)',
		},
		':active': {
			color: 'var(--epods--color-progress-steps)',
			backgroundColor: 'transparent',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-btn-link-disabled)',
			backgroundColor: 'transparent',
		},
		':focus': focusRing,
	};
};

const buttonThemeBluebrand = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-brand-blue)' : 'white',
		color: props.isSelected || isSelected ? 'white' : 'var(--epods--color-brand-blue)',
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		':hover': {
			color: props.isSelected || isSelected ? 'white' : '#3a5362', // Review those colours
			backgroundColor:
				props.isSelected || isSelected
					? 'var(--epods--color-brand-grey-hover)'
					: 'var(--epods--color-background-btn-secondary-hover)',
		},
		':active': {
			color: 'white',
			backgroundColor: '#3a5362', // Review those colours
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-btn-link-disabled)',
		},
		':focus': focusRing,
	};
};

const buttonThemeOutline = (props: any, isSelected: boolean) => {
	return {
		...borderWidth('1px'),
		...borderStyle('solid'),
		...borderColor('var(--epods--border-color)'),
		...borderRadius('0'),
		marginRight: '0px',
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-btn-outline-active)' : 'white',
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		zIndex: props.isSelected || isSelected ? 1 : 0,
		':hover': {
			backgroundColor: 'var(--epods--border-color)',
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
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		':hover': {
			color: 'var(--epods--tab-color-hover)',
		},
		':active': {
			color: 'var(--epods--tab-color-active)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--tab-color-disabled)',
		},
		':focus': focusRing,
	};
};

const buttonThemeNavigation = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-header-navigation-focus)' : 'transparent',
		color: props.isSelected || isSelected ? 'var(--epods--color-primary)' : 'var(--epods--color-outline)',
		flexGrow: '0',
		flexShrink: '0',
		flexBasis: 'var(--epods-button-theme-navigation-width)',
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		width: 'var(--epods-button-theme-navigation-width)',
		height: 'var(--epods-button-theme-navigation-height)',
		':hover': {
			backgroundColor: 'var(--epods--color-header-navigation-focus)',
		},
		':active': {
			backgroundColor: 'var(--epods--color-header-navigation-focus)',
			color: 'var(--epods--tab-color-active)',
		},
		':disabled': {
			backgroundColor: 'transparent',
			cursor: 'default',
			color: 'var(--epods--tab-color-disabled)',
		},
		':focus': {
			outlineColor: 'var(--epods--color-header-navigation-focus)',
			outlineStyle: 'solid',
			outlineWidth: '2px',
		},
	};
};
