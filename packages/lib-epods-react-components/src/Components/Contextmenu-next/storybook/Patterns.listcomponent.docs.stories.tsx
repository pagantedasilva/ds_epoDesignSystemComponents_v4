import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useState } from 'react';
import { ContextFooter, ContextMenu, ContextMenuItem, ContextMenuProps, TagSubMenu, useContextMenu } from '..';
import { List, BasicItem, SplitItem, SubListItem } from '../../List';
import { RadioGroup } from '../../Radio-group';
import { Radio } from '../../Radio';
import { Slider } from '../../Slider';
import { Theme, useStyletron } from '../../../Themes';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { Button } from '../../Button';
import { FilterList } from '../../../Icons/FilterList';
export default {
  title: 'Overlays/ContextMenu/Patterns/List Component',
  component: ContextMenu,
  argTypes: {
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
    size: {
      table: { category: 'Theme and layout' },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default', 'large'],
      },
      defaultValue: 'default',
    },
  },
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `export const Example = () => {
	const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
	function onShow() { console.log('Show'); }
	function onHide() { console.log('Hide'); }

	const SECOND_CHILD = [
		{ label: 'You have to update the style' },
		{ label: '..and then the overrides props' },
		{ label: 'with a custom component' },
	];

	const FIRST_CHILD = [
		{ label: 'You have to update the style', icon: 'mode_edit', subList: SECOND_CHILD },
		{ label: 'with a custom component', icon: false },
	];

	const items = [
		{ label: 'Nested item One', icon: 'mode_edit', subList: FIRST_CHILD },
		{ label: 'Nested item Two', icon: 'mode_edit', subList: SECOND_CHILD },
		{ label: 'Nested item Three', icon: 'mode_edit' },
	];
	const [toastKey, setToastKey] = useState<any>("");

	return (
		<div>
			<h4 onContextMenu={onContextMenu}>Right-click to see the menu</h4>
			<hr />
			<p><b>Selected item: </b> {toastKey} </p>

			<ContextMenu {...menuProps} closeOnClick>
				<ContextMenuItem>
					<List
						size={'compact' as any}
						styleListContainer={{ width: '250px' }}
						/* hideFocusRing */
						items={items}
						onItemSelect={(item: any) => { setToastKey(item.item.label) }}
					/>
				</ContextMenuItem>
			</ContextMenu>
		</div>
	);
}`,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const ListComponent = ({ size, ...args }: ContextMenuProps) => {
  const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
  const props = { ...menuProps, size };
  const customRef = React.useRef<HTMLElement | null>(null);
  function onShow() {
    console.log('Show');
    customRef && customRef.current && customRef.current.focus();
  }
  function onHide() {
    console.log('Hide');
  }

  const SECOND_CHILD = [
    { label: 'You have to update the style' },
    { label: '..and then the overrides props' },
    { label: 'with a custom component' },
  ];

  const FIRST_CHILD = [
    { label: 'You have to update the style', icon: 'mode_edit', subList: SECOND_CHILD },
    { label: 'with a custom component', icon: false },
  ];

  const items = [
    { label: 'Nested item One', icon: 'mode_edit', subList: FIRST_CHILD },
    { label: 'Nested item Two', icon: 'mode_edit', subList: SECOND_CHILD },
    { label: 'Nested item Three', icon: 'mode_edit' },
  ];
  const [toastKey, setToastKey] = useState<any>('');

  return (
    <div style={{ height: '300px' }}>
      <h4 onContextMenu={onContextMenu} role="button" tabIndex={0}>
        Right-click to see the menu
      </h4>
      <hr />
      <p>
        <b>Selected item: </b> {toastKey}{' '}
      </p>

      <ContextMenu {...props} closeOnClick className="p-0">
        <ContextMenuItem>
          <List
            ref={customRef}
            size={props.size as any}
            styleListContainer={{ width: '250px' }}
            /* hideFocusRing */
            items={items}
            onItemSelect={(item: any) => {
              setToastKey(item.item.label);
            }}
          />
        </ContextMenuItem>
      </ContextMenu>
    </div>
  );
};
