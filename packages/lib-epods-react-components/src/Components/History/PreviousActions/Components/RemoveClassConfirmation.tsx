import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '../../../../Components/Badge';
import { Close } from '../../../../Icons/Close';

const RemoveClassConfirmation = ({ leadClass }: { leadClass?: any }) => {
  return (
    <RemoveClassWrapper>
      <Close className="text-danger" size="24px" />
      <Badge className="my-auto ml-xs" backgroundColor="var(--epods--color-white)">
        {leadClass}
      </Badge>
    </RemoveClassWrapper>
  );
};

const RemoveClassWrapper: StyletronComponent<any> = styled('div', {
  display: 'flex',
});

export default RemoveClassConfirmation;
