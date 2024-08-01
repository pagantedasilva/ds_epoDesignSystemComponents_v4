import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '../../../../Components/Badge';
import { ArrowForward } from '../../../../Icons/ArrowForward';
import { Check } from '../../../../Icons/Check';

const ChangeLeadClass = ({ leadClass, newLeadClass }: { leadClass?: any; newLeadClass?: any }) => {
  return (
    <ChangeLeadClassWrapper>
      <Badge className="my-auto" backgroundColor="var(--epods--color-white)">
        {leadClass}
      </Badge>
      <ArrowForward size="24px" style={{ color: 'var(--epods--color-bluegrey-600)' }} />
      <Check size="24px" className="text-success" />
      <Badge className="my-auto" backgroundColor="var(--epods--color-white)">
        {newLeadClass}
      </Badge>
    </ChangeLeadClassWrapper>
  );
};

const ChangeLeadClassWrapper: StyletronComponent<any> = styled('div', {
  display: 'flex',
  alignItems: 'center',
  minWidth: 'max-content',
});

export default ChangeLeadClass;
