import React from 'react';
import { Drawer, DrawerTitle } from '../../../Components/Drawer';
import { ShortcutsListView } from './components/ShortcutsListView';

function ShortcutsDrawer({ id = 'shortcuts-list', title, isOpen, onCloseShorcuts }: { id: string, title?: string, isOpen: boolean, onCloseShorcuts: () => void }) {
    return <Drawer
        showBackdrop
        anchor="right"
        isOpen={isOpen}
        onClose={onCloseShorcuts}
    >
        {title && <DrawerTitle>{title}</DrawerTitle>}
        <ShortcutsListView id={id} />
    </Drawer>
}

export default ShortcutsDrawer;