import React from 'react';

import { FileNumberInput, FileNumberInputProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';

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
      url: 'https://www.figma.com/file/y4uuRPB9gh8v8qxIVKr8Mt/branch/GHxUERk9wdzzukVJtyddH4/UI-kit-3.1---Next-(BETA)?type=design&node-id=5668-11578&mode=design&t=6gf4OP4Q5tpEieDX-0', // <-- paste here!
    },
  },
};

export const FileNumberInputErrorStateBasedOnBackend = ({ ...args }: FileNumberInputProps) => {
  const [errorMessage, setErrorMessage] = React.useState('');

  async function fetchDossiers() {
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => reject('Promise - Dossier number failed loading'), 1000);
      });
    } catch (error) {
      setErrorMessage(error);
    }
  }

  return (
    <div className="p-m d-flex justify-content-center flex-column" style={{ height: '400px', zIndex: 2 }}>
      <p>
        <strong>Use case:</strong> user selects a value from the list and then there is an error message coming back
        from the server
      </p>
      <p>
        <strong>Expected:</strong> Error message is diplayed after the value is selected
      </p>
      <FileNumberInput
        {...args}
        dossiers={['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899']}
        onInputSelect={async (item) => {
          console.log('item selected', item);

          await fetchDossiers();
        }}
        onButtonClick={async (item) => {
          console.log('item selected', item);

          await fetchDossiers();
        }}
        onItemSelect={async (item) => {
          console.log('item selected', item);

          await fetchDossiers();
        }}
        errorMessage={errorMessage}
      />
    </div>
  );
};
