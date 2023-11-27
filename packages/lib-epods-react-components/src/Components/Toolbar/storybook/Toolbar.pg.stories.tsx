import React from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Toolbar, ToolbarProps } from '..';
import { Button } from '../../Button';
import { ButtonGroup } from '../../Button-group';
export default {
    title: 'Drupal/Navigation/Toolbar',
    component: Toolbar,
    argTypes: {
        size: {
            table: { category: 'Theme and layout' },
            control: { type: 'select' },
            options: ['mini', 'compact', 'default', 'large'],
        },
        id: { table: { disable: true } },
        key: { table: { disable: true } },
        ref: { table: { disable: true } },
        className: { table: { disable: true } },
        'root-ref': { table: { disable: true } },
        'root-role': { table: { disable: true } },
        'root-tabindex': { table: { disable: true } },
        'root-props': { table: { disable: true } },
        name: { table: { disable: true } },
    },
    parameters: {
		epo: 'drupal-playground',
        docs: {
            page: () => (
                <div className="docstable">
                    <style>{playgroundStyles}</style>
                    <Primary />
                    <ArgsTable story={PRIMARY_STORY} />
                </div>
            ),
        },
    },
};

export const PlaygroundLite = (args: ToolbarProps) => {
    return (
        <div className="p-m">
            <Toolbar>
                <ButtonGroup mode={'checkbox'}>
                    <Button>One</Button>
                    <Button>Two</Button>
                    <Button>Three</Button>
                </ButtonGroup>
                <ButtonGroup mode={'checkbox'} selected={[1]}>
                    <Button iconBefore="mode_edit"></Button>
                    <Button iconBefore="search"></Button>
                    <Button iconBefore="chat"></Button>
                </ButtonGroup>
            </Toolbar>
        </div>
    );
};
