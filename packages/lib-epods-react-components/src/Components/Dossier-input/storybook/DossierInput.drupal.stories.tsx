import React, { useState } from 'react';
import { StyleObject } from 'styletron-standard';

import { DossierInput, DossierInputProps } from '..';
import { Button } from '../../Button';
import { FormControl } from '../../Form-control';
import { DossierOption } from '../types';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Tooltip } from '../../Tooltip';
import { MIcon } from '../../Icon';
import { Help } from '../../../Icons/Help';

export default {
  title: 'Drupal/Forms/DossierInput',
  component: DossierInput,
  argTypes: {
    readOnly: { table: { category: 'Options' } },
    error: { table: { category: 'Options' } },
    disabled: { table: { category: 'Options' } },
    positive: { table: { category: 'Options' } },
    firstUsage: { table: { category: 'Options' } },
    searchValue: { table: { category: 'Options' } },
    externalLink: { table: { category: 'Options' } },
    externalLinkLabel: { table: { category: 'Options' } },
    learnMoreLink: { table: { category: 'Options' } },
    learnMoreLinkLabel: { table: { category: 'Options' } },
    displayCheckboxValue: { table: { category: 'Options' } },
    searchResult: { table: { category: 'Options' } },
    recentOpenedDossiers: { table: { category: 'Options' } },
    onChangeDisplayCheckbox: { table: { category: 'Events' } },
    onSearchTrigger: { table: { category: 'Events' } },
    onSelectDossier: { table: { category: 'Events' } },
    ...getStorybookBaseTableConfig,
    ...getStorybookFormTableConfig,
  },
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

const searchResults: DossierOption[] = [
  { label: 'EP1231240', id: 1 },
  { label: 'EX1231321', id: 2 },
  { label: 'EX1231323', id: 3 },
  { label: 'EX1231324', id: 4 },
  { label: 'EX1231325', id: 5 },
  { label: 'EX1231326', id: 6 },
  { label: 'EX1231327', id: 7 },
  { label: 'EX1231328', id: 8 },
  { label: 'EX1231329', id: 9 },
];

export const Info = () => {
  return (
    <DossierInput
      searchResult={searchResults}
      onSelectDossier={(value) => {
        console.log('Dossier selected: ', value);
      }}
      onSearchTrigger={(value) => {
        console.log('onSearchTrigger', value);
      }}
      data-testid="epo-dossier-input"
    />
  );
};

export const OpenButton = () => {
  const [dossierId, setDossierId] = React.useState<string>('');
  const [dossierInputHasError, setDossierInputHasError] = React.useState<boolean>(false);
  const results: DossierOption[] = [
    { label: 'EP12345678', id: 1 },
    { label: 'EX12324723', id: 2 },
    { label: 'EX12313233', id: 3 },
    { label: 'EX12313241', id: 4 },
    { label: 'EX12313254', id: 5 },
    { label: 'EX12313265', id: 6 },
    { label: 'EX12313278', id: 7 },
    { label: 'EX12313289', id: 8 },
    { label: 'EX12313293.2', id: 9 },
  ];

  const handleTextFieldChange = (value: DossierOption) => {
    setDossierId(value?.label as string);
    setDossierInputHasError(false);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    alert(`Dossier selected: ${dossierId}`);
  };

  const checkValidity = (value: string) => {
    setDossierInputHasError(!/(\D*\d){8}/.test(value));
  };
  const noResultsMsgTemplate = () => {
    return (
      <div>
        <p
          className="mb-0 text-left"
          style={{ color: 'var(--epods--color-grey-950)', marginTop: 'var(--epods--space-inset-s)' }}
        >
          No matches found.
        </p>
      </div>
    );
  };

  return (
    <>
      <FormControl
        error={dossierInputHasError}
        caption={
          dossierInputHasError && (
            <>
              <div className="d-flex align-items-center">
                <MIcon icon="error" />
                <p className="ml-s mr-s mt-0 mb-0">Correct the format</p>
              </div>
            </>
          )
        }
      >
        <form className="d-flex align-items-center" onSubmit={handleSubmit}>
          <DossierInput
            placeholder="Select/enter dossier number"
            searchResult={results}
            onSelectDossier={handleTextFieldChange}
            onSearchTrigger={(value) => {
              setDossierId(value);
              checkValidity(value);
            }}
            noResultMsg={noResultsMsgTemplate()}
            error={dossierInputHasError}
            customButton
          />
        </form>
      </FormControl>
    </>
  );
};

export const Disabled = () => {
  return (
    <DossierInput
      disabled
      searchResult={searchResults}
      onSelectDossier={(value) => console.log('Dossier selected: ', value)}
    />
  );
};

export const Positive = () => {
  return (
    <DossierInput
      positive
      searchResult={searchResults}
      initialValue={{ label: 'EX1231321', id: 2 }}
      onSelectDossier={(value) => console.log('Dossier selected: ', value)}
    />
  );
};

export const Error = () => {
  return (
    <DossierInput
      searchResult={searchResults}
      error
      initialValue={{ label: 'EX1231321', id: 2 }}
      onSelectDossier={(value) => console.log('Dossier selected: ', value)}
    />
  );
};

export const ReadOnly = () => {
  return (
    <DossierInput
      searchResult={searchResults}
      readOnly
      initialValue={{ label: 'EX1231321', id: 2 }}
      onSelectDossier={(value) => console.log('Dossier selected: ', value)}
    />
  );
};

export const NoResults = () => {
  return (
    <DossierInput
      searchResult={[]}
      recentOpenedDossiers={[]}
      onSelectDossier={(value) => console.log('Dossier selected: ', value)}
      externalLink="https://example.com"
    />
  );
};

export const FirstUsage = (args: DossierInputProps) => {
  const [value, setValue] = useState<any>(false);

  return (
    <DossierInput
      searchResult={[]}
      firstUsage
      onSelectDossier={(value) => console.log('Dossier selected: ', value)}
      displayCheckboxValue={value}
      learnMoreLink="https://example.com"
      onChangeDisplayCheckbox={(e) => {
        setValue(e.target.checked);
        console.log("Don't display checkbox changed: ", e.target.checked);
      }}
    />
  );
};
export const test = (args: DossierInputProps) => {
  const recentOpenedDossiers: DossierOption[] = [{ label: 'EX1231321', id: 'r1' }];
  return (
    <DossierInput
      searchResult={searchResults}
      recentOpenedDossiers={recentOpenedDossiers}
      onSearchTrigger={(value) => console.log('searching...', value)}
      onSelectDossier={(value) => console.log('Dossier selected: ', value)}
      data-testid="epo-dossier-input"
    />
  );
};
