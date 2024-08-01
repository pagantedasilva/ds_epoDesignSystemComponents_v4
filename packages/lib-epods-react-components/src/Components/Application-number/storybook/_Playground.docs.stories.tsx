import React from 'react';

import { ApplicationNumber } from '../index';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { IDummyProps } from '../types';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
  title: 'EPO/ApplicationNumber',
  component: ApplicationNumber,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  phase,
  number,
  language,
  dossierNumber,
  procedureType,
  publicationNumber,
}: IDummyProps) => (
  <div className="p-m">
    <ApplicationNumber
      procedureType={procedureType}
      number={number}
      phase={phase}
      language={language}
      dossierNumber={dossierNumber}
      publicationNumber={publicationNumber}
    />
  </div>
);
