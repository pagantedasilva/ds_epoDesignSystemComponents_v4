import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { IBadgeColors } from './types';

const backgroundColors: { [key: string]: string } = {
	red: 'var(--epods--badge-background-red)',
	green: 'var(--epods--badge-background-green)',
	grey: 'var(--epods--badge-background-grey)',
	default: 'var(--epods--color-bg)',
};

const textColors: { [key: string]: string } = {
	red: 'var(--epods--color-grey-0)',
	green: 'var(--epods--color-grey-0)',
	grey: 'var(--epods--badge-text-gray)',
	default: 'var(--epods--color-text-primary)',
};

export const BadgeStyles = (theme: keyof IBadgeColors | 'default' = 'default') => {
	const _greyBorder =
		theme === 'grey'
			? {
					borderStyle: 'solid',
					borderWidth: 'var(--epods--border-width)',
					borderColor: Theme.colors.blueGrey500,
			  }
			: {};
	return {
		..._greyBorder,
		borderRadius: 'var(--epods--border-radius)',
		backgroundColor: backgroundColors[theme],
		color: textColors[theme],
		display: 'inline-block',
		textAlign: 'center' as const,
		paddingRight: 'var(--epods--space-inset-s)',
		paddingLeft: 'var(--epods--space-inset-s)',
		height: '2.2rem',
		lineHeight: '2.3rem',
		minWidth: '2.2rem',
		fontSize: 'var(--epods--font-size-p)',
		fontFamily: 'var(--epods--font-base-semibold)',
		[Theme.mediaQuery.large]: {
			height: '2.4rem',
			lineHeight: '2.5rem',
			minWidth: '2.4rem',
		},
	};
};
