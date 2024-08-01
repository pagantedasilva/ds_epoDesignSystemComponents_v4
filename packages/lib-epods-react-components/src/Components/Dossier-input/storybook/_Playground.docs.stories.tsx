import React from 'react';

import { DossierInput, DossierInputProps } from '..';

import { FormControl } from '../../Form-control';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'EPO/DossierInput',
  component: DossierInput,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ searchResult, recentOpenedDossiers, error, ...args }: DossierInputProps) => {
  const [inputValue, setInputValue] = React.useState('');
  const [inputError, setInputError] = React.useState(error);
  const [debouncedInputValue, setDebouncedInputValue] = React.useState('');

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const onSubmit = function (e) {
    setDebouncedInputValue(inputValue);
    e.preventDefault();
  };

  const DEBOUNCE = 500;

  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedInputValue(inputValue);
    }, DEBOUNCE);
    return () => clearTimeout(timeoutId);
  }, [inputValue, DEBOUNCE]);

  React.useEffect(() => {
    const pattern1 = /^([a-zA-Z]{2,4})+([0-9])+$/;
    if (debouncedInputValue) {
      setInputError(!pattern1.test(debouncedInputValue));
    }
  }, [debouncedInputValue]);

  return (
    <div style={{ height: '360px' }}>
      <form onSubmit={onSubmit}>
        <FormControl
          label="Dossier input"
          error={inputError}
          caption={inputError ? 'ERROR following the pattern' : undefined}
        >
          <DossierInput
            {...args}
            searchResult={searchResult}
            recentOpenedDossiers={recentOpenedDossiers}
            onSelectDossier={(value) => {
              console.log('Dossier selected: ', value);
            }}
            onInputChange={(value) => {
              console.log('Input changed: ', value);
              handleInputChange(value);
            }}
          />
        </FormControl>
      </form>
    </div>
  );
};
