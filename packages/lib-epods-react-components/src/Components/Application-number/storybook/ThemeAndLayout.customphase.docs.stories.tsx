import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { ApplicationNumber } from '../index';
import { CustomPhase } from '../types';

export default {
  title: 'EPO/ApplicationNumber/ThemeAndLayout/CustomPhase',
  component: ApplicationNumber,
  args: {
    story: 'dev',
  },
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

const customPhase1: CustomPhase = {
  label: 'Limitation Procedure',
  code: 'L',
  color: 'var(--epods--color-grey-0)',
  backgroundColor: 'var(--epods--color-deeporange-500)',
};

const customPhase2: CustomPhase = {
  label: 'Revocation',
  code: 'R',
  color: 'var(--epods--color-grey-0)',
  backgroundColor: 'var(--epods--color-teal-700)',
};

const customPhase3: CustomPhase = {
  label: 'Custom Phase A',
  code: 'A',
  color: 'var(--epods--color-grey-0)',
  backgroundColor: 'var(--epods--color-purple-700)',
};

const customPhase4: CustomPhase = {
  label: 'Custom Phase B',
  code: 'B',
  color: 'var(--epods--color-grey-900)',
  backgroundColor: 'var(--epods--color-yellow-500)',
};

export const CustomPhaseVariants = () => (
  <div className="p-m d-flex flex-column" style={{ gap: 'var(--epods--space-inset-l)' }}>
    <ApplicationNumber phase={customPhase1} procedureType="EP" number="EP 1234 567 89" />
    <ApplicationNumber phase={customPhase2} procedureType="PCT" number="PCT 1234 567 89" />
    <ApplicationNumber phase={customPhase3} procedureType="EP" number="EP 1234 567 89" />
    <ApplicationNumber phase={customPhase4} procedureType="PCT" number="PCT 1234 567 89" />
  </div>
);

export const CustomPhaseWithDossier = () => (
  <div className="p-m d-flex flex-column gap-l" >
    <ApplicationNumber phase={customPhase1} procedureType="EP" number="EP 1234 567 89" dossierNumber="SA 154 38987" />
    <ApplicationNumber
      phase={customPhase2}
      procedureType="PCT"
      number="PCT 9876 543 21"
      dossierNumber="SA 154 99001"
      size="compact"
    />
  </div>
);
