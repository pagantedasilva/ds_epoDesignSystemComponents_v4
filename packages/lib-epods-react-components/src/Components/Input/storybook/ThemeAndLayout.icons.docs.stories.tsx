import React, { useState } from 'react';

import { Input, InputProps } from '..';
import { FormControl } from '../../Form-control';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { useStyletron } from '../../../Themes';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Input/Theme and layout/Icons',
  component: Input,
  argTypes: argTypes,
  parameters: {
    actions: {
      //argTypesRegex: '^on.*',
      //handles: ['mouseover', 'click .btn'],
    },
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const Icons = (args: InputProps) => {
  return (
    <div className="d-flex flex-wrap">
      <div className="w-6-24 pr-m">
        <FormControl label={'Default'} caption={() => 'With icon'}>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" iconBefore="search" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Disabled'} caption={() => 'With icon'} disabled>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" iconBefore="search" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'ReadOnly'} caption={() => 'With icon'}>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly iconBefore="search" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Error'} caption={() => 'With icon'} error>
          <Input size={args.size} iconBefore="search" placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Positive'} caption={() => 'With icon'} positive>
          <Input size={args.size} iconBefore="search" placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Warning'} warning caption={() => 'With icon'}>
          <Input size={args.size} iconBefore="search" placeholder="Placeholder" aria-label="Real label" warning />
        </FormControl>
      </div>
    </div>
  );
};
