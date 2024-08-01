import React from 'react';
import { Tabs, IPropTypes } from './TabsMotionDoc';
import { Tab } from '../../Tab';
import { OpenInNew } from '@epo/epods-svg-icons/lib/Icons/OpenInNew';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { Paragraph } from '../../Typography';
export default {
  title: 'Drupal/Navigation/Tabs',
  component: Tabs,
  argTypes: {
    disabled: { table: { category: 'Theme and layout' } },
    reverse: { table: { category: 'Theme and layout' } },
    headerColor: { table: { category: 'Theme and layout' } },
    fill: {
      table: { category: 'Theme and layout' },
      control: {
        type: 'radio',
        options: ['fixed', 'intrinsic'],
      },
      defaultValue: 'intrinsic',
    },
    orientation: {
      table: { category: 'Theme and layout' },
      control: {
        type: 'radio',
        options: ['horizontal', 'vertical'],
      },
      defaultValue: 'horizontal',
    },
    arrows: { table: { disable: true, category: 'Theme and layout' } },
    fitTabs: { table: { category: 'Theme and layout' } },
    noUnderline: { table: { category: 'Theme and layout' } },
    size: {
      table: { category: 'Theme and Layout' },
      control: { type: 'radio', options: ['mini', 'compact', 'large', 'default'] },
      defaultValue: 'default',
    },
    children: { table: { disable: true } },
    items: { table: { disable: true } },
    activeKey: { table: { disable: true } },
    initTab: { table: { category: 'Control' } },
    activateOnFocus: { table: { category: 'Control' } },
    onChange: { table: { disable: true } },
    renderAll: { table: { disable: true } },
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

export const PlaygroundLite = (args: IPropTypes) => {
  return (
    <div className="p-m">
      <Tabs
        disabled={args.disabled}
        reverse={args.reverse}
        headerColor={args.headerColor}
        fill={args.fill}
        size={args.size}
        orientation={args.orientation}
        arrows={args.arrows}
        fitTabs={args.fitTabs}
        initTab={args.initTab}
        activateOnFocus={args.activateOnFocus}
        noUnderline={args.noUnderline}
      >
        <Tab title="First">
          <Paragraph size={args.size}>Content 1</Paragraph>
        </Tab>
        <Tab
          title={
            <>
              Second
              <OpenInNew className="m-0 ml-xs" />
            </>
          }
        >
          <Paragraph size={args.size}>Content 2</Paragraph>
        </Tab>
        <Tab
          title={
            <>
              <OpenInNew className="m-0 mr-xs" />
              Third
            </>
          }
        >
          <Paragraph size={args.size}>Content 3</Paragraph>
        </Tab>
      </Tabs>
    </div>
  );
};
