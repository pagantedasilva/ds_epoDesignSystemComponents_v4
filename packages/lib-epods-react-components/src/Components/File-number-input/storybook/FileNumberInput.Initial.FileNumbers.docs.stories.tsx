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
      url: 'https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0.1-Button?node-id=558-39021&t=eeCcsiZ8NaY193P8-0', // <-- paste here!
    },
  },
};

export const FileNumberInputDossiers = ({ ...args }: FileNumberInputProps) => {
  const [dossiers, setDossiers] = React.useState<String[]>([]);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    async function fetchDossiers() {
      try {
        const defaultV: string = await new Promise((resolve, reject) => {
          setTimeout(
            () => resolve(['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899']),
            1000
          );
        });
        setDossiers(defaultV);
      } catch (error) {
        console.log('Error while fetching', error);
      }
    }
    fetchDossiers();
  }, []);

  return (
    <div className="p-m d-flex flex-column" style={{ height: '400px', zIndex: 2 }}>
      <p>
        <strong>Use case:</strong> Initially, the list is empty, autofocus is enabled but, the list is not displayed due
        to the empty list.{' '}
      </p>
      <p>
        <strong>Expected:</strong> List must be open when dossier API returns new data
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
      />
    </div>
  );
};
