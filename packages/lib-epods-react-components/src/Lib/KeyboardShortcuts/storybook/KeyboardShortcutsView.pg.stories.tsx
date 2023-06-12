import React, { useState } from 'react';
import { Button } from '../../../Components/Button';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

import ShortcutsListDrawer from '../ui/ShortcutsListDrawer';
import { KeyboardShortcutsProvider } from '../KeyboardShortcutsProvider';
import { shortcuts } from '../ui/data/shortcuts';

export default {
    title: 'Experimental/KeyboardShortcuts/DrawerView',
    argTypes: {
        isOpen: {
            table: { disable: true }
        },
        title: {
            table: { category: 'Custom layout properties' },
            control: { type: 'string' },
        },
        viewMode: {
            table: { category: 'Custom layout properties' },
            control: { type: 'string' },
            defaultValue: 'read',
        },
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
    isOpen = false,
    showBackdrop = false
}: { title: string, isOpen: boolean, showBackdrop: boolean }) => {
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
                <ShortcutsListDrawer
                    showBackdrop={showBackdrop}
                    title={title}
                    zIndex={10}
                    isOpen={openShortcutsList}
                    onCloseShorcuts={() => {
                        setOpenShortcutsList(false);
                    }} />
            </KeyboardShortcutsProvider>
        </div>
    );
};
