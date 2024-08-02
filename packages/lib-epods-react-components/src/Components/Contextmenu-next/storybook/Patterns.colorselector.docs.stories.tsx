import { Primary } from '@storybook/addon-docs/blocks';
import React, { useState } from 'react';
import { ContextMenu, ContextMenuItem, TagSubMenu, useContextMenu } from '..';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { SplitItem } from '../../List';
import { Item } from '../../ItemList/components/Item';
import { DropdownButton } from '../../Dropdown-button';
import { MIcon } from '../../Icon';
import ReactFocusLock from 'react-focus-lock';
export default {
  title: 'Overlays/ContextMenu/Patterns/Colour Selector',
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
  },
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `const ColorSelectorOption = React.memo(({ onSave, ..._aprops }: any) => {
	const [css] = useStyletron();

	const initialTags = [
		{ name: 'Tag 1', color: 'tomato', },
		{ name: 'Tag 2', color: 'brown', },
		{ name: 'Tag 3', color: 'teal', },
		{ name: 'Tag 4', color: 'violet', },
		{ name: 'Tag 5', color: 'red', },
		{ name: 'Tag 6', color: 'gray', },
		{ name: 'Tag 7', color: 'cornflowerblue', },
		{ name: 'Tag 8', color: 'orange', },
		{ name: 'Tag 9', color: 'purple', },
		{ name: 'Tag 10', color: 'cadetblue', },
	];

	const [tags, setTags] = useState(initialTags);
	const [val, setVal] = useState<any>("Color Selector");
	const [valCode, setValCode] = useState<any>("Color Code");

	const handleClick = (e: any, data: any) => {
		onSave && onSave(data.color)
		setVal(data.name)
		setValCode(data.color)
	};
	const handleCreateTag = (tagName: string, tagColor: string) => {
		setTags([...tags, { name: tagName, color: tagColor }]);
		onSave && onSave(tagColor)
		setVal(tagName)
		setValCode(tagColor)
	};

	return (
		<ContextMenu {..._aprops.menuProps} closeOnClick>
			<FocusManager direction={ArrowDirection.UpDown}>
				<ContextMenuItem>
					<SplitItem
						label={val}
						icon={
							<div
								className={css({
									height: '18px',
									width: '18px',
									minWidth: '18px',
									borderRadius: '9px',
									marginRight: 'var(--epods--space-inset-s)',
									backgroundColor: valCode || 'transparent',
								})}></div>}
						subItemContent={
							<TagSubMenu tags={tags} onClick={handleClick} onCreateTag={handleCreateTag} />
						}
						subItemPosition="rightTop"
					/>
				</ContextMenuItem>
			</FocusManager>
		</ContextMenu>
	);
});

export const Example = () => {
	const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
	function onShow() { console.log('Show'); }
	function onHide() { console.log('Hide'); }

	const [toast, setToast] = useState<any>("");

	return (
		<div>
			<h4 style={{ color: toast }} onContextMenu={onContextMenu}>Right-click to see the menu</h4>

			<ColorSelectorOption onHide={onHide} menuProps={menuProps} onSave={(data: any) => setToast(data)} />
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

const ColorSelectorOption = React.memo(({ onSave, ..._aprops }: any) => {
  const [css] = useStyletron();

  const initialTags = [
    { name: 'Tag 1', color: 'tomato' },
    { name: 'Tag 2', color: 'brown' },
    { name: 'Tag 3', color: 'teal' },
    { name: 'Tag 4', color: 'violet' },
    { name: 'Tag 5', color: 'red' },
    { name: 'Tag 6', color: 'gray' },
    { name: 'Tag 7', color: 'cornflowerblue' },
    { name: 'Tag 8', color: 'orange' },
    { name: 'Tag 9', color: 'purple' },
    { name: 'Tag 10', color: 'cadetblue' },
  ];

  const [tags, setTags] = useState(initialTags);
  const [val, setVal] = useState<any>('Color Selector');
  const [valCode, setValCode] = useState<any>('Color Code');

  const handleClick = (e: any, data: any) => {
    onSave && onSave(data.color);
    setVal(data.name);
    setValCode(data.color);
  };
  const handleCreateTag = (tagName: string, tagColor: string) => {
    setTags([...tags, { name: tagName, color: tagColor }]);
    onSave && onSave(tagColor);
    setVal(tagName);
    setValCode(tagColor);
  };

  return (
    <ContextMenu {..._aprops.menuProps} closeOnClick>
      <div style={{ width: '200px' }}></div>
      <FocusManager direction={ArrowDirection.UpDown}>
        <ContextMenuItem>
          <ReactFocusLock persistentFocus autoFocus>
            <Item
              id="colorpicker"
              label={
                <div className="d-flex align-items-center">
                  <MIcon icon="palette" color={valCode || 'inherit'} className="mr-s" />
                  {val}
                </div>
              }
              customActions={
                <DropdownButton
                  size="mini"
                  theme="tertiary-phantom"
                  buttonClassName="mr-xs force-square-height-based"
                  focusInset
                  nestedComponent={<TagSubMenu tags={tags} onClick={handleClick} onCreateTag={handleCreateTag} />}
                />
              }
            />
          </ReactFocusLock>
        </ContextMenuItem>
      </FocusManager>
    </ContextMenu>
  );
});

export const ColourSelector = () => {
  const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
  const contextualRef = React.useRef<any>();
  function onShow() {}
  function onHide() {
    contextualRef.current.focus();
  }

  const [toast, setToast] = useState<any>('');

  return (
    <div style={{ height: '550px' }}>
      <h4 style={{ color: toast }} tabIndex={0} onContextMenu={onContextMenu} ref={contextualRef}>
        Right-click to see the menu
      </h4>

      <ColorSelectorOption onHide={onHide} menuProps={menuProps} onSave={(data: any) => setToast(data)} />
    </div>
  );
};
