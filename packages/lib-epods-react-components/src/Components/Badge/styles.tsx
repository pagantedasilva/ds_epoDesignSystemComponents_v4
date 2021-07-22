import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { IBadgeColors } from './types';

export const BadgeStyles = (theme: keyof IBadgeColors | undefined) => {
	return {
		borderRadius: 'var(--epods--border-radius)',
		backgroundColor:
			theme === 'red'
				? Theme.colors.red900
				: theme === 'green'
				? Theme.colors.green700
				: theme === 'grey'
				? Theme.colors.blueGrey50
				: Theme.colors.primary,
		color:
			theme === 'red'
				? 'white'
				: theme === 'green'
				? 'white'
				: theme === 'grey'
				? Theme.colors.primary
				: 'var(--epods--color-text-primary-contrast)',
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
