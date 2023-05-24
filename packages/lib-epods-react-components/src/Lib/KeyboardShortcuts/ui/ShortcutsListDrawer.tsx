import React from 'react';
import { Drawer, DrawerTitle } from '../../../Components/Drawer';
import { ShortcutsListView } from './components/ShortcutsListView';
import { marginSize, paddingSize } from '../../../Utilities/utils/Theming';

function ShortcutsListDrawer({ id = 'shortcuts-list', title, defaultGroupTitle, isOpen, onCloseShorcuts, viewMode }:
    { id?: string, title?: string, defaultGroupTitle?: string, isOpen: boolean, onCloseShorcuts: () => void, viewMode?: "read" | "update" }) {

    console.log('title in', title);

    return <Drawer
        showBackdrop
        anchor="right"
        isOpen={isOpen}
        onClose={onCloseShorcuts}
        overrides={{
            DrawerBody: {
                style: () => {
                    return {
                        ...paddingSize('var(--epods--space-inset-s)', '0px', '0px', 'var(--epods--space-inset-s)'),
                        ...marginSize('0px', 'var(--epods--space-inset-s)', '0px', 'var(--epods--space-inset-s)'),
                        overflowY: 'hidden'
                    };
                },
            },
        }}
    >
        {title && <DrawerTitle>{title}</DrawerTitle>}
        <ShortcutsListView id={id} defaultGroupTitle={defaultGroupTitle} viewMode={viewMode} />
    </Drawer >
}

export default ShortcutsListDrawer;