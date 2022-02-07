import { borderColor, borderStyle, borderWidth } from '../../Utilities/utils/Theming';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { IBadgeColors, TSize } from './types';

const backgroundColors: { [key: string]: string } = {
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
};

export const BadgeStyles = (theme: keyof IBadgeColors | 'default' = 'default', disabled = false, size: TSize) => {
	return {
		borderStyle: 'solid',
		...borderWidth('var(--epods--border-width)'),
		...borderColor(disabled ? borderColorsDisabled[theme] : borderColors[theme]),
		color: disabled ? textColorsDisabled[theme] : textColors[theme],
		borderRadius: 'var(--epods--border-radius)',
		backgroundColor: disabled ? backgroundColorsDisabled[theme] : backgroundColors[theme],
		textAlign: 'center' as const,
		display: 'inline-flex',
		alignItems: 'center',
		paddingRight:
			size === 'default'
				? 'var(--epods--badge-default-paddingX)'
				: 'var(--epods--badge-compact-paddingX)',
		paddingLeft:
			size === 'default'
				? 'var(--epods--badge-default-paddingX)'
				: 'var(--epods--badge-compact-paddingX)',
		height:
			size === 'default'
				? 'var(--epods--badge-default-height)'
				: 'var(--epods--badge-compact-height)',
		lineHeight:
			size === 'default'
				? 'var(--epods--badge-default-line-height)'
				: 'var(--epods--badge-compact-line-height)',
		minWidth:
			size === 'default'
				? 'var(--epods--badge-default-min-width)'
				: 'var(--epods--badge-compact-min-width)',
		fontSize:
			size === 'default'
				? 'var(--epods--badge-default-font-size)'
				: 'var(--epods--badge-compact-font-size)',
		fontFamily: 'var(--epods--font-base-semibold)',
		[Theme.mediaQuery.large]: {
			height: '24px',
			lineHeight: '22px',
			minWidth: '24px',
		},
	};
};
