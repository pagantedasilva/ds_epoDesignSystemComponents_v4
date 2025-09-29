import React, { useState } from 'react';

import { Paginator } from '../index';
import { IDummyProps } from '../types';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Paginator',
  component: Paginator,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = (props: IDummyProps) => {
  const { rows = 10, template, totalRecords, rowsPerPageOptions } = props;

  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(rows);

  const urlParams = new URLSearchParams(document.location.search);
  const mockedParam = urlParams.get('template') || undefined;

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <div className="p-m" style={{ height: '220px' }}>
      <Paginator
        template={template != 'Label' ? template : mockedParam}
        totalRecords={totalRecords}
        first={customFirst}
        rows={customRows}
        onPageChange={onCustomPageChange}
        rowsPerPageOptions={rowsPerPageOptions}
      />
    </div>
  );
};
