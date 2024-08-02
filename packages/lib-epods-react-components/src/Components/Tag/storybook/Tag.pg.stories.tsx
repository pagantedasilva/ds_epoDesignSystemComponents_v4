import React from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Tag, TagProps } from '..';
export default {
  title: 'Drupal/Information/Tag',
  component: Tag,
  argTypes: {
    closeable: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
    disabled: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
    isFocused: { table: { disable: true } },
    isHovered: { table: { disable: true } },
    variant: { table: { category: 'Theme and layout', disable: true } },
    theme: {
      table: { category: 'Theme and layout' },
      options: ['indigo', 'cyan', 'blue-grey', 'outline', 'outline-indigo', 'outline-cyan', 'outline-blue-grey'],
    },
    kind: { table: { disable: true } },
    size: {
      table: { category: 'Theme and layout' },
      control: { type: 'select' },
      options: ['default', 'compact'],
    },
    customColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
    textColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
    actionHoverColor: { table: { disable: true } },
    actionActiveColor: { table: { disable: true } },
    hoverColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
    activeColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
    actionIconColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
    children: { table: { disable: true } },
    title: { table: { disable: true } },
    onActionClick: { table: { disable: true } },
    onActionKeyDown: { table: { disable: true } },
    onClick: { table: { disable: true } },
    onKeyDown: { table: { disable: true } },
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

export const PlaygroundLite = (args: TagProps) => {
  const [showTag, setShowTag] = React.useState(true);
  return (
    <div className="p-m">
      {showTag && (
        <Tag
          {...args}
          size={args.size}
          onClick={() => console.log('onClick event')}
          onActionClick={() => setShowTag(false)}
        >
          {'This is a tag'}
        </Tag>
      )}
    </div>
  );
};
