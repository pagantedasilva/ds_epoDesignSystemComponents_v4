import React from 'react';
import { useStyletron } from '../../../Themes';
import { DropdownButton } from '../../Dropdown-button';
import { dropdownItem, dropdownItemContainer } from './styles';

const ToggleDropdownButton = ({
  theme = 'tertiary',
  size = 'compact',
  shape,
  className,
  itemProps,
  popoverPlacement = 'auto',
  ignoreBoundary = true,
  mountNode,
  popoverOverrides,
  ...props
}: any) => {
  const [css] = useStyletron();

  const isObject = (a) => {
    return !!a && a.constructor === Object;
  };

  const isArray = (a) => {
    return !!a && a.constructor === Array;
  };

  return (
    <DropdownButton
      icon="more_horiz"
      iconChevron={false}
      theme={theme}
      shape={shape}
      size={size}
      popoverPlacement={popoverPlacement}
      className={className ? className + ' priority-dropdown' : 'priority-dropdown'}
      styleListContainer={{ width: '300px' }}
      ignoreBoundary={ignoreBoundary}
      popoverMountNode={mountNode}
      popoverOverrides={popoverOverrides}
      nestedComponent={
        <ul className={`dropdown-item-container bg p-xs w-auto ${css(dropdownItemContainer())}`}>
          {props.children?.map((item: any, i: any) => {
            let newElement = item;

            if (itemProps) {
              let _itemProps;
              if (isObject(itemProps)) {
                _itemProps = itemProps;
              }
              if (isArray(itemProps)) {
                _itemProps = itemProps[i];
              }

              newElement = React.cloneElement(item, _itemProps);
            }

            return (
              <li
                className={`dropdown-item ${css(dropdownItem())}`}
                key={item?.key ?? `dropdown-item-${i}`}
                style={{
                  marginLeft: 'var(--epods--space-inset-s)',
                  marginRight: 'var(--epods--space-inset-s)',
                }}
              >
                {newElement}
              </li>
            );
          })}
        </ul>
      }
    />
  );
};

export default ToggleDropdownButton;
