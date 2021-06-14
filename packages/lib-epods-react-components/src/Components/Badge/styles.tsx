import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { IBadgeColors } from './types';

export const BadgeStyles = (theme: keyof IBadgeColors | undefined) => {
	return {
		borderRadius: '0.4rem',
		backgroundColor:
			theme === 'red'
				? Theme.colors.red900
				: theme === 'green'
				? Theme.colors.green700
				: theme === 'grey'
				? Theme.colors.blueGrey50
				: Theme.colors.primary,
		color:
			theme === 'red' ? 'white' : theme === 'green' ? 'white' : theme === 'grey' ? Theme.colors.primary : 'white',
		display: 'inline-block',
		textAlign: 'center' as const,
		paddingLeft: '0.3rem',
		paddingRight: '0.3rem',
		height: '2.2rem',
		lineHeight: '2.3rem',
		minWidth: '2.2rem',
		fontSize: 'var(--epods--font-size-p)',
		fontFamily: 'var(--epods--font-secondary-semibold)',
		['@media screen and (min-width: 1921px)']: {
			height: '2.4rem',
			lineHeight: '2.5rem',
			minWidth: '2.4rem',
		},
	};
};
