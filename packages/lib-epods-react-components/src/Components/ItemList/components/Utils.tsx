import React, { useState } from 'react';

export const useSelectHandler = (customConfig = {}) => {

    let config = {
        ...{
            isMulti: false,
            deselect: false
        },
        ...customConfig
    }
    const [selectedOption, setSelectedOption] = useState<string[]>([]);

    const onClickHandler = (id) => {
        if (config.isMulti) {
            if (id.constructor.name == "Array") {
                const index = selectedOption.indexOf(id[id.length-1]);
                if (index > -1) {
                    selectedOption.splice(index, 1);
                    setSelectedOption([...selectedOption])
                } else {
                    setSelectedOption([...id])
                }
            } else {
                const index = selectedOption.indexOf(id);
                if (index > -1) {
                    selectedOption.splice(index, 1);
                    setSelectedOption([...selectedOption])
                } else {
                    setSelectedOption([...selectedOption, id])
                }
            }
        } else {
            if (config.deselect) {
                if (id.constructor.name == "Array") {
                    //setSelectedOption(id)
                } else {
                    const index = selectedOption.indexOf(id);
                    if (index > -1) {
                        selectedOption.splice(index, 1);
                        setSelectedOption([...selectedOption])
                    } else {
                        setSelectedOption([id])
                    }
                }
            } else {
                if (id.constructor.name == "Array") {
                    setSelectedOption(id)
                } else {
                    setSelectedOption([id])
                }
            }
        }
    }

    const getAttribute = (path, items, attr) => {
        let item: any = {}
        let _items = items
        path.forEach(element => {
            item = _items.find((el) => el.id == element) //_items[element]
            if (item && item.subitems) {
                _items = item.subitems
            }
        });
        return item[attr]
    }

    return {
        selectedOption,
        setSelectedOption,
        onClickHandler,
        getAttribute
    }
}