import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { RoleIndicator } from '../../../../Components/Role-indicator';

const DivisionAllocation = ({
  grid,
}: {
  grid?: boolean;
}) => {
  return (
    <DivisionAllocationWrapper>
      <RoleIndicator 
        className="mr-s w-auto" 
        asBadge 
        letterBreak
        clampLine={1}
        clampHeight={40}
        // onlyAvatar={grid} 
        size="mini" 
        name="Maierean Florinel" 
        code="1E"/>
      <RoleIndicator 
        className="mr-s w-auto"
        asBadge 
        letterBreak
        clampLine={1} 
        clampHeight={40}
        // onlyAvatar={grid} 
        size="mini" 
        name="Maierean Florinel" code="2E"/>
      <RoleIndicator 
      className="w-auto"
        asBadge 
        letterBreak
        clampLine={1} 
        clampHeight={40}
        // onlyAvatar={grid} 
        size="mini" 
        name="Maierean Florinel" 
        code="CH"/>
    </DivisionAllocationWrapper>
  );
};

const DivisionAllocationWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
  width: '100%'
});

export default DivisionAllocation;
