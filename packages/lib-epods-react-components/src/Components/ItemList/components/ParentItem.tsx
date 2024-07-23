import React, { useState } from 'react';
import { Popover } from '../../Popover/index';
import { ItemWrapper, MainButtonOption } from './DeclarativeView';
import useOnClickOutside from '../../../Utilities/hooks/useOnClickOutside';

export const ParentItem = ({ item, id, label, disabled, actions, subitems, mainButtonProps, index, parent, icon, iconSize, size, ...rest }: any) => {
    const splitSubitemsRef = React.useRef<any>(null);
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);

    const { ref } = useOnClickOutside(() => {
        setIsPopoverOpen(false)
    })

    const { onKeyDown, ...restMainButtonProps } = mainButtonProps    
	const ARROW_RIGHT = 39;

    /* 
	const ariaSelected = selected ? {"aria-selected": "true"} : {}
	const ariaDisabled = disabled ? {"aria-disabled": "true"} : {} */

    return (
        <div ref={ref}>
            <div>
                <ItemWrapper
                    key={id}
                    {...rest}
                    id={id}
                    className="d-flex align-items-center"
                    size={size}
                >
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
                        <MainButtonOption
                            disabled={disabled}
                            /* childItems={item.subitems} */
                            icon={icon}
                            iconSize={iconSize}
                            size={size}
                            isSelected={rest.selected}
                            {...restMainButtonProps}
                            aria-expanded={isPopoverOpen ? "true" : "false"}
                            aria-haspopup="true"
                            onKeyDown={(e) => {
                                onKeyDown(e)
                                if (e.keyCode == ARROW_RIGHT) {
                                    setIsPopoverOpen(true)
                                }                                
                            }}
                            iconAfter="navigate_next"
                        >
                            {label}
                        </MainButtonOption>
                    </Popover>
                </ItemWrapper>
            </div>
            <span ref={splitSubitemsRef}></span>
        </div>
    )
}