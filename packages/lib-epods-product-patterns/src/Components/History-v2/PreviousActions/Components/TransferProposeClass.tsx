import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '@epo/epods-react-components/lib/Components/Badge';
import { RoleIndicator } from '@epo/epods-react-components/lib/Components/Role-indicator';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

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
          <MIcon
            icon="arrow_forward"
            size="24px"
            className="m-auto"
            style={{ color: 'var(--epods--history-subheader-color-text)' }}
          />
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
        <Badge className="my-auto mx-xs" backgroundColor="var(--epods--history-color-bg)">
          {leadClass}
        </Badge>
        <MIcon icon="arrow_forward" size="24px" style={{ color: 'var(--epods--history-subheader-color-text)' }} />
        <Badge className="my-auto mx-xs" backgroundColor="var(--epods--history-color-bg)">
          {newLeadClass}
        </Badge>
      </ChangeLeadClass>
    </TransferProposeClassWrapper>
  );
};

const VerticalSeperator: StyletronComponent<any, any> = styled('div', {
  borderLeft: '1px solid var(--epods--color-bluegrey-500)',
});

const TransferProposeClassWrapper: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
});

const ChangeLeadClass: StyletronComponent<any, any> = styled('div', {
  display: 'inline-flex',
  alignItems: 'center',
  minWidth: 'max-content',
});

export default TransferProposeClass;
