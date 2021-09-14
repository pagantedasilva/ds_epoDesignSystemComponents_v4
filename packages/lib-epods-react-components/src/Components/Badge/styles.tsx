import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { IBadgeColors } from './types';

const backgroundColors: { [key: string]: string } = {
	red: Theme.colors.red900,
	green: Theme.colors.green700,
	grey: 'var(--epods--color-bg-hover)',
	default: Theme.colors.primary,
};

const textColors: { [key: string]: string } = {
	red: 'white',
	green: 'white',
	grey: Theme.colors.primary,
	default: 'var(--epods--color-text-inverted)',
};

export const BadgeStyles = (theme: keyof IBadgeColors | 'default' = 'default') => {
	return {
		borderRadius: 'var(--epods--border-radius)',
		backgroundColor: backgroundColors[theme],
		color: textColors[theme],
		display: 'inline-block',
		textAlign: 'center' as const,
		paddingLeft: '0.3rem',
		paddingRight: '0.3rem',
		height: '2.2rem',
		lineHeight: '2.3rem',
		minWidth: '2.2rem',
		fontSize: 'var(--epods--font-size-p)',
		fontFamily: 'var(--epods--font-secondary-semibold)',
		[Theme.mediaQuery.large]: {
			height: '2.4rem',
			lineHeight: '2.5rem',
			minWidth: '2.4rem',
		},
	};
};
