import React from 'react';

import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { flattenTree, LabelArrow, LabelCheckBox, LabelIcon, TreeItem } from '..';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { Card } from '../../Card';
import { TreeView } from '../index';
import { Label, LabelActions, LabelContainer } from '../viewTreeItem';

export default {
    title: 'Navigation/Treeview/Theme and layout/Multiselect Option 01',
    component: TreeView,
    parameters: {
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
                
                export const MultiselectOption01 = () => {
                    const [text, setText] = React.useState('');
                    const [selected, setSelected] = React.useState<any>(null);
                    const [css] = useStyletron();
                    const tifOptions = selected && Array.from(selected).map((value, key) => <p key={key}>{data[value as any].name}</p>);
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
                                    onClick={({ ...rest }) => console.log('::- onClick :: ', rest)}
                                    onFocus={({ ...rest }) => console.log('::- onFocus :: ', rest)}
                                    onSelect={({ treeState }) => {
                                        console.log(treeState.selectedIds);
                                        setSelected(treeState.selectedIds);
                                    }}
                                    onExpand={({ isExpanded, element }) => isExpanded && setText(element.name)}
                                    togglableSelect
                                    nodeRenderer={({
                                        element,
                                        isBranch,
                                        isExpanded,
                                        isSelected,
                                        isDisabled,
                                        isHalfSelected,
                                        getNodeProps,
                                        handleSelect,
                                        handleExpand,
                                        dispatch,
                                    }) => {
                                        return (
                                            <TreeItem
                                                aria-label="button"
                                                {...getNodeProps({ onClick: handleSelect })}
                                            >
                                                <LabelContainer>
                                                    <LabelArrow isOpen={isExpanded} isBranch={isBranch} onClick={handleExpand} />
                                                    <LabelCheckBox
                                                        onClick={(event: MouseEvent) => {
                                                            handleSelect(event);
                                                            event.stopPropagation();
                                                        }}
                                                        variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
                                                    />
                                                    <LabelIcon icon="home" aria-label="home" />
                                                    <Label>{element.name}</Label>
                                                    <LabelActions>
                                                        <Button
                                                            theme="tertiary"
                                                            size="compact"
                                                            aria-label="toogle"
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
                                        );
                                    }}
                                />
                            </div>
                            <div className={'p-m ' + css({ display: 'flex', flex: '1' })}>
                                <Card icon="attachment" header="Seleted items" className={css({ flex: '1' })}>
                                    <div
                                        className={css({
                                            columnCount: 3,
                                            columnGap: '40px',
                                            columnRule: '1px solid lightgrey',
                                            columnFill: 'auto',
                                            height: '100%',
                                        })}
                                    >
                                        {tifOptions}
                                    </div>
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

export const MultiselectOption01 = () => {
    const [text, setText] = React.useState('');
    const [selected, setSelected] = React.useState<any>(null);
    const [css] = useStyletron();
    const tifOptions = selected && Array.from(selected).map((value, key) => <p key={key}>{data[value as any].name}</p>);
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
                    onClick={({ ...rest }) => console.log('::- onClick :: ', rest)}
                    onFocus={({ ...rest }) => console.log('::- onFocus :: ', rest)}
                    onSelect={({ treeState }) => {
                        console.log(treeState.selectedIds);
                        setSelected(treeState.selectedIds);
                    }}
                    onExpand={({ isExpanded, element }) => isExpanded && setText(element.name)}
                    togglableSelect
                    nodeRenderer={({
                        element,
                        isBranch,
                        isExpanded,
                        isSelected,
                        isDisabled,
                        isHalfSelected,
                        getNodeProps,
                        handleSelect,
                        handleExpand,
                        dispatch,
                    }) => {
                        return (
                            <TreeItem
                                aria-label="button"
                                {...getNodeProps({ onClick: handleSelect })}
                            >
                                <LabelContainer>
                                    <LabelArrow isOpen={isExpanded} isBranch={isBranch} onClick={handleExpand} />
                                    <LabelCheckBox
                                        onClick={(event: MouseEvent) => {
                                            handleSelect(event);
                                            event.stopPropagation();
                                        }}
                                        variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
                                    />
                                    <LabelIcon icon="home" aria-label="home" />
                                    <Label>{element.name}</Label>
                                    <LabelActions>
                                        <Button
                                            theme="tertiary"
                                            size="compact"
                                            aria-label="toogle"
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
                        );
                    }}
                />
            </div>
            <div className={'p-m ' + css({ display: 'flex', flex: '1' })}>
                <Card icon="attachment" header="Seleted items" className={css({ flex: '1' })}>
                    <div
                        className={css({
                            columnCount: 3,
                            columnGap: '40px',
                            columnRule: '1px solid lightgrey',
                            columnFill: 'auto',
                            height: '100%',
                        })}
                    >
                        {tifOptions}
                    </div>
                </Card>
            </div>
        </div>
    );
};
