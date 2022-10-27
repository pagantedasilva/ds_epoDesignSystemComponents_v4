import styled from '../../../../styles/styled-components';
import React from 'react';

import { Badge } from '../../../../Components/Badge';
import { Check } from '../../../../Icons/Check';

const ConfirmClass = () => {
  return (
    <ConfirmClassWrapper>
      <Check className="text-success" />
      <Badge backgroundColor="var(--epods--color-white)">A01G31/04</Badge>
    </ConfirmClassWrapper>
  );
};

const ConfirmClassWrapper = styled.div<{
  isGrid?: boolean;
}>`
  display: flex;

`;

export default ConfirmClass;
