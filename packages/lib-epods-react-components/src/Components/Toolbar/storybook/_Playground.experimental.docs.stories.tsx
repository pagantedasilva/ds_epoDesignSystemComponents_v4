import React from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { Toolbar, ToolbarProps } from '..';
import { Button } from '../../Button';
import { ButtonGroup } from '../../Button-group';
import { ToolbarMoreButton } from '../Dropdown-button/view';

export default {
    title: 'Experimental/Toolbar Example',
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

export const ToolbarExample = (args: ToolbarProps) => {
    return (
        <div>
            <Toolbar {...args} className="px-m">
                <ButtonGroup mode={'checkbox'}
                    theme="toggle">
                    <Button>One</Button>
                    <Button>Two</Button>
                    <Button>Three</Button>
                </ButtonGroup>
                <ButtonGroup mode={'checkbox'} selected={[1]}
                    theme="toggle">
                    <Button iconBefore="mode_edit">{''}</Button>
                    <Button iconBefore="search">{''}</Button>
                    <Button iconBefore="chat">{''}</Button>
                </ButtonGroup>
                <ToolbarMoreButton />
            </Toolbar>
        </div>
    );
};

export { ToolbarMoreButton };
