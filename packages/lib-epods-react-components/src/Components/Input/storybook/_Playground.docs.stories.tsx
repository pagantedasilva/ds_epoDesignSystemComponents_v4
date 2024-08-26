import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Input, InputProps } from '..';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Input',
  component: Input,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ error, positive, disabled, size, warning, ...args }: InputProps) => {
  const [value, setValue] = useState('Default');
  const myRef = React.createRef();
  return (
    <div
      className="p-xs my-0"
      style={{
        width: '400px',
      }}
    >
      <FormControl
        caption="Optional help text"
        error={error}
        positive={positive}
        disabled={disabled}
        warning={warning}
        size={size}
        label={
          <>
            Input example <span className="regular">(optional)</span>
          </>
        }
      >
        <Input
          {...args}
          ref={myRef}
          tabIndex={0}
          name="name"
          id="id-input"
          data-test="test"
          value={value}
          size={size}
          aria-label="Real label"
          warning={warning}
          disabled={disabled}
          onChange={(e: any) => {
            setValue(e.target.value);
            console.log(myRef);
          }}
        />
      </FormControl>
    </div>
  );
};
