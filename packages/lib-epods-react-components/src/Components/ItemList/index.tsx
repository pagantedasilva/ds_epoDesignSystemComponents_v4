import React, { useCallback, useState } from 'react';
import { useStyletron } from '../../Themes';
import * as meta from '../../meta-data.json';
import { BasicItem } from './ItemView';
import {
  containerStyle,
  utilEnhancerStyle,
  customLayoutStyle,
  mainButtonStyle,
  splitButtonStyle,
  utilClassName,
  basicItemOptionStyle,
} from './styles';

import { MIcon, NoIcon } from '../Icon';
import { Button } from '../Button';
import { StatefulPopover } from '../Popover';

const Lista = ({ items, selectType }) => {
  const [selectedOption, setSelectedOption] = useState<string[]>([]);
  const [css] = useStyletron();
  let disabledCount = 0;
  let disabledCountIteration = 0;
  items.forEach((element) => {
    if (element.disabled) {
      disabledCount = disabledCount + 1;
    }
  });

  const toggleItem = useCallback((id) => {
    if (selectType == 'checkbox') {
      setSelectedOption((current) => {
        if (current.find((s) => s == id)) {
          for (var i = current.length - 1; i >= 0; i--) {
            if (current[i] == id) {
              current.splice(i, 1);
            }
          }
        } else {
          current.push(id);
        }
        return current;
      });
    } else if (selectType == 'radio') {
      setSelectedOption([id]);
    } else {
    }
  }, []);

  return (
    <ul className={css({ padding: 0, margin: 0, listStyle: 'none' })} data-epo={`epo-item-list`}>
      {items.map((item, index) => {
        if (item.disabled) {
          disabledCountIteration = disabledCountIteration + 1;
        }
        return (
          <BasicItem
            key={item.id}
            {...item}
            onToggle={toggleItem}
            selected={selectedOption.find((s) => s == item.id)}
            data-key={index - disabledCountIteration}
            data-disabledcount={disabledCount}
          />
        );
      })}
    </ul>
  );
};

export const ButtonLists = ({ items, selectType }: any) => {
  const [myitems, setItems] = useState(items);

  return <Lista items={myitems} selectType={selectType} />;
};

export { Item } from './components/Item';
export { ChildItem } from './components/ChildItem';
export { ParentItem } from './components/ParentItem';
export { SubList } from './components/SubItems';
export { useSelectHandler } from './components/Utils';
export { GroupItem } from './components/GroupItem';
export { ItemWrapper } from './components/DeclarativeView';
export { MainButtonOption } from './components/DeclarativeView';
export { SecondaryActions } from './components/DeclarativeView';
