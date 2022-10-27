import styled from '../../../../styles/styled-components';
import React from 'react';

import { Badge } from '../../../../Components/Badge';
import { Close } from '../../../../Icons/Close';

const RemoveClassConfirmation = () => {
  return (
    <RemoveClassWrapper>
      <Close className="text-danger" />
      <Badge backgroundColor="var(--epods--color-white)">A01G31/04</Badge>
    </RemoveClassWrapper>
  );
};

const RemoveClassWrapper = styled.div<{
  isGrid?: boolean;
}>`
  display: flex;
`;

export default RemoveClassConfirmation;
