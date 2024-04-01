import React from 'react';
import { ShortcutsListView } from './components/ShortcutsListView';
import { TShortcutListDrawer } from './types'
import { CloseButtonComponent } from '../../../Utilities/utils/CloseButtonComponent';
import useOnClickOutside from '../../../Utilities/hooks/useOnClickOutside';
import { SideCanvas } from '../../../Components/SideCanvas';

function ShortcutsListDrawer(
    {
        id = 'shortcuts-list',
        title,
        defaultGroupTitle,
        isOpen,
        onCloseShorcuts,
        viewMode,
        showBackdrop = false,
        zIndex,
        offset = '0',
        enableSearch = false,
        enableShortcutsActions = false,
    }: TShortcutListDrawer) {

    const onClickOutsideInternalHandler = () => {
        onCloseShorcuts()
    }
    const { ref: refOnClickOutside } = useOnClickOutside((onClickOutsideInternalHandler));

    return <SideCanvas
        offset={offset}
        width="450px"
        ref={refOnClickOutside}
        closeOnClickOutside
        isOpen={isOpen}
        onClose={() => onCloseShorcuts()}
        backdrop={showBackdrop}
        anchorPosition='right'>
        <div style={{ 
                display: 'flex', 
                flexDirection: 'row', 
                height: '100%', 
                paddingTop: 'var(--epods--space-inset-m)',
                paddingLeft: 'var(--epods--space-inset-m',
                paddingRight: 'var(--epods--space-inset-m',
                paddingBottom: 'var(--epods--space-inset-m',
                background: 'var(--epods--color-bg)',
                }}>
            <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
                <ShortcutsListView
                    title={title}
                    id={id}
                    defaultGroupTitle={defaultGroupTitle}
                    viewMode={viewMode}
                    enableSearch={enableSearch}
                    enableShortcutsActions={enableShortcutsActions} />
            </div>
            <div style={{ paddingTop: 'var(--epods--space-inset-m)', marginLeft: 'var(--epods--space-inset-m)' }}>
                <CloseButtonComponent onClick={() => onCloseShorcuts()} />
            </div>
        </div>
    </SideCanvas>
}

export default ShortcutsListDrawer;