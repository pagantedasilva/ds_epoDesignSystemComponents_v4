import React from 'react';

import { Feedback as _Feedback, IPropTypes } from './FeedbackDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Feedback } from '..';

export default {
  title: 'Drupal/Overlays/Feedback',
  component: Feedback,
  argTypes: {
    theme: {
      table: { category: 'Theming and layout' },
      control: { type: 'select' },
      options: ['positive', 'info', 'warning', 'negative'],
    },
    closeable: { table: { category: 'Theming and layout' }, type: 'boolean' },
    displayBlock: { table: { category: 'Theming and layout' }, type: 'boolean' },
    displayTitleOnTooltip: { table: { category: 'Theming and layout' } },
    noEllipsis: { table: { category: 'Theming and layout' } },
    autoHideDuration: {
      table: { category: 'Theming and layout' },
      type: 'number',
      name: (
        <>
          {'autoHideDuration'} <small style={{ color: '#666' }}>{'(ms)'}</small>
        </>
      ),
    },
    title: { table: { category: 'Content' } },
    text: {
      table: { category: 'Content' },
      defaultValue: 'This is an example of a feedback message',
    },
    hideIcon: { table: { disable: true } },
    externalLink: { table: { disable: true } },
    link: { table: { category: 'Content' }, defaultValue: { text: `Undo`, url: 'javascript:void(0)' } },
    children: { table: { disable: true } },
    onClose: { table: { disable: true } },
    onBlur: { table: { disable: true } },
    onFocus: { table: { disable: true } },
    onMouseEnter: { table: { disable: true } },
    onMouseLeave: { table: { disable: true } },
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

export const PlaygroundLite = ({ text = 'This is an example of a feedback message', ...args }: IPropTypes) => {
  return (
    <div className="p-m my-0" style={{ height: '120px', paddingRight: '80px' }}>
      <Feedback {...args} text={text} />
    </div>
  );
};
