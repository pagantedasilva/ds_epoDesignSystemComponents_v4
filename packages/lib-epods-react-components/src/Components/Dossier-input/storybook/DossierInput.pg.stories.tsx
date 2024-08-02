import React from 'react';

import { DossierInput, DossierInputProps } from '..';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { FormControl } from '../../Form-control';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Drupal/Forms/DossierInput1',
  component: DossierInput,
  argTypes: {
    readOnly: { table: { category: 'Options' } },
    error: { table: { category: 'Options' } },
    disabled: { table: { category: 'Options' } },
    positive: { table: { category: 'Options' } },
    firstUsage: { table: { category: 'Options' } },
    overrides: { table: { disable: true } },
    searchValue: { table: { disable: true } },
    externalLink: { table: { disable: true } },
    externalLinkLabel: { table: { disable: true } },
    learnMoreLink: { table: { disable: true } },
    learnMoreLinkLabel: { table: { disable: true } },
    displayCheckboxValue: { table: { disable: true } },
    size: { table: { disable: true } },
    searchResult: {
      table: { disable: true },
      defaultValue: [
        { label: 'EP123124', id: 'EP123124' },
        { label: 'EX1241321', id: 'EX1241321' },
        { label: 'EX1231381', id: 'EX1231381' },
        { label: 'EX1831321', id: 'EX1831321' },
        { label: 'EX2235324', id: 'EX2235324' },
        { label: 'EX1231321', id: 'EX1231321' },
        { label: 'EX1131321', id: 'EX1131321' },
        { label: 'EX4231329', id: 'EX4231329' },
        { label: 'EX1231321', id: 'EX1231321' },
        { label: 'EX1231323', id: 'EX1231323' },
      ],
    },
    recentOpenedDossiers: { table: { disable: true }, defaultValue: [{ label: 'EX1231321', id: 'r1' }] },
    onChangeDisplayCheckbox: { table: { disable: true } },
    onSearchTrigger: { table: { disable: true } },
    onSelectDossier: { table: { disable: true } },
    initialValue: { table: { disable: true } },
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({ searchResult, recentOpenedDossiers, ...args }: DossierInputProps) => {
  return (
    <div style={{ height: '360px' }}>
      <FormControl label="Enter dossier number">
        <DossierInput
          {...args}
          searchResult={searchResult}
          recentOpenedDossiers={recentOpenedDossiers}
          onSelectDossier={(value) => console.log('Dossier selected: ', value)}
        />
      </FormControl>
    </div>
  );
};
