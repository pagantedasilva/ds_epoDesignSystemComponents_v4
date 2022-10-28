import { styled, StyletronComponent } from 'styletron-react';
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

const RemoveClassWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex'
});

export default RemoveClassConfirmation;
