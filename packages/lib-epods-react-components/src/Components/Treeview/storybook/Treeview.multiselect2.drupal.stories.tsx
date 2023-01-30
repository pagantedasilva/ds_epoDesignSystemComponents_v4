import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { flattenTree, LabelCheckBox, LabelArrow, TreeItem, LabelIcon } from '../';
import { TreeView } from '../TreeView';
import { Card } from '../../Card';
import { Button } from '../../Button';
import { Label, LabelActions, LabelContainer } from '../TreeView/viewTreeItem';
import { useStyletron } from '../../../Themes';
import { StatefulPopover } from '../../Popover';

export default {
    title: 'Drupal/Navigation/Treeview/MultiselectOption02',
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
                    const [selected, setSelected] = React.useState<any>(null);
                    const [css] = useStyletron();
                    const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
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
                                    aria-label="Checkbox tree"
                                    multiSelect
                                    propagateSelect
                                    propagateSelectUpwards
                                    defaultDisabledIds={[4, 5]}
                                    onClick={({ ...rest }) => console.log('::- onClick :: ', rest)}
                                    onFocus={({ ...rest }) => console.log('::- onFocus :: ', rest)}
                                    onSelect={({ treeState, element, isSelected, ...rest }) => {
                                        console.log(treeState.selectedIds);
                                        setSelected(treeState.selectedIds);
                                    }}
                                    togglableSelect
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
                                    }) => {
                                        return (
                                            <TreeItem {...getNodeProps({ onClick: handleExpand })}>
                                                <LabelContainer>
                                                    <LabelArrow isOpen={isExpanded} isBranch={isBranch} />
                                                    <LabelCheckBox
                                                        onClick={(event: MouseEvent) => {
                                                            handleSelect(event);
                                                            event.stopPropagation();
                                                        }}
                                                        variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
                                                    />
                                                    <LabelIcon icon="home" />
                                                    <Label>{element.name}</Label>
                                                    <LabelActions>
                                                        <StatefulPopover
                                                            placement="right"
                                                            triggerType="hover"
                                                            ignoreBoundary
                                                            content={<span>Edit details</span>}
                                                        >
                                                            <span>
                                                                <Button
                                                                    size="compact"
                                                                    theme="secondary"
                                                                    iconBefore="mode_edit"
                                                                    onClick={() => setText(element.name)}
                                                                />
                                                            </span>
                                                        </StatefulPopover>
                                                    </LabelActions>
                                                </LabelContainer>
                                            </TreeItem>
                                        );
                                    }}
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
                                <Card icon="attachment" header="Seleted items" className={css({ flex: '1' })}>
                                    {tifOptions}
                                </Card>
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
    const [selected, setSelected] = React.useState<any>(null);
    const [css] = useStyletron();
    const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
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
                    aria-label="Checkbox tree"
                    multiSelect
                    propagateSelect
                    propagateSelectUpwards
                    defaultDisabledIds={[4, 5]}
                    onClick={({ ...rest }) => console.log('::- onClick :: ', rest)}
                    onFocus={({ ...rest }) => console.log('::- onFocus :: ', rest)}
                    onSelect={({ treeState, element, isSelected, ...rest }) => {
                        console.log(treeState.selectedIds);
                        setSelected(treeState.selectedIds);
                    }}
                    togglableSelect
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
                    }) => {
                        return (
                            <TreeItem {...getNodeProps({ onClick: handleExpand })}>
                                <LabelContainer>
                                    <LabelArrow isOpen={isExpanded} isBranch={isBranch} />
                                    <LabelCheckBox
                                        onClick={(event: MouseEvent) => {
                                            handleSelect(event);
                                            event.stopPropagation();
                                        }}
                                        variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
                                    />
                                    <LabelIcon icon="home" />
                                    <Label>{element.name}</Label>
                                    <LabelActions>
                                        <StatefulPopover
                                            placement="right"
                                            triggerType="hover"
                                            ignoreBoundary
                                            content={<span>Edit details</span>}
                                        >
                                            <Button
                                                tabIndex={0}
                                                size="compact"
                                                theme="secondary"
                                                name="edit"
                                                title="edit"
                                                iconBefore="mode_edit"
                                                onClick={() => setText(element.name)}
                                            />
                                        </StatefulPopover>
                                    </LabelActions>
                                </LabelContainer>
                            </TreeItem>
                        );
                    }}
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
                <Card icon="attachment" header="Seleted items" className={css({ flex: '1' })}>
                    {tifOptions}
                </Card>
            </div>
        </div>
    );
};
