import { styled, StyletronComponent } from 'styletron-react';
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

const ChangeLeadClassWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex'
});

export default ChangeLeadClass;
