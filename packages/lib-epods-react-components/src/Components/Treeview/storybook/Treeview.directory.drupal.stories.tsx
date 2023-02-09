import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { flattenTree, LabelArrow, TreeItem, LabelIcon } from '../';
import { TreeView } from '../TreeView';
import { Card } from '../../Card';
import { Button } from '../../Button';
import { Label, LabelActions, LabelContainer } from '../TreeView/viewTreeItem';
import { useStyletron } from '../../../Themes';

export default {
    title: 'Drupal/Navigation/Treeview/Directories',
    component: TreeView,
    parameters: {
		epo: 'drupal-playground',
        docs: {
            page: () => (
                <div className="docstable">
                    <style>{playgroundStyles}</style>
                    <Primary />
                </div>
            ),
            source: {
                type: 'code',
                code: `const folder = {
                    name: '',
                    children: [
                        {
                            name: 'Fruits',
                            extra: 'extra',
                            children: [
                                { name: 'Avocados', id: 'Avocados' },
                                { name: 'Bananas' },
                                { name: 'Berries' },
                                { name: 'Oranges' },
                                { name: 'Pears' },
                            ],
                        },
                        {
                            name: 'Drinks',
                            children: [
                                { name: 'Apple Juice' },
                                { name: 'Chocolate' },
                                { name: 'Coffee' },
                                {
                                    name: 'Tea',
                                    children: [{ name: 'Black Tea' }, { name: 'Green Tea' }, { name: 'Red Tea' }, { name: 'Matcha' }],
                                },
                            ],
                        },
                        {
                            name: 'Vegetables',
                            children: [
                                { name: 'Beets' },
                                { name: 'Carrots' },
                                { name: 'Celery' },
                                { name: 'Lettuce' },
                                { name: 'Onions' },
                            ],
                        },
                    ],
                };
                
                const data = flattenTree(folder);
                
                export const Example = () => {
                    const [text, setText] = React.useState('');
                    const [css] = useStyletron();
                    return (
                        <div style={{ background: 'var(--epods--color-bg-canvas)', height: '500px', display: 'flex' }}>
                            <div
                                style={{
                                    width: '350px',
                                    padding: '2px',
                                    margin: '-2px',
                                    background: 'var(--epods--color-bg)',
                                    boxShadow: '3px 0px 3px -3px gray',
                                    height: '100%',
                                    overflowX: 'hidden',
                                    overflowY: 'auto',
                                }}
                            >
                                <TreeView
                                    data={data}
                                    aria-label="directory tree"
                                    onSelect={({ treeState, element, isSelected, ...rest }) => {
                                        isSelected && setText(element.name);
                                    }}
                                    nodeRenderer={({
                                        element,
                                        isBranch,
                                        isExpanded,
                                        isSelected,
                                        isDisabled,
                                        isHalfSelected,
                                        getNodeProps,
                                        level,
                                        handleSelect,
                                        handleExpand,
                                        dispatch,
                                    }) => (
                                        <TreeItem {...getNodeProps()}>
                                            <LabelContainer>
                                                <LabelArrow isOpen={isExpanded} isBranch={isBranch} />
                                                <LabelIcon icon={isBranch ? 'folder' : 'insert_drive_file'} />
                                                <Label>{element.name}</Label>
                                                <LabelActions>
                                                    <Button
                                                        theme="tertiary"
                                                        size="compact"
                                                        onClick={(e: any) => {
                                                            e.stopPropagation();
                                                            dispatch({
                                                                type: isDisabled ? 'ENABLE' : 'DISABLE',
                                                                id: element.id,
                                                            });
                                                        }}
                                                    >
                                                        {isDisabled ? 'Enable' : 'Disable'}
                                                    </Button>
                                                </LabelActions>
                                            </LabelContainer>
                                        </TreeItem>
                                    )}
                                />
                            </div>
                            <div className={'p-m ' + css({ display: 'flex', flex: '1' })}>
                                {text && (
                                    <Card icon="attachment" header={text} className={'mr-m ' + css({ flex: '1' })}>
                                        <p>
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                                            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
                                            laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
                                            voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                                            cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                        </p>
                                    </Card>
                                )}
                            </div>
                        </div>
                    );
                };`
            },
        },
    },
};


const folder = {
    name: '',
    children: [
        {
            name: 'Fruits',
            extra: 'extra',
            children: [
                { name: 'Avocados', id: 'Avocados' },
                { name: 'Bananas' },
                { name: 'Berries' },
                { name: 'Oranges' },
                { name: 'Pears' },
            ],
        },
        {
            name: 'Drinks',
            children: [
                { name: 'Apple Juice' },
                { name: 'Chocolate' },
                { name: 'Coffee' },
                {
                    name: 'Tea',
                    children: [{ name: 'Black Tea' }, { name: 'Green Tea' }, { name: 'Red Tea' }, { name: 'Matcha' }],
                },
            ],
        },
        {
            name: 'Vegetables',
            children: [
                { name: 'Beets' },
                { name: 'Carrots' },
                { name: 'Celery' },
                { name: 'Lettuce' },
                { name: 'Onions' },
            ],
        },
    ],
};

const data = flattenTree(folder);

export const Example = () => {
    const [text, setText] = React.useState('');
    const [css] = useStyletron();
    return (
        <div style={{ background: 'var(--epods--color-bg-canvas)', height: '500px', display: 'flex' }}>
            <div
                style={{
                    width: '350px',
                    padding: '2px',
                    margin: '-2px',
                    background: 'var(--epods--color-bg)',
                    boxShadow: '3px 0px 3px -3px gray',
                    height: '100%',
                    overflowX: 'hidden',
                    overflowY: 'auto',
                }}
            >
                <TreeView
                    data={data}
                    aria-label="directory tree"
                    onSelect={({ treeState, element, isSelected, ...rest }) => {
                        isSelected && setText(element.name);
                    }}
                    nodeRenderer={({
                        element,
                        isBranch,
                        isExpanded,
                        isSelected,
                        isDisabled,
                        isHalfSelected,
                        getNodeProps,
                        level,
                        handleSelect,
                        handleExpand,
                        dispatch,
                    }) => (
                        <TreeItem {...getNodeProps()}>
                            <LabelContainer>
                                <LabelArrow isOpen={isExpanded} isBranch={isBranch} />
                                <LabelIcon icon={isBranch ? 'folder' : 'insert_drive_file'} />
                                <Label>{element.name}</Label>
                                <LabelActions>
                                    <Button
                                        theme="tertiary"
                                        size="compact"
                                        onClick={(e: any) => {
                                            e.stopPropagation();
                                            dispatch({
                                                type: isDisabled ? 'ENABLE' : 'DISABLE',
                                                id: element.id,
                                            });
                                        }}
                                    >
                                        {isDisabled ? 'Enable' : 'Disable'}
                                    </Button>
                                </LabelActions>
                            </LabelContainer>
                        </TreeItem>
                    )}
                />
            </div>
            <div className={'p-m ' + css({ display: 'flex', flex: '1' })}>
                {text && (
                    <Card icon="attachment" header={text} className={'mr-m ' + css({ flex: '1' })}>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
                            laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
                            voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                            cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                    </Card>
                )}
            </div>
        </div>
    );
};
