import { Theme } from "../../Themes/themeProvider/ThemeProvider";
import { borderWidth } from "../../Utilities/utils/Theming";

export const ListItemStyle = ({$theme, $isHighlighted }:{ $theme: typeof Theme, $isHighlighted: boolean }) => {
  const { list: { listItemHoverBorder, listItemColor, listItemBorderRadius } } = $theme;

  return {
    ...borderWidth('var(--epods--list-border-width)'),
    color: listItemColor,
    marginLeft: '4px',
    marginRight: '4px',
    backgroundColor: $isHighlighted ? 'var(--epods--color-blue-50)' : 'none',
    // why this one is not applied
    borderRadius: listItemBorderRadius,
    ':hover': {
      border: listItemHoverBorder,
      backgroundColor: 'transparent',
      borderColor: 'var(--epods--color-grey-950)',
    },
  }
}