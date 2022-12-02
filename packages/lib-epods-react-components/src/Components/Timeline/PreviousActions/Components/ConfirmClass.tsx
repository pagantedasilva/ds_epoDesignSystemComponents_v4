import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '../../../../Components/Badge';
import { Check } from '../../../../Icons/Check';

const ConfirmClass = ({ leadClass } : { leadClass?: any }) => {
  return (
    <ConfirmClassWrapper>
      <Check className="text-success" />
      <Badge backgroundColor="var(--epods--color-white)">{leadClass}</Badge>
    </ConfirmClassWrapper>
  );
};

const ConfirmClassWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex'
});

export default ConfirmClass;
