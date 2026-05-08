/**
 * Figma Code Connect mapping for ApplicationNumber component
 *
 * Connected to: UI-kit-v4 ApplicationNumber component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=18666-15309
 *
 * | prop                        | comment                                                                           |
 * |-----------------------------|-----------------------------------------------------------------------------------|
 * | dossierNumber               | Not mapped in Figma as a prop but used as a text layer with value.               |
 * | publicationNumber           | Not mapped in Figma as a prop but used as a text layer with value.               |
 * | receiving section office    | Missing in Figma but is present in code.                                          |
 * | default (phase)             | Missing in Figma but is present in code.                                          |
 * | undefined (phase)           | Missing in Figma but is present in code.                                          |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { ApplicationNumber } from './index';

figma.connect(ApplicationNumber, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=18666-15309', {
  imports: ["import { ApplicationNumber } from '@epo/epods-react-components/lib/Components/Application-number'"],
  props: {
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
    }),
    contextMenu: figma.boolean('hasMoreActions'),
    number: figma.string('Structure.content'),
    dossierNumber: figma.string(''),
    publicationNumber: figma.string(''),
    phase: figma.enum('Phase.type', {
      search: 'search',
      examination: 'examination',
      opposition: 'opposition',
      appeal: 'appeal',
      'post-grant': 'post grant',
      intake: 'intake',
    }),
    procedureType: figma.enum('Procedure.type', {
      PCT: 'PCT',
      EP: 'EP',
      'NS-BO': 'NS_BO',
      NS_FA: 'NS_FA',
      NS_FS: 'NS_FS',
      NS_GO: 'NS_GO',
      NS_RO: 'NS_RO',
      NS_CO: 'NS_CO',
      NS_JO: 'NS_IO',
      NS_MO: 'NS_MO',
      NS_SN: 'NS_SN',
      NS_LT: 'NS_LT',
      NS_NO: 'NS_NO',
      NS_TO: 'NS_TO',
      NS_DEFAULT: 'NS_default',
    }),
    language: figma.string('Language.language'),
  },
  example: ({ size, contextMenu, number, dossierNumber, publicationNumber, phase, procedureType, language }) => {
    return (
      <ApplicationNumber
        size={size}
        contextMenu={contextMenu}
        number={number}
        dossierNumber={dossierNumber}
        publicationNumber={publicationNumber}
        phase={phase}
        procedureType={procedureType}
        language={language}
      />
    );
  },
});
