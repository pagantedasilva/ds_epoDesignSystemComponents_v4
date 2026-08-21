import { useState } from 'react';

export const useSelectHandler = (customConfig = {}) => {
  let config = {
    ...{
      isMulti: false,
      deselect: false,
    },
    ...customConfig,
  };
  const [selectedOption, setSelectedOption] = useState<string[]>([]);

  const handleMultiSelect = (id, callback) => {
    if (id.constructor.name == 'Array') {
      const index = selectedOption.indexOf(id[id.length - 1]);
      if (index > -1) {
        selectedOption.splice(index, 1);
        setSelectedOption([...selectedOption]);
        callback?.([...selectedOption]);
      } else {
        setSelectedOption([...id]);
        callback?.([...id]);
      }
      // Single options
    } else {
      const index = selectedOption.indexOf(id);
      if (index > -1) {
        selectedOption.splice(index, 1);
        setSelectedOption([...selectedOption]);
        callback?.([...selectedOption]);
      } else {
        setSelectedOption([...selectedOption, id]);
        callback?.([...selectedOption, id]);
      }
    }
  };

  const handleSingleSelect = (id, callback) => {
    if (config.deselect) {
      if (id.constructor.name == 'Array') {
        //setSelectedOption(id)
      } else {
        const index = selectedOption.indexOf(id);
        if (index > -1) {
          selectedOption.splice(index, 1);
          setSelectedOption([...selectedOption]);
          callback?.([...selectedOption]);
        } else {
          setSelectedOption([id]);
          callback?.([id]);
        }
      }
    } else {
      setSelectedOption(id.constructor.name === 'Array' ? id : [id]);
      callback?.([id]);
    }
  };

  const onClickHandler = (id, callback?: any) => {
    // codition for multi select
    if (config.isMulti) {
      // Nested options
      handleMultiSelect(id, callback);
    } else {
      // condition for single select
      handleSingleSelect(id, callback);
    }
  };

  const getAttribute = (path, items, attr) => {
    let item: any = {};
    let _items = items;
    path.forEach((element) => {
      item = _items.find((el) => el.id == element);
      if (item?.subitems) {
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
