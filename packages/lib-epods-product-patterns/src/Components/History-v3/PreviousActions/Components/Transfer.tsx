import { styled } from 'styletron-react';
import React from 'react';

import { RoleIndicator } from '@epo/epods-react-components/lib/Components/Role-indicator';
import { Badge } from '@epo/epods-react-components/lib/Components/Badge';
import { getUserRole } from '../../utils';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export interface TransferProps {
  proposer?: Person;
  newProposer?: Person;
  teamManager?: Person;
  newTeamManager?: Person;
  leadClass?: string;
  newLeadClass?: string;
  currentUserId?: string;
}

interface Person {
  id: string;
  firstName: string;
  lastName: string;
  role?: string;
}

const Transfer = ({
  proposer,
  newProposer,
  teamManager,
  newTeamManager,
  leadClass,
  newLeadClass,
  currentUserId,
}: TransferProps) => {
  const renderRoleIndicator = (person: Person, isDestination = false) => (
    <RoleIndicator
      style={isDestination ? { marginLeft: '1px', width: 'auto' } : { width: 'auto' }}
      asBadge
      outlined={person?.id !== currentUserId}
      clampLine={1}
      letterBreak
      size="mini"
      name={`${person?.firstName} ${person?.lastName}`}
      code={getUserRole(person?.role || 'MANAGER')}
      nameTooltipPlacement="right"
      tooltipPlacement="right"
    />
  );

  const badgeStyle = {
    marginTop: 'auto',
    marginBottom: 'auto',
    marginRight: 'var(--epods--space-inset-xs)',
    marginLeft: 'var(--epods--space-inset-xs)',
  };

  return (
    <TransferWrapper>
      {proposer && renderRoleIndicator(proposer)}
      {teamManager && renderRoleIndicator(teamManager)}
      <MIcon
        icon="arrow_forward"
        size="medium"
        style={{ color: 'var(--epods--history-icon-color-bg)', margin: 'auto 0' }}
      />
      {newProposer && renderRoleIndicator(newProposer, true)}
      {newTeamManager && renderRoleIndicator(newTeamManager, true)}

      {(leadClass || newLeadClass) && (
        <>
          <VerticalSeparator />
          <ChangeLeadClass>
            {leadClass && (
              <Badge style={badgeStyle} backgroundColor="var(--epods--history-color-bg)">
                {leadClass}
              </Badge>
            )}
            {newLeadClass && (
              <MIcon icon="arrow_forward" size="medium" style={{ color: 'var(--epods--history-icon-color-bg)' }} />
            )}
            {newLeadClass && (
              <Badge style={badgeStyle} backgroundColor="var(--epods--history-color-bg)">
                {newLeadClass}
              </Badge>
            )}
          </ChangeLeadClass>
        </>
      )}
    </TransferWrapper>
  );
};

const ChangeLeadClass = styled('div', {
  display: 'inline-flex',
  alignItems: 'center',
  minWidth: 'max-content',
});

const VerticalSeparator = styled('div', {
  borderLeft: '1px solid var(--epods--color-bluegrey-500)',
  marginRight: 'var(--epods--space-inset-xs)',
  marginLeft: 'var(--epods--space-inset-xs)',
});

const TransferWrapper = styled('div', {
  display: 'flex',
});

export default Transfer;
