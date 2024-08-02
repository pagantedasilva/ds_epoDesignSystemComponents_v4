import React from 'react';

import { FormControl } from '../../Form-control';
import { Textarea } from '..';
import { IPropTypes } from './TextareaDoc';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Textarea',
  component: Textarea,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ error, disabled, positive, size, warning, ...args }: IPropTypes) => {
  const [value, setValue] = React.useState('');
  const maxChars = 50;
  return (
    <div className="p-xs my-0">
      <FormControl
        error={error || value?.length > maxChars}
        disabled={disabled}
        positive={positive}
        warning={warning}
        size={size}
        label={
          <>
            Textarea: <span className="regular">(optional)</span>
          </>
        }
        caption={() => (
          <>
            Counter: {value?.length} / {maxChars}
          </>
        )}
      >
        <Textarea
          {...args}
          size={size}
          disabled={disabled}
          warning={warning}
          placeholder="Placeholder"
          id="textarea"
          value={value}
          onChange={(e: any) => setValue(e.target.value)}
        ></Textarea>
      </FormControl>
    </div>
  );
};
