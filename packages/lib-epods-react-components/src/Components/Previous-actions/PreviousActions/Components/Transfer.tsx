import styled from '../../../../styles/styled-components';
import React from 'react';

import { RoleIndicator } from '../../../../Components/Role-indicator';
import { ArrowForward } from '../../../../Icons/ArrowForward';

const Transfer = ({
  grid,
}: {
  grid?: boolean;
}) => {
  return (
    <TransferWrapper>
      <RoleIndicator 
        className="w-auto"
        asBadge
        // onlyAvatar={grid}
        clampLine={1}
        letterBreak
        size="mini"
        name="Maierean Florinel" 
        code="LM"
        outlined={false}
      />
      <ArrowForward className="m-auto" style={{ color: 'var(--epods--color-bluegrey-600)' }}/>
      <RoleIndicator 
        className="w-auto"
        asBadge
        // onlyAvatar={grid}
        clampLine={1}
        letterBreak
        size="mini"
        name="Maierean Florinel" 
        code="LM"
      />
    </TransferWrapper>
  );
};

const TransferWrapper = styled.div<{
  isGrid?: boolean;
}>`
  display: flex;
`;

export default Transfer;
