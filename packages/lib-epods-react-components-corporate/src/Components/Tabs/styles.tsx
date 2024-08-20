import {
  borderRadius,
  borderWidth,
  marginSize,
  paddingSize,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { ChipTabProps } from '../Tab/types';

const OUTLINE_THEMES = ['outline', 'outline-indigo', 'outline-cyan', 'outline-blue-grey'];

const getDisabledBackgroundColor = (theme: string): string =>
  OUTLINE_THEMES.includes(theme)
    ? 'var(--epods--color-bg-tag-outline-disabled)'
    : 'var(--epods--color-bg-tag-disabled)';

const tagDefaultStyles = (
  { theme = 'blue-grey', disabled, customColor, hoverColor, activeColor }: ChipTabProps,
  size: string,
  selected?: boolean
) => {
  const backgroundColor = disabled
    ? getDisabledBackgroundColor(theme)
    : customColor || (selected ? 'var(--epods--tabs-chip-bg-active)' : 'var(--epods--tabs-chip-bg-color)');

  const hoverBgColor = disabled ? getDisabledBackgroundColor(theme) : hoverColor || 'var(--epods--tabs-chip-bg-hover)';

  const activeBgColor = disabled
    ? getDisabledBackgroundColor(theme)
    : activeColor || 'var(--epods--tabs-chip-bg-active)';

  console.log('disabled?', disabled);

  return {
    ...borderRadius('var(--epods--border-radius-tag)'),
    ...borderWidth('0px'),
    height: size === 'default' ? 'var(--epods--tag-default-height)' : 'var(--epods--tag-compact-height)',
    backgroundColor,
    ':hover': {
      boxShadow: 'none',
      backgroundColor: hoverBgColor,
    },
    ':active': {
      boxShadow: 'none',
      backgroundColor: activeBgColor,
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

export const chipsStyles = (props: ChipTabProps, selected?: boolean) => {
  const {
    hoverColor,
    activeColor,
    actionHoverColor,
    actionActiveColor,
    actionIconColor,
    customColor,
    textColor,
    tagSize = 'default',
  } = props;

  const computedProps: ChipTabProps = {
    ...props,
    customColor,
    textColor,
    actionIconColor: actionIconColor || textColor,
    hoverColor: hoverColor || actionHoverColor,
    activeColor: activeColor || actionActiveColor,
  };

  return tagDefaultStyles(computedProps, tagSize, selected);
};
