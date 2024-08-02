import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { COUNTRIES } from 'baseui/phone-input';
import React, { useEffect } from 'react';
import { PhoneInput, PhoneInputProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Button } from '../../Button';
import { FormControl } from '../../Form-control';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
  title: 'Forms/PhoneInput',
  component: PhoneInput,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ error, positive, disabled, size, warning, ...args }: PhoneInputProps) => {
  const [country, setCountry] = React.useState(COUNTRIES[args.country]);
  const [text, setText] = React.useState('');
  const myRef = React.createRef();
  const submitForm = () => {
    alert(`Phone number is: ${country.dialCode} ${text}`);
  };

  useEffect(() => {
    setCountry(COUNTRIES[args.country]);
  }, [args.country]);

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
        label={
          <>
            PhoneInput example <span className="regular">(optional)</span>
          </>
        }
      >
        <PhoneInput
          {...args}
          ref={myRef}
          country={country}
          text={text}
          size={size}
          warning={warning}
          disabled={disabled}
          onCountryChange={({ option }) => setCountry(option as any)}
          onTextChange={(e) => setText(e.currentTarget.value)}
        />
      </FormControl>
      <Button onClick={submitForm}>Submit</Button>
    </div>
  );
};
