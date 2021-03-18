import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { IBadgeColors } from './types';

export const BadgeStyles = (theme: keyof IBadgeColors | undefined) => {
	return {
		borderRadius: '4px',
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
		paddingLeft: '3px',
		paddingRight: '3px',
		height: '22px',
		lineHeight: '23px',
		minWidth: '22px',
		['@media screen and (min-width: 1921px)']: {
			height: '24px',
			lineHeight: '25px',
			minWidth: '24px',
		},
	};
};
