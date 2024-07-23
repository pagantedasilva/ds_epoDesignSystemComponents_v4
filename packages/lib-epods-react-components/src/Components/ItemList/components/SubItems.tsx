import React from 'react';

import { useSimpleFocusManager } from '../../../Lib/SimpleFocusManager';
import { Item } from "./Item";
import { useSelectHandler } from './Utils';

export const SubList = ({ onSelect, items, path, selectedPath = [], isMulti, ...rest }: any) => {
    const { handleKeyDown, setupParent, parentRef } = useSimpleFocusManager({
        xaxisarrows: false,
        itemFlag: "data-kb-key2",
        listManagement: true,
        quickNextAndPrevious: false,
    })
    const selctHandlerConfig = isMulti ? {isMulti: true} : {}
    const { selectedOption, setSelectedOption, onClickHandler } = useSelectHandler(selctHandlerConfig)

    React.useEffect(() => {
        setSelectedOption(selectedPath || [])
    }, [selectedPath])

    return (
        <div {...setupParent()}  >
            {items.map((item, index) => {
                return (<Item
                    key={item.id}
                    id={item.id}
                    label={item.label}
                    actions={item.actions}
                    disabled={item.disabled}
                    icon={item.icon}
                    showCheckbox={item.showCheckbox}
                    isParent={item.isParent}
                    addSeparator={item.addSeparator}
                    selected={selectedOption.find((s) => s == item.id)}
                    isSubitem={true}
                    selectedPath={item.selectedPath}
                    mainButtonProps={{
                        onClick: () => {
                            onSelect && onSelect([path, item.id], item.id)
                        },
                        onKeyDown: (e) => { 
                            handleKeyDown(e, index, items.length) 
                        },
                        'data-kb-key2': index
                    }}
                    subitems={item.subitems && <SubList
                        onSelect={(subitem, clickedItem) => {
                            onSelect && onSelect([path, ...subitem], clickedItem)
                        }}
                        parentSelected={selectedOption.find((s) => s == item.id)}
                        items={item.subitems}
                        path={item.id}
                        selectedPath={selectedOption}                        
                    />}
                />)
            })}
        </div>)
}