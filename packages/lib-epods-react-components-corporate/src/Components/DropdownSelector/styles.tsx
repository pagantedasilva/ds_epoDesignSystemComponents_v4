import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  paddingSize,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'src/Themes';
import { focusRing } from '../../../src/Themes/base/focusRing';

export const focusElementStyles: StyleObject = {
  ':focus-within': {
    outline: 'none',
    boxShadow: '0 0 0 4px #00D3FF66, #00D3FF66 0 0 0 2px',
  },
};

export const insetFocusElementStyles: StyleObject = {
  ':focus-within': {
    outline: 'none',
    boxShadow: 'inset 0 0 0 2px #00D3FF66, inset #00D3FF66 0 0 0 4px',
  },
};

export const rootStyles: StyleObject = {
  height: '100%',
};

export const containerStyles = (insetFocus: boolean): StyleObject => {
  return {
    borderTopWidth: '0',
    borderRightWidth: '0',
    borderBottomWidth: '0',
    borderLeftWidth: '0',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--epods--space-inset-xxs)',
    ...paddingSize('5px', '6px', '5px', '6px'),
  };
};

export const selectedTextStyles: StyleObject = {
  lineHeight: 'var(--epods--line-height-c5s)',
};

export const selectedContainerStyles: StyleObject = {
  fontFamily: 'var(--epods--font-base-semibold)',
  fontSize: 'var(--epods--font-size-c5s)',
  lineHeight: 'var(--epods--line-height-c5s)',
  ...paddingSize('0', '0', '0', '0'),
};

export const popoverBodyStyles = (isCommon: boolean): Omit<StyleObject, 'borderBottom'> => ({
  marginTop: '4px',

  minWidth: 'fit-content',
  ...(isCommon && {
    backgroundColor: 'var(--epods--color-corporate-neutral-white)',
    boxShadow: 'var(--epods--dropdown-popover-box-shadow)',
    ...borderWidth('var(--epods--border-width)'),
    ...borderStyle('solid'),
    ...borderColor('var(--epods--color-corporate-cool-grey-73)'),
    ...borderRadius('var(--epods--border-radius)'),
  }),
});

export const popoverInnerStyles: StyleObject = {
  ...borderRadius('var(--epods--border-radius)'),
};

export const dropdownContainerStyles = (isCommon: boolean): StyleObject => ({
  width: '100%',
  border: '1px var(--epods--color-corporate-cool-grey-87)',
  ...borderRadius('var(--epods--border-radius)'),
  gap: '3px',
  display: 'flex',
  flexFlow: 'column',
  ...(isCommon && {
    boxShadow: 'none !important',
    ...paddingSize(
      'var(--epods--space-inset-xxs)',
      'var(--epods--space-inset-xxs)',
      'var(--epods--space-inset-xxs)',
      'var(--epods--space-inset-xxs)'
    ),
    gap: 'var(--epods--space-inset-xxs)',
  }),
});

export const dropdownListItemStyles = (
  $isHighlighted: boolean,
  isSelected: boolean,
  isCommon: boolean
): StyleObject => ({
  paddingTop: '12px',
  paddingRight: '16px',
  paddingBottom: '13px',
  paddingLeft: '10px',
  color: 'var(--epods--color-corporate-cool-grey-15)',
  ...(isCommon && {
    ...borderRadius('var(--epods--border-radius-sm)'),
    ...paddingSize(
      'var(--epods--dropdown-popover-option-regular-size-padding-top)',
      'var(--epods--dropdown-popover-option-regular-size-padding-right)',
      'var(--epods--dropdown-popover-option-regular-size-padding-bottom)',
      'var(--epods--dropdown-popover-option-regular-size-padding-left)'
    ),
    ...($isHighlighted && {
      backgroundColor: 'var(--epods--list-item-bg-hover)',
      ...focusRing,
    }),
    ...(isSelected && {
      backgroundColor: 'var(--epods--list-item-bg-hover)',
    }),
  }),
});

export const labelWrapperStyles = ($selected: boolean, isCommon: boolean) => ({
  width: '100%',
  height: '100%',
  display: 'flex',
  gap: '2px',
  alignItems: 'center',
  ...($selected && { color: isCommon ? 'var(--epods--color-corporate-blue)' : 'var(--epods--color-corporate-red)' }),
});

export const labelStyles = (isSelected?: boolean, isHighlighted?: boolean): StyleObject => {
  return {
    fontSize: 'var(--epods--font-size-c5s)',
    lineHeight: 'var(--epods--line-height-c5s)',
    ...(isSelected && {
      color: 'inherit',
    }),
  };
};

export const optionValueStyles: StyleObject = {
  alignContent: 'center',
  overflowWrap: 'normal',
  marginLeft: '2px',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  lineHeight: 'var(--epods--line-height-tiny)',
  boxSizing: 'border-box',
  overflow: 'hidden',
  maxWidth: '100%',
  height: '100%',
};

export const mainStyles = {
  root: {},
  container: {
    backgroundColor: 'none',
    ':hover': {
      backgroundColor: 'var(--epods--color-corporate-cool-grey-94)',
    },
  },
  selectedText: {},
  selectedContainer: {},
  popoverBody: {},
  popoverInner: {},
  dropdownContainer: {},
  dropdownListItem: {},
};

export const secondaryStyles = {
  root: {},
  container: {
    backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
  },
  selectedText: {},
  selectedContainer: {},
  popoverBody: {},
  popoverInner: {},
  dropdownContainer: {},
  dropdownListItem: {},
};
