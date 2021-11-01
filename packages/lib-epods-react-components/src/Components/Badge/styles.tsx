import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { IBadgeColors } from './types';

export const BadgeStyles = (theme: keyof IBadgeColors | undefined) => {
	return {
		borderRadius: '0.4rem',
		backgroundColor:
			theme === 'red' ? Theme.colors.red900 : theme === 'grey' ? Theme.colors.blueGrey50 : Theme.colors.green800,
		color:
			theme === 'red'
				? 'white'
				: theme === 'green'
				? 'white'
				: theme === 'grey'
				? Theme.colors.blueGrey600
				: 'white',
		...(theme === 'grey'
			? {
					borderStyle: 'solid',
					borderWidth: '1px',
					borderColor: Theme.colors.blueGrey500,
			  }
			: {}),
		display: 'inline-block',
		textAlign: 'center' as const,
		paddingLeft: 'var(--epods--space-inset-s)',
		paddingRight: 'var(--epods--space-inset-s)',
		height: '2.2rem',
		lineHeight: '2.3rem',
		minWidth: '2.2rem',
		[Theme.mediaQuery.large]: {
			height: '2.4rem',
			lineHeight: '2.5rem',
			minWidth: '2.4rem',
		},
	};
};
