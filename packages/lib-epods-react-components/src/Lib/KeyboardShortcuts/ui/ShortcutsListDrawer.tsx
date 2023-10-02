import React from 'react';
import { Drawer, DrawerTitle } from '../../../Components/Drawer';
import { ShortcutsListView } from './components/ShortcutsListView';
import { marginSize, paddingSize } from '../../../Utilities/utils/Theming';
import { TShortcutListDrawer } from './types'

function ShortcutsListDrawer(
    {
        id = 'shortcuts-list',
        title,
        defaultGroupTitle,
        isOpen,
        onCloseShorcuts,
        viewMode,
        showBackdrop = true,
        zIndex = 1,
        offset = '0',
        enableSearch = false,
        enableShortcutsActions = false,
    }: TShortcutListDrawer) {

    console.log(enableSearch, 'enable search', offset);

    return <Drawer
        autoFocus={true}
        renderAll={true}
        animate={false}
        showBackdrop={showBackdrop}
        anchor="right"
        isOpen={isOpen}
        onClose={onCloseShorcuts}
        zIndex={zIndex}
        offset={offset}
        size='mini'
        /* overrides={{
            DrawerBody: {
                style: () => {
                    return {
                        ...paddingSize('var(--epods--space-inset-s)', '0px', '0px', 'var(--epods--space-inset-s)'),
                        ...marginSize('0px', 'var(--epods--space-inset-s)', '0px', 'var(--epods--space-inset-s)'),
                        overflowY: 'hidden',
                    };
                },
            },
        }} */
    >
        {title && <DrawerTitle>{title}</DrawerTitle>}
        <ShortcutsListView
            id={id}
            defaultGroupTitle={defaultGroupTitle}
            viewMode={viewMode} 
            enableSearch={enableSearch}
            enableShortcutsActions={enableShortcutsActions} />
    </Drawer >
}

export default ShortcutsListDrawer;