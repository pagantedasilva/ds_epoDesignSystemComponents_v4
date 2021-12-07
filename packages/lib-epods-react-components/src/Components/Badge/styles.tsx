import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { IBadgeColors } from './types';

const backgroundColors: { [key: string]: string } = {
	red: Theme.colors.red900,
	green: Theme.colors.green800,
	grey: Theme.colors.blueGrey50,
	default: Theme.colors.green800,
};

const textColors: { [key: string]: string } = {
	red: 'white',
	green: 'white',
	grey: Theme.colors.blueGrey600,
	default: 'var(--epods--color-text-inverted)',
};


export const BadgeStyles = (theme: keyof IBadgeColors | 'default' = 'default') => {
const _greyBorder = theme === 'grey'
			? {
					borderStyle: 'solid',
					borderWidth: '1px',
					borderColor: Theme.colors.blueGrey500,
			  }
			: {}
	return {
		// TODO review v3.0
		/* borderRadius: '0.4rem', */
		/* backgroundColor:
			theme === 'red' ? Theme.colors.red900 : theme === 'grey' ? Theme.colors.blueGrey50 : Theme.colors.green800, */
		/* color:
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
			: {}), */
		..._greyBorder,
		borderRadius: 'var(--epods--border-radius)',
		backgroundColor: backgroundColors[theme],
		color: textColors[theme],
		display: 'inline-block',
		textAlign: 'center' as const,
		paddingLeft: 'var(--epods--space-inset-s)',
		paddingRight: 'var(--epods--space-inset-s)',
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
