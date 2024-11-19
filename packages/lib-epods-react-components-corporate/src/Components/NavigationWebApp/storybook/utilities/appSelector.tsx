import React, { useRef } from 'react';
import { useStyletron } from '../../../../Themes';
import { NavigationItem } from '../../../NavigationItem/index';
import ReactFocusLock from 'react-focus-lock';
import { useSimpleFocusManager } from '../../../../../../lib-epods-react-components/src/Lib/SimpleFocusManager';
import { ArrowDirection, FocusManager } from '@epo/epods-react-components/lib/Lib/FocusManager';
import { backButtonStyle, columns, navigationSecondaryPanelStyles, navTopUtilitiesStyles, openCloseSecondaryPanel, utilitiesContentWrappingStyles } from '../../styles';

export const AppSelector = (args) => {
    const {
        apps,
        handleAppSelection,
        selectedApp,
        // handleBackClick, 
        // showBackButton, 
        // previousActiveItem
    } = args;

    const navigableItems = ['back', ...apps];

    const { handleKeyDown, parentRef, focusFirst } = useSimpleFocusManager({
        // const { handleKeyDown: baseHandleKeyDown, parentRef, focusFirst } = useSimpleFocusManager({ 
        xaxisarrows: false,
        onEnter: (index) => {
            const actualIndex = index - 1;
            if (index === 0) {
                // handleBackClick();
            } else {
                // handleItemClick(languages[actualIndex]);
            }
        }
    });

    React.useEffect(() => {
        if (navigableItems.length > 0) {
            focusFirst()
        }
    }, [])

    const [css]: any = useStyletron();
    return (

        <div
            ref={parentRef}
            className={css(backButtonStyle())}>
            <NavigationItem
                isCard={false}
                icon="arrow_back"
                isExpanded
                theme="secondary"
                // handleClick={handleBackClick}
                // onKeyDown={(e) => {
                //   handleKeyDown(e, 0, navigableItems.length);
                // }}
                data-kb-key={0}
            >
                Back
            </NavigationItem>
            <div className={css({ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' })}>
                {apps.map((item, index) => (
                    <NavigationItem
                        isCard={true}
                        key={index}
                        isExpanded={true}
                        icon={item.icon}
                        handleClick={() => handleAppSelection(item)}
                        onKeyDown={(e) => {
                            handleKeyDown(e, index + 1);
                        }}
                        data-kb-key={index + 1}
                        item={item}
                    >
                        {item.label}
                    </NavigationItem>
                ))}
            </div>
        </div>
    );
};