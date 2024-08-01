import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '../../../../Components/Badge';
import { RoleIndicator } from '../../../../Components/Role-indicator';
import { ArrowForward } from '../../../../Icons/ArrowForward';

const TransferProposeClass = ({
  teamManager,
  newTeamManager,
  leadClass,
  newLeadClass,
  currentUserId,
}: {
  teamManager?: any;
  newTeamManager?: any;
  leadClass?: any;
  newLeadClass?: any;
  currentUserId?: string;
}) => {
  return (
    <TransferProposeClassWrapper>
      {newTeamManager && teamManager && (
        <>
          <RoleIndicator
            className="w-auto"
            asBadge
            clampLine={1}
            letterBreak
            size="mini"
            name={`${teamManager.firstName} ${teamManager.lastName}`}
            code="LM"
            outlined={teamManager?.id !== currentUserId}
            nameTooltipPlacement="right"
            tooltipPlacement="right"
          />
          <ArrowForward size="24px" className="m-auto" style={{ color: 'var(--epods--color-bluegrey-600)' }} />
          <RoleIndicator
            className="w-auto"
            asBadge
            clampLine={1}
            letterBreak
            size="mini"
            name={`${newTeamManager.firstName} ${newTeamManager.lastName}`}
            code="LM"
            outlined={newTeamManager?.id !== currentUserId}
            nameTooltipPlacement="right"
            tooltipPlacement="right"
          />
          <VerticalSeperator className="mr-xs ml-xs" />
        </>
      )}

      <ChangeLeadClass>
        <Badge className="my-auto mx-xs" backgroundColor="var(--epods--color-white)">
          {leadClass}
        </Badge>
        <ArrowForward size="24px" style={{ color: 'var(--epods--color-bluegrey-600)' }} />
        <Badge className="my-auto mx-xs" backgroundColor="var(--epods--color-white)">
          {newLeadClass}
        </Badge>
      </ChangeLeadClass>
    </TransferProposeClassWrapper>
  );
};

const VerticalSeperator: StyletronComponent<any> = styled('div', {
  borderLeft: '1px solid var(--epods--color-bluegrey-500)',
});

const TransferProposeClassWrapper: StyletronComponent<any> = styled('div', {
  display: 'flex',
});

const ChangeLeadClass: StyletronComponent<any> = styled('div', {
  display: 'inline-flex',
  alignItems: 'center',
  minWidth: 'max-content',
});

export default TransferProposeClass;
