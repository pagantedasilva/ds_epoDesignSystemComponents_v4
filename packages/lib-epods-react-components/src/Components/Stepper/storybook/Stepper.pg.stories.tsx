import React from 'react';
import { Stepper } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ISmartProps } from '../types';

export default {
  title: 'Drupal/Navigation/Stepper',
  component: Stepper,
  argTypes: {
    id: { table: { disable: true } },
    activeIndex: { table: { disable: true } },
    model: { table: { disable: true } },
    readOnly: { table: { category: 'Content' }, defaultValue: false },
    icon: { table: { category: 'Content' }, control: { type: 'text' }, defaultValue: "'mode_edit'" },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
    onSelect: { table: { disable: true } },
    testId: { table: { disable: true } },
    variant: { table: { category: 'Content' }, defaultValue: 'dot' },
    ref: { table: { disable: true } },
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

export const PlaygroundLite = ({ activeIndex, model, variant, readOnly, icon, ...args }: ISmartProps) => {
  //const [activeIndex] = React.useState(1);
  const [_activeIndex, _setActiveIndex] = React.useState(1);
  const items = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Payment' }, { label: 'Confirmation' }];

  return (
    <div
      className="p-m my-0"
      style={{
        width: '500px',
        height: '250px',
      }}
    >
      <Stepper
        model={items}
        onSelect={(event: any) => {
          console.log(event.index);
          _setActiveIndex(event.index);
        }}
        activeIndex={_activeIndex}
        variant={variant}
        icon={icon}
        readOnly={readOnly}
      />
    </div>
  );
};
