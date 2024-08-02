import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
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

export const overrides = (variant, insetFocus) => {
  const selectedVariantStyles = variant === 'secondary' ? secondaryStyles : mainStyles;

  return {
    Root: {
      style: {
        ...rootStyles,
        ...selectedVariantStyles.root,
      },
    },
    ControlContainer: {
      style: {
        ...containerStyles(insetFocus),
        ...selectedVariantStyles.container,
      },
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
        overrides: {
          Body: {
            style: {
              ...popoverBodyStyles,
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
        ...dropdownContainerStyles,
        ...selectedVariantStyles.dropdownContainer,
      },
    },
    DropdownListItem: {
      style: {
        ...dropdownListItemStyles,
        ...selectedVariantStyles.dropdownListItem,
      },
    },
  };
};
