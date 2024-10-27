import { StyleObject } from 'src/Themes';
import { borderColor, borderRadius, marginSize, paddingSize } from '../../Utilities/utils/Theming';

export const borderRadiusContainer = {
  borderTopLeftRadius: 'var(--epods--border-radius)',
  borderTopRightRadius: 'var(--epods--border-radius)',
  borderBottomRightRadius: 'var(--epods--border-radius)',
  borderBottomLeftRadius: 'var(--epods--border-radius)',
};

export const containerMaxWithBySize = (size) => {
  const containerSizes = {
    mini: 'var(--epods--file-number-input-container-mini-size)',
    compact: 'var(--epods--file-number-input-container-compact-size)',
    default: 'var(--epods--file-number-input-container-default-size)',
  };

  return containerSizes[size];
};

export const popoverStylesBySize = (size) => {
  const popoverSizes = {
    mini: 'var(--epods--file-number-input-popover-width-mini-size)',
    compact: 'var(--epods--file-number-input-popover-width-compact-size)',
    default: 'var(--epods--file-number-input-popover-width-default-size)',
  };

  return popoverSizes[size];
};

export const iconSize = (size) => {
  const iconSizes = {
    mini: 'small',
    compact: 'small',
    default: 'small',
  };
  return iconSizes[size];
};

export const cssStyleBySize = (size) => {
  const typographyStyles = {
    mini: {
      fontSize: 'var(--epods--font-size-c6)',
      lineHeight: 'var(--epods--line-height-h6)',
      marginTop: 'var(--epods--space-inset-xxs)',
    },
    compact: {
      fontSize: 'var(--epods--font-size-c5)',
      lineHeight: 'var(--epods--line-height-h5)',
      marginTop: 'var(--epods--space-inset-xxs)',
    },
    default: {
      fontSize: 'var(--epods--font-size-p)',
      lineHeight: 'var(--epods--line-height-h4)',
      marginTop: 'var(--epods--space-inset-xxs)',
    },
  };

  return typographyStyles[size];
};

export const itemFileNumberInputStyling = {
  fontWeight: '100',
  ...borderRadius('var(--epods--border-radius)'),
  ':hover': {
    outline: '1px solid var(--epods--color-border-active)',
    outlineOffset: '-1px',
  },
  ...marginSize('0', '0px', '5px', '0px'),
  ...paddingSize(
    '0',
    'var(--epods--dropdown-popover-option-padding-h)',
    '0',
    'var(--epods--dropdown-popover-option-padding-h)'
  ),
};

export const getInputStyle = (isHoverActive): StyleObject => {
  return {
    borderTopRightRadius: '0px',
    borderBottomRightRadius: '0px',
    borderRight: 'none',
    borderTopColor: isHoverActive ? 'var(--epods--color-border-active)' : 'var(--epods--color-border)',
    borderTopStyle: 'solid',
    borderTopWidth: '1px',
    borderLeftColor: isHoverActive ? 'var(--epods--color-border-active)' : 'var(--epods--color-border)',
    borderLeftStyle: 'solid',
    borderLeftWidth: '1px',
    borderBottomColor: isHoverActive ? 'var(--epods--color-border-active)' : 'var(--epods--color-border)',
    borderBottpmStyle: 'solid',
    borderBottomWidth: '1px',
    ':hover': {
      ...borderColor('var(--epods--color-border-active)'),
    },
    width: '100%',
  };
};

export const getBaseButtonStyle = (isHoverActive): StyleObject => {
  return {
    borderColor: isHoverActive ? 'var(--epods--color-border-active)' : 'var(--epods--color-border)',
    ':focus': {
      outline: 'none',
      boxShadow: 'none',
    },
  };
};

export const getLisItemStyle = ({ size, index, highlightedIndex }): StyleObject => {
  return {
    backgroundColor: highlightedIndex === index ? 'var(--epods--color-bg-active)' : 'transparent',
    ...cssStyleBySize(size),
    ...itemFileNumberInputStyling,
    cursor: 'pointer',
    outline: '1px solid transparent',
    outlineOffset: '-1px',
  };
};
