import { Theme } from "../../Themes/themeProvider/ThemeProvider";

export const ListItemStyle = ({$theme, $isHighlighted }:{ $theme: typeof Theme, $isHighlighted: boolean }) => {
  const {
    list: {
      listItemHoverBorder,
      listItemColor,
      listItemBorderRadius,
      listItemTransparentBorder
    }
  } = $theme;

  return {
    color: listItemColor,
    marginLeft: '4px',
    marginRight: '4px',
    backgroundColor: $isHighlighted ? 'var(--epods--color-blue-50)' : 'none',
    // why this one is not applied
    borderRadius: listItemBorderRadius,
    border: listItemTransparentBorder,
    ':hover': {
      border: listItemHoverBorder,
      backgroundColor: 'transparent',
    },
  }
}

export const COLOR_OPTIONS = {
  'primary': 'var(--epods--color-grey-0)',
  'secondary': 'var(--epods--color-grey-700)',
  'tertiary': 'var(--epods--color-bluegrey-500)',
  'toggle': 'var(--epods--color-bluegrey-500)'
}