/**
 * Figma Code Connect mapping for Paginator component
 *
 * Connected to: UI-kit-v4 Paginator component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=332-74600&t=C26OyOVYCOBPPGHv-0
 *
 * | prop      | comment                                                                                          |
 * |-----------|--------------------------------------------------------------------------------------------------|
 * | isPhantom | Available only in Figma and not in code.                                                         |
 * | template  | In code there is only template prop available but we don't have such template options in Figma.  |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Paginator } from './index';

figma.connect(
  Paginator,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=332-74600&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Paginator } from '@epo/epods-react-components/lib/Components/Paginator'"],
    props: {},
    example: ({}) => {
      return <Paginator template="ItemsLabel" totalRecords={53} first={20} rows={10} />;
    },
  }
);
