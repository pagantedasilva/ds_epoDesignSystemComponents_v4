import { borderColor as bColor, borderStyle as bStyle, borderWidth as bWidth } from '../../Utilities/utils/Theming';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { IBadgeColors, TSize } from './types';
import { BadgeProps } from '.';

/* const backgroundColors: { [key: string]: string } = {
	red: 'var(--epods--color-bg-badge-red)',
	green: 'var(--epods--color-bg-badge-green)',
	grey: 'var(--epods--color-bg-badge-grey)',
	default: 'var(--epods--color-bg-badge-grey)',
};
const backgroundColorsDisabled: { [key: string]: string } = {
	red: 'var(--epods--color-bg-badge-red-disabled)',
	green: 'var(--epods--color-bg-badge-green-disabled)',
	grey: 'var(--epods--color-bg-badge-grey-disabled)',
	default: 'var(--epods--color-bg-badge-grey-disabled)',
};

const textColors: { [key: string]: string } = {
	red: 'var(--epods--color-text-badge-red)',
	green: 'var(--epods--color-text-badge-green)',
	grey: 'var(--epods--color-text-badge-grey)',
	default: 'var(--epods--color-text-badge-grey)',
};
const textColorsDisabled: { [key: string]: string } = {
	red: 'var(--epods--color-text-badge-red-disabled)',
	green: 'var(--epods--color-text-badge-green-disabled)',
	grey: 'var(--epods--color-text-badge-grey-disabled)',
	default: 'var(--epods--color-text-badge-grey-disabled)',
};

const borderColors: { [key: string]: string } = {
	red: 'var(--epods--color-border-badge-red)',
	green: 'var(--epods--color-border-badge-green)',
	grey: 'var(--epods--color-border-badge-grey)',
	default: 'var(--epods--color-border-badge-grey)',
};
const borderColorsDisabled: { [key: string]: string } = {
	red: 'var(--epods--color-border-badge-red-disabled)',
	green: 'var(--epods--color-border-badge-green-disabled)',
	grey: 'var(--epods--color-border-badge-grey-disabled)',
	default: 'var(--epods--color-border-badge-grey-disabled)',
}; */

const paddingSize: any = {
	default: 'var(--epods--badge-default-paddingX)',
	compact: 'var(--epods--badge-compact-paddingX)',
	large: 'var(--epods--badge-large-paddingX)',
};

const themes: any = {
	green: {
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-badge-green)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-green-disabled)',
		backgroundColor: 'var(--epods--color-bg-badge-green)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-green-disabled)',
		textColor: 'var(--epods--color-text-badge-green)',
		disabledTextColor: 'var(--epods--color-text-badge-green-disabled)',
	},

	red: {
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-badge-red)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-red-disabled)',
		backgroundColor: 'var(--epods--color-bg-badge-red)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-red-disabled)',
		textColor: 'var(--epods--color-text-badge-red)',
		disabledTextColor: 'var(--epods--color-text-badge-red-disabled)',
	},

	grey: {
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-badge-grey)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-grey-disabled)',
		backgroundColor: 'var(--epods--color-bg-badge-grey)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-grey-disabled)',
		textColor: 'var(--epods--color-text-badge-grey)',
		disabledTextColor: 'var(--epods--color-text-badge-grey-disabled)',
	},

	default: {
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-badge-grey)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-grey-disabled)',
		backgroundColor: 'var(--epods--color-bg-badge-grey)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-grey-disabled)',
		textColor: 'var(--epods--color-text-badge-grey)',
		disabledTextColor: 'var(--epods--color-text-badge-grey-disabled)',
	},

	indigo: {
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-badge-indigo)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-grey-disabled)',
		backgroundColor: 'var(--epods--color-bg-badge-indigo)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-grey-disabled)',
		textColor: 'var(--epods--color-text-badge-indigo)',
		disabledTextColor: 'var(--epods--color-text-badge-grey-disabled)',
	},

	purple: {
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-badge-purple)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-grey-disabled)',
		backgroundColor: 'var(--epods--color-bg-badge-purple)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-grey-disabled)',
		textColor: 'var(--epods--color-text-badge-purple)',
		disabledTextColor: 'var(--epods--color-text-badge-grey-disabled)',
	},

	blue: {
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-badge-blue)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-grey-disabled)',
		backgroundColor: 'var(--epods--color-bg-badge-blue)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-grey-disabled)',
		textColor: 'var(--epods--color-text-badge-blue)',
		disabledTextColor: 'var(--epods--color-text-badge-grey-disabled)',
	},

	neutral: {
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-badge-neutral)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-grey-disabled)',
		backgroundColor: 'var(--epods--color-bg-badge-neutral)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-grey-disabled)',
		textColor: 'var(--epods--color-text-badge-neutral)',
		disabledTextColor: 'var(--epods--color-text-badge-grey-disabled)',
	},

	amber: {
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-badge-amber)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-grey-disabled)',
		backgroundColor: 'var(--epods--color-bg-badge-amber)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-grey-disabled)',
		textColor: 'var(--epods--color-text-badge-amber)',
		disabledTextColor: 'var(--epods--color-text-badge-grey-disabled)',
	},

	outline: {
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-badge-outline)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-grey-disabled)',
		backgroundColor: 'var(--epods--color-bg-badge-outline)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-grey-disabled)',
		textColor: 'var(--epods--color-text-badge-grey)',
		disabledTextColor: 'var(--epods--color-text-badge-outline-disabled)',
	},
	pct: {
		borderStyle: 'dashed',
		borderColor: 'var(--epods--color-signal-warning-border)',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'var(--epods--color-border-badge-grey-disabled)',
		backgroundColor: 'var(--epods--color-bg-autofill)',
		disabledBackgroundColor: 'var(--epods--color-bg-badge-grey-disabled)',
		textColor: 'var(--epods--color-text-primary)',
		disabledTextColor: 'var(--epods--color-text-badge-grey-disabled)',
		fontSize: 'default',
		fontWeight: 'regular',
	},

	test: {
		borderStyle: 'solid',
		borderColor: 'orange',
		borderWidth: 'var(--epods--border-width)',
		borderRadius: 'var(--epods--border-radius)',
		disabledBorderColor: 'tomato',
		backgroundColor: 'tomato',
		disabledBackgroundColor: 'white',
		textColor: 'black',
		disabledTextColor: 'gray',
	},
};

