import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { marginSize } from '../../Utilities/utils/Theming';

export const ListItemStyle = ({
	$theme,
	$selected,
	$isHighlighted,
	size,
}: {
	$theme: typeof Theme;
	$isHighlighted: boolean;
	size?: string;
	$selected: boolean;

}) => {
	const {
		list: { listItemHoverBorder, listItemColor, listItemBorderRadius, listItemTransparentBorder },
	} = $theme;


	return {
		color: 'var(--epods--color-text-primary)', //listItemColor,
		height:
			size === 'large'
				? 'var(--epods--list-item-large-height)'
				: size === 'compact'
					? 'var(--epods--list-item-compact-height)'
					: size === 'mini'
						? 'var(--epods--list-item-mini-height)'
						: 'var(--epods--list-item-default-height)',
		display: 'flex',
		alignContent: 'center',
		fontFamily: 'var(--epods--font-secondary-semibold)',
		fontWeight: '100',
		fontSize:
			size === 'compact'
				? 'var(--epods--dropdown-compact-font-size)'
				: size === 'large'
					? 'var(--epods--dropdown-large-font-size)'
					: size === 'mini'
						? 'var(--epods--dropdown-mini-font-size)'
						: 'var(--epods--dropdown-default-font-size)',
		...marginSize('var(--epods--space-inset-xs)', 'var(--epods--space-inset-xs)', 'var(--epods--space-inset-xs)', 'var(--epods--space-inset-xs)'),
		paddingTop: 'var(--epods--space-inset-xs)',
		paddingBottom: 'var(--epods--space-inset-xs)',
		paddingLeft: 'var(--epods--space-inset-s)',
		paddingRight: 'var(--epods--space-inset-s)',
		backgroundColor: $selected ? 'var(--epods--color-blue-50)' : 'none',
		borderRadius: listItemBorderRadius,
		//border: $isHighlighted ? listItemHoverBorder : listItemTransparentBorder, //TODO: review 3.0
		border: $isHighlighted ? '0.1rem solid var(--epods--color-focus)' : listItemTransparentBorder,
		':hover': {
			border: listItemHoverBorder,
			backgroundColor: 'transparent',
		},
	};
};
