import { DropdownProps } from './types';
import {
  rootFocusRing,
  dropdownStyles,
  optionRightPadding,
  optionTopPadding,
  optionBottomPadding,
  optionLeftPadding,
} from './styles';
import {
  borderWidth,
  borderColor,
  borderStyle,
  borderRadius,
  marginSize,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';

export const overrides = (props: DropdownProps): any => {
  const { error, size = 'regular', listType = 'simple' } = props;

  console.log('props in overrides', props);

  return {
    Root: {
      style: ({ $isFocused }) => {
        return { ...rootFocusRing(error, $isFocused) };
      },
    },
    Dropdown: {
      style: {
        ...dropdownStyles,
      },
    },
    OptionContent: {
      style: ({ $selected, $isHighlighted, $disabled }: any) => {
        return {
          fontSize: 'var(--epods--font-size-c5s)',
          ...marginSize('0', '0', '0', '0'),
          fontWeight: 400,
          display: 'flex',
          gap: 'var(--epods--space-inset-xxxs)',
          alignItems: 'center',
          fontFamily: $selected ? 'var(--epods--font-base-semibold)' : 'var(--epods--font-base)',
          ...($selected && {
            color: 'var(--epods--dropdown-popover-option-color-selected)',
          }),
          ...borderWidth('var(--epods--border-width)'),
          ...borderStyle('solid'),
          ...borderColor($isHighlighted ? 'var(--epods--dropdown-popover-option-active-border-color)' : 'transparent'),
          ...borderRadius('var(--epods--border-radius-sm)'),
          ...($isHighlighted && { backgroundColor: '#E5EFFA' }),
          cursor: $disabled ? 'default' : 'pointer',
          paddingTop: $disabled ? '0px' : listType === 'icons' ? '12px' : optionTopPadding[size],
          paddingRight: $disabled ? '10px' : listType === 'icons' ? '16px' : optionRightPadding[size],
          paddingBottom: $disabled ? '0px' : listType === 'icons' ? '13px' : optionBottomPadding[size],
          paddingLeft: $disabled ? '10px' : listType === 'icons' ? '10px' : optionLeftPadding[size],
        };
      },
      props: {
        'data-epo': 'epo-corporate-dropdown-option-content',
      },
    },
    DropdownListItem: {
      style: () => {
        return {
          backgroundColor: 'var(--epods--color-bg-third-elevation)',
        };
      },
    },
  };
};
