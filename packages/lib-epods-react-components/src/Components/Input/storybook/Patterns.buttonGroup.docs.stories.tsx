import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Input, InputProps } from '..';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Forms/Input/Patterns/Group',
  component: Input,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const Group = ({ error, positive, disabled, size, warning, ...args }: InputProps) => {
  const [value, setValue] = useState('Default');
  const myRef = React.createRef();
  const [css] = useStyletron();
  return (
    <div
      className="d-flex align-items-stretch p-relative"
      style={{
        width: '250px',
      }}
    >
      <Input
        {...args}
        ref={myRef}
        tabIndex={0}
        name="name"
        id="id-input"
        data-test="test"
        value={value}
        aria-label="Real label"
        warning={warning}
        disabled={disabled}
        className={
          'rounded-0 rounded-left border-right-0 ' + css({ ':focus-within': { position: 'relative', zIndex: 1 } })
        }
        onChange={(e: any) => {
          setValue(e.target.value);
          console.log(myRef);
        }}
      />
      <Button iconBefore="warning" theme="tertiary" shape="last" />
    </div>
  );
};
