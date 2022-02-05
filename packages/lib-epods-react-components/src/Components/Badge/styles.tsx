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
	red: 'var(--epods--color-bg-badge-red-disable)',
	green: 'var(--epods--color-bg-badge-green-disable)',
	grey: 'var(--epods--color-bg-badge-grey-disable)',
	default: 'var(--epods--color-bg-badge-grey-disable)',
};

const textColors: { [key: string]: string } = {
	red: 'var(--epods--color-text-badge-red)',
	green: 'var(--epods--color-text-badge-green)',
	grey: 'var(--epods--color-text-badge-grey)',
	default: 'var(--epods--color-text-badge-grey)',
};
const textColorsDisabled: { [key: string]: string } = {
	red: 'var(--epods--color-text-badge-red-disable)',
	green: 'var(--epods--color-text-badge-green-disable)',
	grey: 'var(--epods--color-text-badge-grey-disable)',
	default: 'var(--epods--color-text-badge-grey-disable)',
};

export const BadgeStyles = (theme: keyof IBadgeColors | 'default' = 'default', disabled = false, size: TSize) => {
	const _greyBorder =
		theme === 'grey'
			? {
				...borderStyle('solid'),
				...borderWidth('var(--epods--border-width)'),
				...borderColor(Theme.colors.blueGrey500),
			}
			: {};
	return {
		..._greyBorder,
		color: disabled ? textColorsDisabled[theme] : textColors[theme],
		borderRadius: 'var(--epods--border-radius)',
		backgroundColor: disabled ? backgroundColorsDisabled[theme] : backgroundColors[theme],
		textAlign: 'center' as const,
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
