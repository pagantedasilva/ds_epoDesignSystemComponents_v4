import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useState } from 'react';
import { ContextFooter, ContextMenu, ContextMenuItem, TagSubMenu, useContextMenu } from '../';
import { List, BasicItem, SplitItem, SubListItem } from '../../List';
import { RadioGroup } from '../../Radio-group';
import { Radio } from '../../Radio';
import { Slider } from '../../Slider';
import { Theme, useStyletron } from '../../../Themes';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { Button } from '../../Button';
import { FilterList } from '../../../Icons/FilterList';
export default {
  title: 'Drupal/Overlays/ContextMenu/FormAssets',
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
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code',
        code: `export const Example = () => {
	const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
	function onShow() { console.log('Show'); }
	function onHide() { console.log('Hide'); }

	const [value, setValue] = useState<any>("1");

	return (
		<div>
			<h4 onContextMenu={onContextMenu}>Right-click to see the menu</h4>

			<ContextMenu {...menuProps}>
				<ContextMenuItem>
					<div className="my-m px-s">
						<label {...{ for: "radio-selectors" }} className="text-semibold mt-s mb-m d-block">Select an option</label>
						<RadioGroup
							name="option"
							value={value}
							onChange={(e: any) => { setValue(e.target.value); console.log(e.target.value) }}
							id="radio-selectors"
						>
							<Radio className="w-100 mb-xs" value="1" size='mini'>
								Long radio-group item label
							</Radio>
							<Radio className="w-100 mb-xs" value="2" size='mini'>
								Radio label
							</Radio>
							<Radio className="w-100" value="4" size='mini'>Radio label</Radio>
						</RadioGroup>
					</div>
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

export const Example = () => {
  const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
  function onShow() {
    console.log('Show');
  }
  function onHide() {
    console.log('Hide');
  }

  const [value, setValue] = useState<any>('1');

  return (
    <div style={{ height: '250px' }}>
      <h4 onContextMenu={onContextMenu}>Right-click to see the menu</h4>

      <ContextMenu {...menuProps}>
        <ContextMenuItem>
          <div className="my-m px-s">
            <label {...{ for: 'radio-selectors' }} className="text-semibold mt-s mb-m d-block">
              Select an option
            </label>
            <RadioGroup
              name="option"
              value={value}
              onChange={(e: any) => {
                setValue(e.target.value);
                console.log(e.target.value);
              }}
              id="radio-selectors"
            >
              <Radio className="w-100 mb-xs" value="1" size="mini">
                Long radio-group item label
              </Radio>
              <Radio className="w-100 mb-xs" value="2" size="mini">
                Radio label
              </Radio>
              <Radio className="w-100" value="4" size="mini">
                Radio label
              </Radio>
            </RadioGroup>
          </div>
        </ContextMenuItem>
      </ContextMenu>
    </div>
  );
};
