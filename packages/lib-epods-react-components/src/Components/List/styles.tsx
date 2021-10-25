import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const ListItemStyle = ({
			$theme,
			$selected,
			$isHighlighted,
		}: {
			$theme: typeof Theme;
			$isHighlighted: boolean;
			$selected: boolean;}) => {
			const {
				list: { listItemHoverBorder, listItemColor, listItemBorderRadius, listItemTransparentBorder },
			} = $theme;

			return {
				color: listItemColor,
				fontSize: 'var(--epods--font-size-p)',
				fontFamily: 'var(--epods--font-secondary)',
				height: 'var(--epods--font-height-p)',
				marginLeft: 'var(--epods--space-inset-xs)',
				marginRight: 'var(--epods--space-inset-xs)',
				marginTop: 'var(--epods--space-inset-xs)',
				marginBottom: 'var(--epods--space-inset-xs)',
				paddingTop: 'var(--epods--space-inset-xs)',
				paddingBottom: 'var(--epods--space-inset-xs)',
				paddingLeft: 'var(--epods--space-inset-s)',
				paddingRight: 'var(--epods--space-inset-s)',
				backgroundColor: $selected ? 'var(--epods--color-blue-50)' : 'none',
				borderRadius: listItemBorderRadius,
				//backgroundColor: 'none',
				border: $isHighlighted ? '0.1rem solid var(--epods--color-focus)' : listItemTransparentBorder,
				':hover': {
					border: listItemHoverBorder,
					backgroundColor: 'transparent',
				},
			};
		};
