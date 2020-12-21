import { Theme } from '../../Themes/epo/index';

export const BadgeStyles = (color: string) => {
	return {
		borderRadius: 'var(--epods--border-radius-badge)',
		padding: '2px var(--epods--space-inset-s)',
		backgroundColor:
			color === 'red'
				? Theme.colors.backgroundNegative
				: color === 'green'
				? Theme.colors.backgroundPositive
				: color === 'primary'
				? Theme.colors.primary
				: Theme.colors.backgroundNegative,
		color: Theme.colors.white,
	};
};
