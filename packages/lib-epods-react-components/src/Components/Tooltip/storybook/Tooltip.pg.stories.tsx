import React from 'react';
import { Tooltip } from '../';
import { Button } from '../../Button';
import { TooltipProps } from '../';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Link } from '../../Link';
import { Paragraph } from '../../Typography';
export default {
  title: 'Drupal/Overlays/Tooltip',
  component: Tooltip,
  argTypes: {
    placement: {
      table: { category: 'Theming and layout' },
      defaultValue: 'right',
      options: ['top', 'bottom', 'left', 'right', 'auto'],
      control: { type: 'select', options: ['top', 'bottom', 'left', 'right', 'auto'] },
    },
    size: {
      table: { category: 'Theming and layout' },
      defaultValue: 'default',
      options: ['mini', 'compact', 'default'],
      control: { type: 'select', options: ['mini', 'compact', 'default', 'large'] },
    },
    triggerType: {
      table: { disable: true, category: 'Control' },
      defaultValue: 'hover',
      options: ['hover', 'click'],
      control: { type: 'select', options: ['hover', 'click'] },
    },
    onMouseEnterDelay: {
      table: { category: 'Control' },
      defaultValue: '500',
      control: { type: 'number' },
    },
    onMouseLeaveDelay: {
      table: { category: 'Control' },
      defaultValue: '0',
      control: { type: 'number' },
    },

    iconBefore: { table: { disable: true } },
    anchorProps: { table: { disable: true } },
    overrides: { table: { disable: true } },
    inverted: { table: { disable: true } },
    apps: { table: { disable: true } },
    iconAfter: { table: { disable: true } },
    link: { table: { disable: true } },
    position: { table: { disable: true } },
    anchor: { table: { disable: true } },
    BodyStyle: { table: { disable: true } },

    children: { table: { disable: true } },
    initialState: { table: { disable: true } },
    content: { table: { disable: true } },
    accessibilityType: { table: { disable: true } },
    mountNode: { table: { disable: true } },
    focusLock: { table: { disable: true } },
    autoFocus: { table: { disable: true } },
    returnFocus: { table: { disable: true } },
    dismissOnClickOutside: { table: { disable: true } },
    dismissOnEsc: { table: { disable: true } },
    ignoreBoundary: { table: { disable: true }, defaultValue: true },
    popperOptions: { table: { disable: true } },
    renderAll: { table: { disable: true } },
    isOpen: { table: { disable: true } },
    stateReducer: { table: { disable: true } },
    animateOutTime: { table: { disable: true } },
    onBlur: { table: { disable: true } },
    onFocus: { table: { disable: true } },
    onClose: { table: { disable: true } },
    onOpen: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    inputRef: { table: { disable: true } },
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

export const PlaygroundLite = ({ ...args }: TooltipProps) => {
  return (
    <div
      className="py-m my-0 pl-l d-flex"
      style={{ width: 'fit-content', height: '130px', alignItems: 'center', marginLeft: '200px' }}
    >
      <Tooltip
        {...args}
        content={
          <Paragraph size={args.size as any} className="m-0 text-inverted">
            Download invoice
          </Paragraph>
        }
      >
        <span>
          <Button theme="primary">Hover here</Button>
        </span>
      </Tooltip>
    </div>
  );
};
