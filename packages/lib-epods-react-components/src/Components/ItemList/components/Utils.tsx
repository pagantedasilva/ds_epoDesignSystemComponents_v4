import React, { useState } from 'react';

export const useSelectHandler = (customConfig = {}) => {
  let config = {
    ...{
      isMulti: false,
      deselect: false,
    },
    ...customConfig,
  };
  const [selectedOption, setSelectedOption] = useState<string[]>([]);

  const onClickHandler = (id, callback?: any) => {
    // codition for multi select
    if (config.isMulti) {
      // Nested options
      if (id.constructor.name == 'Array') {
        const index = selectedOption.indexOf(id[id.length - 1]);
        if (index > -1) {
          selectedOption.splice(index, 1);
          setSelectedOption([...selectedOption]);
          callback && callback([...selectedOption]);
        } else {
          setSelectedOption([...id]);
          callback && callback([...id]);
        }
        // Single options
      } else {
        const index = selectedOption.indexOf(id);
        if (index > -1) {
          selectedOption.splice(index, 1);
          setSelectedOption([...selectedOption]);
          callback && callback([...selectedOption]);
        } else {
          setSelectedOption([...selectedOption, id]);
          callback && callback([...selectedOption, id]);
        }
      }
    } else {
      // condition for single select
      if (config.deselect) {
        if (id.constructor.name == 'Array') {
          //setSelectedOption(id)
        } else {
          const index = selectedOption.indexOf(id);
          if (index > -1) {
            selectedOption.splice(index, 1);
            setSelectedOption([...selectedOption]);
            callback && callback([...selectedOption]);
          } else {
            setSelectedOption([id]);
            callback && callback([id]);
          }
        }
      } else {
        if (id.constructor.name == 'Array') {
          setSelectedOption(id);
          callback && callback([id]);
        } else {
          setSelectedOption([id]);
          callback && callback([id]);
        }
      }
    }
  };

  const getAttribute = (path, items, attr) => {
    let item: any = {};
    let _items = items;
    path.forEach((element) => {
      item = _items.find((el) => el.id == element); //_items[element]
      if (item && item.subitems) {
        _items = item.subitems;
      }
    });
    return item[attr];
  };

  return {
    selectedOption,
    setSelectedOption,
    onClickHandler,
    getAttribute,
  };
};
