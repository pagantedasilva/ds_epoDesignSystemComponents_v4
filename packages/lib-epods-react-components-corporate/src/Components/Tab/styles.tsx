import {
  borderRadius,
  borderWidth,
  marginSize,
  paddingSize,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { ChipTabsProps } from './types';

export const chipsStyles = (props: ChipTabsProps) => {
  const {
    hoverColor,
    activeColor,
    actionHoverColor,
    actionActiveColor,
    actionIconColor,
    overrides,
    customColor,
    textColor,
    tagSize = 'default',
  } = props;

  const _hoverColor = hoverColor || actionHoverColor;
  const _activeColor = activeColor || actionActiveColor;

  const defaultColors = {
    customColor,
    textColor,
    actionIconColor: actionIconColor || textColor,
    hoverColor: _hoverColor,
    activeColor: _activeColor,
  };

  const getDisabledBackgroundColor = (theme: string) => {
    const outlineThemes = ['outline', 'outline-indigo', 'outline-cyan', 'outline-blue-grey'];
    return outlineThemes.includes(theme)
      ? 'var(--epods--color-bg-tag-outline-disabled)'
      : 'var(--epods--color-bg-tag-disabled)';
  };

  const tagDefaultStyles = (props: ChipTabsProps, size: string) => {
    const { theme = 'blue-grey', disabled, customColor, hoverColor, activeColor } = props;

    const backgroundColor = disabled
      ? getDisabledBackgroundColor(theme)
      : customColor || 'var(--epods--tabs-chip-bg-color)';

    return {
      ...borderRadius('var(--epods--border-radius-tag)'),
      height: size === 'default' ? 'var(--epods--tag-default-height)' : 'var(--epods--tag-compact-height)',
      ...borderWidth('0px'),
      backgroundColor,
      ':hover': {
        boxShadow: 'none',
        backgroundColor: hoverColor,
      },
      ':active': {
        backgroundColor: activeColor,
      },
      ...marginSize('0', 'var(--epods--space-inset-s)', '0', '0'),
      ...paddingSize(
        'var(--epods--tag-action-padding-horizontal)',
        'var(--epods--tag-action-padding-left)',
        'var(--epods--tag-action-padding-horizontal)',
        'var(--epods--tag-action-padding-left)'
      ),
    };
  };

  return tagDefaultStyles({ ...props, ...defaultColors }, tagSize);
};
