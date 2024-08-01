import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { RoleIndicator } from '@epo/epods-react-components/lib/Components/Role-indicator';

const DivisionAllocation = ({
  firstExaminer,
  secondExaminer,
  chairperson,
  currentUserId,
}: {
  firstExaminer?: any;
  secondExaminer?: any;
  chairperson?: any;
  currentUserId?: string;
}) => {
  return (
    <DivisionAllocationWrapper>
      {firstExaminer && (
        <RoleIndicator
          className="mr-s w-auto"
          asBadge
          outlined={firstExaminer?.id !== currentUserId}
          letterBreak
          clampLine={1}
          clampHeight={40}
          size="mini"
          name={`${firstExaminer?.firstName} ${firstExaminer?.lastName}`}
          code="1E"
          nameTooltipPlacement="right"
          tooltipPlacement="right"
        />
      )}
      {secondExaminer && (
        <RoleIndicator
          className="mr-s w-auto"
          asBadge
          outlined={secondExaminer?.id !== currentUserId}
          letterBreak
          clampLine={1}
          clampHeight={40}
          size="mini"
          name={`${secondExaminer?.firstName} ${secondExaminer?.lastName}`}
          code="2E"
          nameTooltipPlacement="right"
          tooltipPlacement="right"
        />
      )}
      {chairperson && (
        <RoleIndicator
          className="w-auto"
          asBadge
          outlined={chairperson?.id !== currentUserId}
          letterBreak
          clampLine={1}
          clampHeight={40}
          size="mini"
          name={`${chairperson?.firstName} ${chairperson?.lastName}`}
          code="CH"
          nameTooltipPlacement="right"
          tooltipPlacement="right"
        />
      )}
    </DivisionAllocationWrapper>
  );
};

const DivisionAllocationWrapper: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  width: '100%',
});

export default DivisionAllocation;
