import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { Tabs } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Label } from '../../Typography';

export default {
  title: 'Navigation/Tabs/Patterns/Navigation',
  component: Tabs,
  parameters: {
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
        code: `export const Navigation = () => {
	return (
		<div
			style={{ width: '400px', height: '80%', minHeight: '300px' }}
			className="m-s border border-light rouded">
			<Tabs headerColor fill={'fixed'}>
				<Tab title="First" artworsk="warning" >
					<Label>First: </Label>
					<PlaceholderComponent />
				</Tab>
				<Tab title="Second" >
					<Label>Second: </Label>
					<PlaceholderComponent />
				</Tab>
				<Tab title="Third" >
					<Label>Third: </Label>
					<PlaceholderComponent />
				</Tab>
			</Tabs>
		</div>
	);
};`,
      },
    },
  },
};

export const Navigation = () => {
  return (
    <div style={{ width: '400px', height: '80%', minHeight: '300px' }} className="m-s border border-light rouded">
      <Tabs
        headerColor
        fill={'fixed'}
        items={[
          {
            content: (
              <>
                <Label>First: </Label>
                <PlaceholderComponent />
              </>
            ),
            value: '0',
            title: 'First',
          },
          {
            content: (
              <>
                <Label>Second: </Label>
                <PlaceholderComponent />
              </>
            ),
            value: '1',
            title: 'Second',
          },
          {
            content: (
              <>
                <Label>Third: </Label>
                <PlaceholderComponent />
              </>
            ),
            value: '2',
            title: 'Third',
          },
        ]}
      ></Tabs>
    </div>
  );
};
