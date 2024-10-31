import React from 'react';

import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { flattenTree, LabelArrow, LabelCheckBox, LabelIcon, TreeItemPhantom } from '..';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { Card } from '../../Card';
import { TreeView } from '../index';
import { Label, LabelActions, LabelContainer } from '../viewTreeItem';
import { DropdownButton } from '../../Dropdown-button';
import { Badge } from '../../Badge';

export default {
  title: 'Navigation/Treeview/Patterns/Multiselect Option 01',
  component: TreeView,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};
export const MultiselectOption01 = () => {
  const [text, setText] = React.useState('');
  const [selected, setSelected] = React.useState<any>(null);
  const [css] = useStyletron();

  const folder = {
    name: '',
    children: [
      {
        name: 'Fruits',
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
        children: [{ name: 'Beets' }, { name: 'Carrots' }, { name: 'Celery' }, { name: 'Lettuce' }, { name: 'Onions' }],
      },
    ],
  };

  const data = flattenTree(folder);

  return (
    <div>
      <style>
        {`ul[data-epo="epo-treeview-40x"] li,ul[data-epo="epo-treeview-40x"] li ul li {
        margin-bottom: 0;
        border-radius: 4px;
        outline-color: black !important;
        outline-width: 1px !important;
        }`}
      </style>
    <DropdownButton
      aria-label="tree-select"
      onItemSelect={(item: any) => console.log('selected item', item)}
      theme="tertiary"
      renderAll
      nestedComponent={
        <div className="p-s" style={{width: '300px'}}>
        <TreeView
          data={data}
          aria-label="Checkbox tree"
          multiSelect
          propagateSelect
          propagateSelectUpwards
          defaultSelectedIds={selected}
          onClick={({ ...rest }) => console.log('::- onClick :: ', rest)}
          onFocus={({ ...rest }) => console.log('::- onFocus :: ', rest)}
          onSelect={({ treeState, element, isSelected, ...rest }) => {
            console.log(treeState.selectedIds);
            setSelected(treeState.selectedIds);
          }}
          size="compact"
          indentation="compact"
          onExpand={({ isExpanded, element, ...rest }) => isExpanded && setText(element.name)}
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
              <TreeItemPhantom aria-label="button" {...getNodeProps({ onClick: handleSelect })}>
                <LabelContainer className="justify-content-between m-0 p-0">
                  <div className="d-flex align-items-center">
                  <LabelCheckBox
                    onClick={(event: MouseEvent) => {
                      handleSelect(event);
                      event.stopPropagation();
                    }}
                    variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
                  />
                  <LabelIcon icon="home" aria-label="home" />
                  <Label>{element.name}</Label>
                  </div>
                  <LabelArrow isOpen={isExpanded} isBranch={isBranch} onClick={handleExpand} />
                </LabelContainer>
              </TreeItemPhantom>
            );
          }}
        />
        <hr className="mt-m mb-s"/>
        <div className="d-flex justify-content-end">
          <Button>Save</Button>
        </div>
        </div>
      }
    >
      Select any option
      <Badge>{selected ? selected.size : '0' }</Badge>
      </DropdownButton>
    </div>
  );
};
