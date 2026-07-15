import { MenuOverrides } from 'baseui/menu';
import { TItem } from '../../../../Dropdown-button/types';
import { ListItemStyle } from '../../../../List/styles';
import { ReactElement } from 'react';

export const listOverrides = (selectedItem: TItem): MenuOverrides => {
  return {
    List: { style: { width: '150px !important', maxHeight: '210px' } },
    Option: {
      props: {
        overrides: {
          ListItem: {
            style: ({
              $selected,
              $isHighlighted,
              $disabled,
              children,
            }: {
              $selected: boolean;
              $isHighlighted: boolean;
              $disabled: boolean;
              children: ReactElement;
            }) => {
              const {
                props: { children: listItem },
              } = children ?? {};

              const isSelected = listItem?.props?.id === selectedItem?.id;

              return {
                ...ListItemStyle({ $selected, $isHighlighted, $disabled, isCustom: false, size: 'default' }),
                ...(isSelected && {
                  fontWeight: 'var(--epods--text-bold-font-weight)',
                  backgroundColor: 'var(--epods--color-bg-active)',
                }),
              };
            },
          },
        },
      },
    },
  };
};

export const checkboxOverrides = {
  Root: { style: { width: '100%', marginTop: '0' } },
  Checkmark: { style: { marginTop: '0', alignSelf: 'center' } },
};

export const popoverOverrides = {
  bodyWidth: {
    Body: { style: { width: '150px !important' } },
  },
  zeroMargin: {
    Body: { style: { marginTop: '0px !important' } },
  },
};
