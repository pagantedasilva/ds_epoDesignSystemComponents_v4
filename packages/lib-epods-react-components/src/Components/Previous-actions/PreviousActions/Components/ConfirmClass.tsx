import { styled, StyletronComponent } from 'styletron-react';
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

const ConfirmClassWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex'
});

export default ConfirmClass;
