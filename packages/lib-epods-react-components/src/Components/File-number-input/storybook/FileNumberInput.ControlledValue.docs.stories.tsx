import React from 'react';

import { FileNumberInput, FileNumberInputProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes, valueControlArgTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { Button } from '../../Button';

export default {
  title: 'EPO/FileNumberInput/Variants',
  id: 'file-number-input-playground-controlled-value',
  component: FileNumberInput,
  argTypes: { ...argTypes, ...valueControlArgTypes },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/y4uuRPB9gh8v8qxIVKr8Mt/UI-kit-v3?node-id=331-571215&p=f&t=NeZ9OlVCZ95M9hbl-0', // <-- paste here!
    },
  },
};

export const FileNumberInputWithControlledValue = ({ ...args }: FileNumberInputProps) => {
  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const [inputValue, setInputValue] = React.useState('');
  const [result, setResult] = React.useState('');

  return (
    <div className="p-m d-flex flex-column" style={{ height: '400px', zIndex: 2 }}>
      <p>
        <strong>Use case:</strong> Controlled component - parent has full control over input value
      </p>
      <p>
        <strong>Expected:</strong> Parent can programmatically set, clear, and control the input value
      </p>

      <FileNumberInput
        {...args}
        dossiers={dossiers}
        inputPlaceholder="Enter file number"
        actionButtonTooltip="Open"
        value={inputValue}
        onChange={(value) => setInputValue(value)}
        onItemSelect={(item) => {
          console.log('item selected', item);
          setResult(`Selected: ${item}`);
        }}
        onInputSelect={(value) => {
          console.log('input selected', value);
          setResult(`Input submitted: ${value}`);
        }}
        onButtonClick={(value) => {
          console.log('button clicked', value);
          setResult(`Button clicked with: ${value}`);
        }}
      />

      <p>Current input value: {inputValue}</p>
      {result && <p className="text-success">{result}</p>}

      <h3>Parent Control Buttons</h3>
      <div className="mt-m d-flex gap-s">
        <Button onClick={() => setInputValue('EP12345678')} className="me-s">
          Set specific value
        </Button>

        <Button onClick={() => setInputValue('')} className="me-s">
          Clear input
        </Button>

        <Button
          onClick={() => {
            const asyncOperationValue = 'EP99999999';
            setTimeout(() => {
              setInputValue(asyncOperationValue);
              setResult(`Value set from async operation ${asyncOperationValue}`);
            }, 1000);
          }}
          className="me-s"
        >
          Set value async
        </Button>

        <Button
          onClick={() => {
            if (inputValue.length < 5) {
              setResult('Value too short - minimum 5 characters');
            } else {
              setResult('Value is valid');
            }
          }}
        >
          Validate input
        </Button>
      </div>
    </div>
  );
};
