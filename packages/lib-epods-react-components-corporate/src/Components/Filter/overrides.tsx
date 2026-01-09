import { MenuOverrides } from 'baseui/menu/types';
import React, { SyntheticEvent } from 'react';
import { ItemLabel } from './components/ItemLabel';
import { SubItemLabel } from './components/SubItemLabel';
import { listItemStyle, listUlStyle, popoverBodyStyle, popoverInnerStyle } from './styles';
import { CheckboxItem, FilterProps, MultiLevelFilterProps } from './types';

export const popoverOverrides = {
  Body: {
    style: popoverBodyStyle,
  },
  Inner: {
    style: popoverInnerStyle,
  },
};

export const checkboxOverrides = (handleCheckbox?: (e: React.KeyboardEvent | SyntheticEvent) => void) => ({
  Root: {
    style: {
      paddingBottom: '0 !important',
      paddingTop: '0 !important',
    },
    props: {
      onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          handleCheckbox?.(e);
        }
      },
    },
  },
  Label: {
    props: {
      onClick: (e: SyntheticEvent) => {
        e.preventDefault();
        handleCheckbox?.(e);
      },
    },
  },
});

export const listOverrides = ({
  type,
  onItemSelect,
  parentCheckboxHandler,
  lastKeyPressed,
  setLastKeyPressed,
  checkboxOverrides,
}: Pick<FilterProps, 'type' | 'checkboxOverrides'> & {
  onItemSelect: ((item: any) => void) | undefined;
  lastKeyPressed: string | null;
  setLastKeyPressed: React.Dispatch<React.SetStateAction<string | null>>;
} & Pick<MultiLevelFilterProps, 'parentCheckboxHandler'>): MenuOverrides => ({
  Option: {
    props: {
      getItemLabel: ({ isHighlighted, ...item }) => {
        const { label, subItems } = item;
        if (subItems) {
          return (
            <SubItemLabel
              isHighlighted={isHighlighted}
              item={item as CheckboxItem}
              onItemSelect={onItemSelect}
              parentCheckboxHandler={parentCheckboxHandler}
              lastKeyPressed={lastKeyPressed}
              setLastKeyPressed={setLastKeyPressed}
              checkboxOverrides={checkboxOverrides}
            />
          );
        }
        return (
          <ItemLabel
            item={item}
            type={type}
            onItemSelect={onItemSelect}
            isHighlighted={isHighlighted}
            lastKeyPressed={lastKeyPressed}
            setLastKeyPressed={setLastKeyPressed}
            checkboxOverrides={checkboxOverrides}
          >
            {label}
          </ItemLabel>
        );
      },
      overrides: {
        ListItem: {
          style: (props) => {
            const {
              children: { props: itemProps },
              $isHighlighted,
            } = props;

            const hasSubItems = !!itemProps.children.props?.item?.subItems;

            return listItemStyle({ $isHighlighted, hasSubItems, type });
          },
        },
      },
    },
  },
  List: {
    style: listUlStyle,
    props: {
      tabIndex: -1,
      // Disable default BaseWeb blur functionality to untrap focus.
      onBlur: () => {},
    },
  },
});
