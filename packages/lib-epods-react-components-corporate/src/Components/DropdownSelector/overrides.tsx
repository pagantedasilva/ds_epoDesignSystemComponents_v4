import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { SelectOverrides } from 'baseui/select/types';
import React from 'react';
import {
  containerStyles,
  dropdownContainerStyles,
  dropdownListItemStyles,
  popoverBodyStyles,
  popoverInnerStyles,
  rootStyles,
  selectedContainerStyles,
  selectedTextStyles,
  secondaryStyles,
  mainStyles,
} from './styles';
import meta from '../../meta-data.json';
import { focusRingInset } from '../../../src/Themes/base/focusRing';

export const overrides = (variant, insetFocus, placement, customContainerStyles, isCommon): SelectOverrides => {
  const selectedVariantStyles = variant === 'secondary' ? secondaryStyles : mainStyles;

  return {
    Root: {
      style: {
        ...rootStyles,
        ...selectedVariantStyles.root,
      },
    },
    ControlContainer: {
      style: ({ $isFocused, $isOpen }) => ({
        ...containerStyles(insetFocus),
        ...selectedVariantStyles.container,
        ...customContainerStyles,
        ...($isFocused && !$isOpen && focusRingInset),
      }),
    },
    SingleValue: {
      style: {
        ...selectedTextStyles,
        ...selectedVariantStyles.selectedText,
      },
    },
    ValueContainer: {
      style: {
        ...selectedContainerStyles,
        ...selectedVariantStyles.selectedContainer,
      },
    },
    IconsContainer: {
      style: {
        paddingRight: '8px',
      },
    },
    SelectArrow: {
      component: () => <MIcon icon="keyboard_arrow_down" size="24px" />,
    },
    Popover: {
      props: {
        placement,
        ignoreBoundary: true,
        overrides: {
          Body: {
            props: {
              'data-epo': `epo-dropdown-${meta.version}`,
            },
            style: {
              ...popoverBodyStyles(isCommon),
              ...selectedVariantStyles.popoverBody,
            },
          },
          Inner: {
            style: {
              ...popoverInnerStyles,
              ...selectedVariantStyles.popoverInner,
            },
          },
        },
      },
    },
    Dropdown: {
      style: {
        ...dropdownContainerStyles(isCommon),
        ...selectedVariantStyles.dropdownContainer,
      },
    },
    DropdownContainer: {
      style: {
        width: 'inherit',
      },
    },
    DropdownListItem: {
      style: ({ $isHighlighted, children }) => {
        const { props } = children;
        const isSelected = props.children.props.$selected;
        return {
          ...dropdownListItemStyles($isHighlighted, isSelected, isCommon),
          ...selectedVariantStyles.dropdownListItem,
        };
      },
    },
  };
};
