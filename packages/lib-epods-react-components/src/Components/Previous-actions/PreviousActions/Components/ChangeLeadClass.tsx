import styled from '../../../../styles/styled-components';
import React from 'react';

import { Badge } from '../../../../Components/Badge';
import { ArrowForward } from '../../../../Icons/ArrowForward';
import { Check } from '../../../../Icons/Check';

const ChangeLeadClass = () => {
  return (
    <ChangeLeadClassWrapper>
      <Badge backgroundColor="var(--epods--color-white)">A01G31/02</Badge>
      <ArrowForward style={{ color: 'var(--epods--color-bluegrey-600)' }} />
      <Check className="text-success" />
      <Badge backgroundColor="var(--epods--color-white)">A01G31/04</Badge>
    </ChangeLeadClassWrapper>
  );
};

const ChangeLeadClassWrapper = styled.div<{
  isGrid?: boolean;
}>`
  display: flex;
`;

export default ChangeLeadClass;
