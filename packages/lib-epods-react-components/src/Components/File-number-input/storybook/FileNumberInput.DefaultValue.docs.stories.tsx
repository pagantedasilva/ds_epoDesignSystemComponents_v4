import React from 'react';

import { FileNumberInput, FileNumberInputProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';

import { Button } from '../../Button';

export default {
  title: 'EPO/FileNumberInput/Variants',
  component: FileNumberInput,
  argTypes: {},
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0.1-Button?node-id=558-39021&t=eeCcsiZ8NaY193P8-0', // <-- paste here!
    },
  },
};

export const FileNumberInputWithDefaultValue = ({ ...args }: FileNumberInputProps) => {
  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const [defaultValue, setDefaultValue] = React.useState('');
  const ref = React.useRef<HTMLDivElement>(null);

  return (
    <div className="p-m d-flex flex-column" style={{ height: '400px', zIndex: 2 }}>
      <p>
        <strong>Use case:</strong> Error message for dossier number
      </p>
      <p>
        <strong>Expected:</strong> Cursor is in the input, any interaction with the input removes the error message
      </p>
      <FileNumberInput
        {...args}
        ref={ref}
        dossiers={dossiers}
        inputPlaceholder="Enter file number"
        actionButtonTooltip="Open"
        onItemSelect={(item) => console.log('item selected', item)}
        onInputSelect={(value) => console.log('input selected', value)}
        onButtonClick={(value) => console.log('button clicked', value)}
        defaultValue={defaultValue}
      />
      <Button
        onClick={() => {
          async function fetchDossiers() {
            try {
              const defaultV: string = await new Promise((resolve, reject) => {
                setTimeout(() => resolve('EPABA'), 1000);
              });
              setDefaultValue(defaultV);
            } catch (error) {
              console.log('Error while fetching', error);
              setDefaultValue('error');
            }
          }
          fetchDossiers();
        }}
      >
        Update default value using props
      </Button>
      <Button onClick={() => ref.current.updateInputValue('bla')}>Update default value using parent component</Button>
    </div>
  );
};
