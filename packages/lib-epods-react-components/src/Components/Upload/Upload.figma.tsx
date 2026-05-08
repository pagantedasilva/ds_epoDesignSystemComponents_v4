/**
 * Figma Code Connect mapping for FileUpload component
 *
 * Connected to: UI-kit-v4 FileUpload component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=3751-202608&t=C26OyOVYCOBPPGHv-0
 *
 * | prop          | comment                                                    |
 * |---------------|------------------------------------------------------------||
 * | dragDropLabel | Not used as prop in Figma so it cannot be used in code.    |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { FileUpload } from './index';

figma.connect(
  FileUpload,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=3751-202608&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { FileUpload } from '@epo/epods-react-components/lib/Components/Upload'"],
    props: {},
    example: ({}) => {
      return <FileUpload />;
    },
  }
);
