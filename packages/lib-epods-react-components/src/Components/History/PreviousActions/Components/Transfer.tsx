import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { RoleIndicator } from '../../../../Components/Role-indicator';
import { ArrowForward } from '../../../../Icons/ArrowForward';

export interface TransferProps {
  proposer?: any;
  newProposer?: any;
  teamManager?: any;
  newTeamManager?: any;
  currentUserId?: string;
}

const Transfer = ({ proposer, newProposer, teamManager, newTeamManager, currentUserId }: TransferProps) => {
  const renderRoleIndicatorSource = (source: any) => (
    <RoleIndicator
      className="w-auto"
      asBadge
      outlined={source?.id !== currentUserId}
      clampLine={1}
      letterBreak
      size="mini"
      name={`${source?.firstName} ${source?.lastName}`}
      code="LM"
      nameTooltipPlacement="right"
      tooltipPlacement="right"
    />
  );

  const renderRoleIndicatorDestination = (target: any) => (
    <RoleIndicator
      className="w-auto"
      style={{ marginLeft: '1px !important' }}
      asBadge
      outlined={target?.id !== currentUserId}
      clampLine={1}
      letterBreak
      size="mini"
      name={`${target?.firstName} ${target?.lastName}`}
      code="LM"
      nameTooltipPlacement="right"
      tooltipPlacement="right"
    />
  );

  return (
    <TransferWrapper>
      {proposer && renderRoleIndicatorSource(proposer)}
      {teamManager && renderRoleIndicatorSource(teamManager)}
      <ArrowForward
        size="24px"
        style={{
          color: 'var(--epods--color-bluegrey-600)',
          margin: 'auto 0',
        }}
      />
      {newProposer && renderRoleIndicatorDestination(newProposer)}
      {newTeamManager && renderRoleIndicatorDestination(newTeamManager)}
    </TransferWrapper>
  );
};

const TransferWrapper: StyletronComponent<any> = styled('div', {
  display: 'flex',
  alignItems: 'center',
  minWidth: 'max-content',
});

export default Transfer;
