/**
 * Figma Code Connect mapping for FileNumberInput component
 *
 * Connected to: UI-kit-v4 FileNumberInput component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=4078-369791&t=C26OyOVYCOBPPGHv-0
 *
 * Note: FileNumberInput is an input component with dropdown suggestions for file numbers.
 *
 * | prop             | comment                                                                                              |
 * |------------------|------------------------------------------------------------------------------------------------------|
 * | dossiers         | Hardcoded as it's a data array not available from Figma.                                             |
 * | contextMenuItems | Required when enableContextMenu is true. Hardcoded as data not available from Figma.                 |
 * | hasIconLeft      | Prop is in Figma but not in code.                                                                    |
 * | errorMessage     | Unable to represent actual error message from Figma since it is not handled via props.               |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { FileNumberInput } from './index';

figma.connect(
  FileNumberInput,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=4078-369791&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { FileNumberInput } from '@epo/epods-react-components/lib/Components/File-number-input'"],
    props: {
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      enableContextMenu: figma.boolean('hasMoreButton'),
      isErrorDisplayedAsOverlay: figma.enum('state', {
        'error overlay': true,
      }),
      inputPlaceholder: figma.string('Selection.placeholderContent'),
      defaultValue: figma.string('Selection.normalContent'),
    },
    example: ({ size, enableContextMenu, isErrorDisplayedAsOverlay, inputPlaceholder, defaultValue }) => {
      const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', 'EP16188638'];

      const contextMenuItems = enableContextMenu
        ? [
            { label: 'Open in new tab', iconBefore: 'open_in_new' },
            { label: 'Ansera', href: '//www.example.com/ansera' },
            { label: 'DFR', href: '//www.example.com/dfr' },
          ]
        : undefined;

      return (
        <FileNumberInput
          size={size}
          dossiers={dossiers}
          inputPlaceholder={inputPlaceholder}
          defaultValue={defaultValue}
          enableContextMenu={enableContextMenu}
          contextMenuItems={contextMenuItems}
          isErrorDisplayedAsOverlay={isErrorDisplayedAsOverlay}
          errorMessage={isErrorDisplayedAsOverlay ? 'Error message' : undefined}
        />
      );
    },
  }
);