const themeSelector = (_disabled: boolean, theme: string, size: TSize, rest: BadgeProps) => {
	const _borderColor = _disabled
		? { ...bColor(rest.disabledBorderColor || themes[theme].disabledBorderColor) }
		: { ...bColor(rest.borderColor || themes[theme].borderColor) };

	const _color = _disabled
		? { color: rest.disabledTextColor || themes[theme].disabledTextColor }
		: { color: rest.textColor || themes[theme].textColor };

	const _background = _disabled
		? { backgroundColor: rest.disabledBackgroundColor || themes[theme].disabledBackgroundColor }
		: { backgroundColor: rest.backgroundColor || themes[theme].backgroundColor };

	const _borderRadius = {
		square: '0px',
		rounded: '4px',
		'rounded-sm': '2px',
		'rounded-lg': '6px',
	};

	const _fontSize = size === 'default' ? 'default' : 'compact';
	// No mandatory at theme level
	const _fontSizeFinal = rest.fontSize
		? 'var(--epods--badge-' + rest.fontSize + '-font-size)'
		: themes[theme].fontSize
		? 'var(--epods--badge-' + themes[theme].fontSize + '-font-size)'
		: 'var(--epods--badge-' + _fontSize + '-font-size)';
	// No mandatory at theme level
	const _fontWeightFinal = rest.fontWeight
		? 'var(--epods--font-base-' + rest.fontWeight + ')'
		: themes[theme].fontWeight
		? 'var(--epods--font-base-' + themes[theme].fontWeight + ')'
		: 'var(--epods--font-base-semibold)';

	return {
		borderStyle: rest.borderStyle || themes[theme].borderStyle,
		borderRadius: rest.borderRadius ? _borderRadius[rest.borderRadius] : themes[theme].borderRadius,
		...bWidth(rest.borderWidth || themes[theme].borderWidth),
		..._borderColor,
		..._color,
		..._background,
		fontSize: _fontSizeFinal,
		fontFamily: _fontWeightFinal,
	};
};

export const BadgeStyles = (
	theme: keyof IBadgeColors | 'default' = 'default',
	disabled = false,
	size: TSize,
	rest: BadgeProps,
) => {
	/* const _fontSize = size === 'default' ? 'default' : 'compact'
	const _fontSizeFinal = rest.fontSize
		? 'var(--epods--badge-' + rest.fontSize + '-font-size)'
		: 'var(--epods--badge-' + _fontSize + '-font-size)'

	const _fontWeightFinal = rest.fontWeight
		? 'var(--epods--font-base-' + rest.fontWeight + ')'
		: 'var(--epods--font-base-semibold)' */

	return {
		...themeSelector(disabled, theme, size, rest),
		textAlign: 'center' as const,
		display: 'inline-flex',
		alignItems: 'center',
		paddingRight: paddingSize[size],
		paddingLeft: paddingSize[size],
		height: size === 'default' ? 'var(--epods--badge-default-height)' : 'var(--epods--badge-compact-height)',
		lineHeight:
			size === 'default' ? 'var(--epods--badge-default-line-height)' : 'var(--epods--badge-compact-line-height)',
		minWidth:
			size === 'default' ? 'var(--epods--badge-default-min-width)' : 'var(--epods--badge-compact-min-width)',
		/* fontSize: _fontSizeFinal,
		fontFamily: _fontWeightFinal, */
	};
};
