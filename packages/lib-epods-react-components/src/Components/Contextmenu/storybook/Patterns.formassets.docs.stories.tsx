import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import ReactFocusLock from 'react-focus-lock';
import { ContextMenu, ContextMenuItem, useContextMenu } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Radio } from '../../Radio';
import { RadioGroup } from '../../Radio-group';
export default {
  title: 'Overlays/ContextMenu/Patterns/Form Assets',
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
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const FormAssets = () => {
  const { menuProps, onContextMenu } = useContextMenu({ onShow, onHide });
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
        <ReactFocusLock>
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
        </ReactFocusLock>
      </ContextMenu>
    </div>
  );
};
