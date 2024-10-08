import { DropdownProps } from './types';
import { rootFocusRing, dropdownStyles, getOptionContentStyling } from './styles';

export const overrides = (props: DropdownProps): any => {
  const { error, size = 'regular', listType = 'simple' } = props;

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
      style: ({ $selected, $isHighlighted, $disabled }: any) =>
        getOptionContentStyling({ $selected, $isHighlighted, $disabled, listType, size }),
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
