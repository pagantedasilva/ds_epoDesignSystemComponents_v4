import { TimePickerProps } from './types';
import {
  marginSize,
  paddingSize,
  borderRadius,
  borderWidth,
  borderColor,
  borderStyle,
} from '../../Utilities/utils/Theming';
import { dropdownStatusStyle, inputSizesStyle, optionContentStyle, rootStyle } from '../Select/styles';

export const inputIconColor = (isDisabled?: boolean) =>
  isDisabled ? 'var(--epods--select-chevron-color-disabled)' : 'var(--epods--select-chevron-color)';

export const timePickerStyles = ({
  size = 'default' as NonNullable<TimePickerProps['size']>,
  disabled,
  maxDropdownHeight,
  positive,
}) => ({
  rootStyles: rootStyle(),
  controlContainerStyles: ({ $error, $isFocused, $disabled, $isOpen }) => ({
    ...dropdownStatusStyle($error, !!positive, $isFocused && $isOpen, $disabled, false),
    cursor: 'pointer',
  }),
  valueContainerStyles: {
    minHeight: 'var(--epods--dropdown-' + size + '-height)',
    alignContent: 'center',
    paddingTop: 'var(--epods--select-value-container-padding-top)',
    paddingBottom: 'var(--epods--select-value-container-padding-bottom)',
    paddingLeft: 'var(--epods--dropdown-padding-sides)',
    color: 'var(--epods--select-base-color)',
    fontSize: {
      compact: 'var(--epods--dropdown-compact-font-size)',
      large: 'var(--epods--dropdown-large-font-size)',
      mini: 'var(--epods--dropdown-mini-font-size)',
      default: 'var(--epods--dropdown-default-font-size)',
    }[size],
  },
  singleValueStyles: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'var(--epods--select-base-color)',
  },
  inputStyles: inputSizesStyle({ size }),
  placeholderStyles: {
    ...inputSizesStyle({ size }),
    color: disabled ? 'var(--epods--select-placeholder-color)' : 'var(--epods--select-placeholder-color-disabled)',
  },
  dropdownStyles: {
    ...paddingSize('0', '0', '0', '0'),
    boxShadow: 'none',
    ...(maxDropdownHeight && { maxHeight: maxDropdownHeight }),
    ':focus': { outline: '0' },
    width: '100%',
    boxSizing: 'border-box',
  },
  dropdownContainerStyles: {
    boxShadow: 'none',
    backgroundColor: 'var(--epods--select-popover-background-color)',
    width: '100%',
    boxSizing: 'border-box',
  },
  dropdownListItemStyles: ({ isHovered, isSelected }) => ({
    ...marginSize('0', '0', '0', '0'),
    ...paddingSize(
      'var(--epods--select-listitem-padding-top)',
      'var(--epods--select-listitem-padding-right)',
      'var(--epods--select-listitem-padding-bottom)',
      'var(--epods--select-listitem-padding-left)'
    ),
    ...borderRadius('var(--epods--select-listitem-border-radius)'),
    ...borderWidth('1px'),
    ...borderStyle('solid'),
    fontSize: 'var(--epods--select-listitem-font-size)',
    color: 'var(--epods--select-base-color)',
    backgroundColor: isSelected
      ? 'var(--epods--select-listitem-background-color-active)'
      : 'var(--epods--select-listitem-background-color)',
    ...(isHovered ? borderColor('var(--epods--select-listitem-border-active)') : borderColor('transparent')),
  }),
  optionContentStyles: ({ $disabled, $selected, $isHighlighted, props }) => ({
    ...optionContentStyle($selected, $isHighlighted, props),
    minHeight: 'var(--epods--dropdown-popover-option-regular-height)',
    ...borderWidth('0'),
    ...borderColor('transparent'),
    fontFamily: 'var(--epods--select-option-content-font-family)',
    backgroundColor: undefined,
    cursor: $disabled ? 'default' : 'pointer',
    fontWeight: $selected
      ? 'var(--epods--select-option-content-font-weight-selected)'
      : 'var(--epods--select-option-content-font-weight-regular)',
    ...marginSize('0', '0', '0', '0'),
  }),
});
