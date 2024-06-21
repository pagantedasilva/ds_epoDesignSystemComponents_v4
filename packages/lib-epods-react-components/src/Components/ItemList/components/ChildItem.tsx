import React, { useState } from 'react';

import { Button } from '../../Button/index';
import { Popover } from '../../Popover/index';
import { ItemWrapper, MainButtonOption, SecondaryActions } from './DeclarativeView';
import { splitButtonStyle } from '../../ItemList/styles';
import useOnClickOutside from '../../../Utilities/hooks/useOnClickOutside';
import { useSimpleFocusManager } from '../../../Lib/SimpleFocusManager';

export const ChildItem = ({ item, id, label, disabled, actions, customActions, subitems, mainButtonProps = {}, index, parent, icon, iconSize, showCheckbox, signal, size, selectedPath, showActionsOnSelect, showActionsOnFocus, showActionsOnHover, customItem, ...rest }: any) => {
    const { handleKeyDown, setupParent, parentRef, focusFirst } = useSimpleFocusManager({
        inputControler: false,
        listManagement: false,
        quickNextAndPrevious: true,
        //nested: { index, parent } // TEST DO NOT REMOVE for managing the parent of the parent
    })

    const handleKeyDownItem = (e) => {
        if (e.keyCode === 38 || e.keyCode === 40) {
            e.stopPropagation()
            e.preventDefault();
            focusFirst()
        }
    }

    const splitSubitemsRef = React.useRef<any>(null);
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [isHighlited, setIsHighlighted] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const { ref } = useOnClickOutside(() => {
        setIsPopoverOpen(false)
    })

    const { onKeyDown, ...restMainButtonProps } = mainButtonProps

    let manageFocusIn = showActionsOnFocus
    ? {
        onFocus: () => {setIsHighlighted(true)},
        onBlur: () => {setIsHighlighted(false); setIsHovered(false)}
    }
    : {}

    let manageHoverIn = showActionsOnHover
    ? {
        onMouseEnter: () => {setIsHovered(true)},
        onMouseLeave: isHighlited ? () => {} : () => {setIsHovered(false)}
    }
    : {}

    const showCondition = (haveItems) => {
        if (haveItems) {
            if (showActionsOnSelect && rest.selected) {
                return true
            } else if (showActionsOnSelect && !rest.selected) {
                if (showActionsOnFocus || showActionsOnHover) {
                    return isHighlited || isHovered
                } else {
                    return false
                }
            } else {
                if (showActionsOnFocus || showActionsOnHover) {
                    return isHighlited || isHovered
                } else {
                    return true
                }
            }
        }
    }

    return (
        <div ref={ref}>
            <div ref={parentRef} {...manageFocusIn} {...manageHoverIn}>
                <ItemWrapper
                    key={id} /* {...item} */
                    {...rest}
                    id={id}
                    onKeyDown={(e) => { handleKeyDown(e) }}
                    className="d-flex align-items-center"
                    size={size}
                    selectedPath={selectedPath}
                    data-hightlighted={isHighlited.toString}
                >
                    {customItem
                    ? customItem
                    : <MainButtonOption
                        disabled={disabled}
                        /* childItems={item.subitems} */
                        icon={icon}
                        signal={signal}
                        size={size}
                        iconSize={iconSize}
                        /* selectedPath={selectedPath} */
                        {...mainButtonProps}
                        showCheckbox={showCheckbox}
                        isSelected={rest.selected}
                        {...restMainButtonProps}
                        onKeyDown={(e) => {
                            onKeyDown(e)
                        }}
                    >
                        {label}
                    </MainButtonOption>}
                    <SecondaryActions>
                        {showCondition(customActions) && customActions}
                        {showCondition(actions) && actions.map((action, index) => {
                            const { className = "", onClick, icon, ...restActions } = action
                            return (<Button
                                key={index}
                                size="mini"
                                theme="tertiary"
                                focusInset
                                className={`${className} mr-xs force-square-height-based`}
                                onKeyDown={handleKeyDownItem}
                                onClick={action.onClick}
                                iconBefore={action.icon}
                                {...restActions}
                            />)
                        })}
                        {subitems &&
                            <Popover focusLock renderAll autoFocus inverted placement="right"
                                mountNode={splitSubitemsRef.current}
                                content={<>{subitems}</>}
                                ignoreBoundary
                                isOpen={isPopoverOpen}
                                onEsc={() => {
                                    setIsPopoverOpen(false);
                                }}
                                onClick={e => {
                                    setIsPopoverOpen(prev => {
                                        return !prev;
                                    });
                                }}
                            >
                                <Button
                                    onKeyDown={handleKeyDownItem}
                                    arial-label="Open submenu"
                                    aria-expanded={isPopoverOpen ? "true" : "false"}
                                    aria-haspopup="true"
                                    size="mini"
                                    theme="tertiary-phantom"
                                    iconBefore='navigate_next'
                                    isSelected={isPopoverOpen}
                                    overrides={{
                                        BaseButton: {
                                            style: splitButtonStyle
                                        }
                                    }} />
                            </Popover>}
                    </SecondaryActions>
                </ItemWrapper>
            </div>
            <span ref={splitSubitemsRef}></span>
        </div>
    )
}