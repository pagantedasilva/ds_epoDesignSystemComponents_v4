import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { Tabs, TabsProps } from '..';
import { OpenInNew } from '../../../Icons/OpenInNew';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Paragraph } from '../../Typography';

export default {
  title: 'Drupal/Navigation/Tabs/JsonDefinitions',
  component: Tabs,
  parameters: {
    epo: 'drupal-playground',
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
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const Example = () => {
	return (
		<>
			<Tabs
				items={[
					{
						content: 'Tab with content',
						value: '0',
						title: 'First',
					},
					{
						content: 'Tab with content and custom title',
						value: '1',
						title: (<>Second <OpenInNew className="m-0 ml-xs" /></>),
					},
					{
						value: '2',
						title: 'Tab without content',
					},
				]}
			></Tabs>
			<PlaceholderComponent />
		</>
	);
};`,
      },
    },
  },
};

export const Example = (args: TabsProps) => {
  return (
    <>
      <Tabs
        {...args}
        items={[
          {
            content: <Paragraph size={args.size}>Content 1</Paragraph>,
            value: '0',
            title: 'First',
          },
          {
            content: <Paragraph size={args.size}>Content 2</Paragraph>,
            value: '1',
            title: (
              <>
                Second <OpenInNew className="m-0 ml-xs" />
              </>
            ),
          },
          {
            value: '2',
            title: 'Tab without content',
          },
        ]}
      ></Tabs>
      <PlaceholderComponent />
    </>
  );
};
