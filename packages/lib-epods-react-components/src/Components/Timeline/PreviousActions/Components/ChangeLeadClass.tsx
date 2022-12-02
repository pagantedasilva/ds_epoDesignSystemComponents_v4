import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '../../../../Components/Badge';
import { ArrowForward } from '../../../../Icons/ArrowForward';
import { Check } from '../../../../Icons/Check';

const ChangeLeadClass = ({ leadClass, newLeadClass } : { leadClass?: any, newLeadClass?: any }) => {
  return (
    <ChangeLeadClassWrapper>
      <Badge backgroundColor="var(--epods--color-white)">{leadClass}</Badge>
      <ArrowForward style={{ color: 'var(--epods--color-bluegrey-600)' }} />
      <Check className="text-success" />
      <Badge backgroundColor="var(--epods--color-white)">{newLeadClass}</Badge>
    </ChangeLeadClassWrapper>
  );
};

const ChangeLeadClassWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex'
});

export default ChangeLeadClass;
