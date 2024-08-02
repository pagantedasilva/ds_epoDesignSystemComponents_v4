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

export const FileNumberInputErrorState = ({ ...args }: FileNumberInputProps) => {
  return (
    <div className="p-m d-flex justify-content-center flex-column" style={{ height: '400px', zIndex: 2 }}>
      <p>
        <strong>Use case:</strong> Error message for dossier number
      </p>
      <p>
        <strong>Expected:</strong> Cursor is in the input, any interaction with the input removes the error message
      </p>
      <FileNumberInput
        {...args}
        dossiers={['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899']}
        errorMessage="There are no results for [EP123456789]. Please check your entry. We need so long message because we test the case whne the error message has more than 3 lines."
      />
    </div>
  );
};
