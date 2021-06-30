import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const ListItemStyle = ({ $theme, $isHighlighted }: { $theme: typeof Theme; $isHighlighted: boolean }) => {
	const {
		list: { listItemHoverBorder, listItemColor, listItemBorderRadius, listItemTransparentBorder },
	} = $theme;

	return {
		color: listItemColor,
		marginLeft: '4px',
		marginRight: '4px',
		paddingTop: 'var(--epods--space-inset-xs)',
		paddingBottom: 'var(--epods--space-inset-xs)',
		lineHeight: 'var(--epods--line-height-p)',
		backgroundColor: $isHighlighted ? 'var(--epods--color-blue-50)' : 'none',
		// why this one is not applied
		borderRadius: listItemBorderRadius,
		border: listItemTransparentBorder,
		':hover': {
			border: listItemHoverBorder,
			backgroundColor: 'transparent',
		},
	};
};
