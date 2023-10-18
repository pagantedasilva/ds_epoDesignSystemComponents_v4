import React from 'react';
import { Drawer, DrawerTitle } from '../../../Components/Drawer';
import { ShortcutsListView } from './components/ShortcutsListView';
import { marginSize, paddingSize } from '../../../Utilities/utils/Theming';
import { TShortcutListDrawer } from './types'
import { CloseButtonComponent } from '../../../Utilities/utils/CloseButtonComponent';
import useOnClickOutside from '../../../Utilities/hooks/useOnClickOutside';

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



    const onClickOutsideInternalHandler = () => {
        onCloseShorcuts()
    }
    const { ref: refOnClickOutside } = useOnClickOutside((onClickOutsideInternalHandler));

    return (<div style={{
        zIndex: zIndex || 'var(--epods--zindex-drawer)',
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: isOpen ? 'block' : 'hidden',
        position: 'absolute',
        top: '0',
        right: '0',
        width: showBackdrop ? '100vw' : '500px',
        height: '100vh',
    }}/* 
    onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onCloseShorcuts()
    }} */>
        {/* <Drawer
        mountNode={ref.current as HTMLDivElement}
        autoFocus={true}
        renderAll={true}
        animate={true}
        showBackdrop={showBackdrop}
        anchor="right"
        isOpen={true}
        onClose={onCloseShorcuts}
        zIndex={zIndex}
        offset={offset}
        size='mini'
    > */}
        <div style={{
            position: 'absolute', top: '0', right: '0', width: '500px',
            height: '100%',
            boxShadow: 'var(--epods--box-shadow-fifth-left)',
            background: 'var(--epods--color-bg)',
            padding: 'var(--epods--space-inset-m)',
            paddingTop: offset || 'var(--epods--space-inset-xl)',
        }}
            ref={refOnClickOutside}>
            <div style={{ display: 'flex', flexDirection: 'row', height: '100%' }}>
                <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
                    <ShortcutsListView
                        title={title}
                        id={id}
                        defaultGroupTitle={defaultGroupTitle}
                        viewMode={viewMode}
                        enableSearch={enableSearch}
                        enableShortcutsActions={enableShortcutsActions} /></div>
                <div style={{paddingTop: 'var(--epods--space-inset-m)', marginLeft: 'var(--epods--space-inset-m)'}}>
                    <CloseButtonComponent onClick={() => onCloseShorcuts()} />
                </div>
            </div>
        </div>
        {/* </Drawer > */}
    </div >)
}

export default ShortcutsListDrawer;