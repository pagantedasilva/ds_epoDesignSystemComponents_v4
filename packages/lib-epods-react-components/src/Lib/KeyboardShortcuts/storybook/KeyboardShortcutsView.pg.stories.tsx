import React, { useState } from 'react';
import { Button } from '../../../Components/Button';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

import ShortcutsDrawer from '../ui/ShortcutsListDrawer';
import { Drawer } from '../../../Components/Drawer';
import { KeyboardShortcutsProvider } from '../KeyboardShortcutsProvider';
import { shortcuts } from '../ui/data/shortcuts';

export default {
    title: 'Experimental/KeyboardShortcuts/DrawerView',
    argTypes: {
        isOpen: {
            table: { disable: true }
        },
        anchor: {
            table: { disable: true }
        },
        closeable: {
            table: { category: 'Control' },
            defaultValue: true
        },
        size: {
            table: { category: 'Control' },
            control: { type: 'select', options: ['default', 'full', 'auto'] },
            defaultValue: 'auto'
        },
        offset: {
            table: { category: 'Control', },
            name: (
                <>
                    {'offset'} <small style={{ color: '#666' }}>{'(e.g.: 50px)'}</small>
                </>
            ),
        },
        showBackdrop: {
            table: { category: 'Control' },
            control: { type: 'boolean' },
            defaultValue: true
        },
        //removeBackdrop: { table: { category: 'Control' }, control: { type: 'boolean' }, defaultValue: false },
        zIndex: { table: { disable: true } },
        children: { table: { disable: true } },
        maintitle: { table: { category: 'Content' }, defaultValue: 'Title' },
        subtitle: { table: { category: 'Content' }, defaultValue: 'Subtitle' },
        onBackdropClick: { table: { disable: true } },
        onClose: { table: { disable: true } },
        onEscapeKeyDown: { table: { disable: true } },
        noLateralMargins: { table: { disable: true } },
        // -----------------------------------
        id: { table: { disable: true } },
        ref: { table: { disable: true } },
        className: { table: { disable: true } },
        'root-ref': { table: { disable: true } },
        'root-role': { table: { disable: true } },
        'root-tabindex': { table: { disable: true } },
        'root-props': { table: { disable: true } },
        name: { table: { disable: true } },
        tabIndex: { table: { disable: true } },
        'input-props': { table: { disable: true } },
    },
    parameters: {
        epo: 'drupal-playground',
        docs: {
            page: () => (
                <div className="docstable">
                    <style>
                        {`
						table.docblock-argstable {
							position: relative;
							z-index: 1;
							box-shadow: 0 100px 0px 130px white;
						}
						.docblock-argstable-head {
							background: white;
						}
						${playgroundStyles}`}
                    </style>
                    <Primary />
                    <ArgsTable story={PRIMARY_STORY} />
                </div>
            ),
        },
    },
};

export const ShortcutsListUsingDrawer = ({
    title = '',
    isOpen = false
}: { title: string, isOpen: boolean, }) => {
    const [openShortcutsList, setOpenShortcutsList] = useState(isOpen);

    return (
        <div className="p-m" style={{ height: '400px', zIndex: 2 }}>
            <Button
                aria-label="anchor top"
                className="m-s"
                onClick={() => {
                    setOpenShortcutsList(true);
                }}>
                Open Shortcuts List
            </Button>
            <KeyboardShortcutsProvider allShortcuts={shortcuts}>
                <ShortcutsDrawer title={title} isOpen={openShortcutsList} onCloseShorcuts={() => {
                    setOpenShortcutsList(false);
                }} />
            </KeyboardShortcutsProvider>
        </div>
    );
};
