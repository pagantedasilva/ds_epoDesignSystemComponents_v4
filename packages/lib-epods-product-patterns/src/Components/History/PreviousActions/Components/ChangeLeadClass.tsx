import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '@epo/epods-react-components/lib/Components/Badge';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

const ChangeLeadClass = ({ leadClass, newLeadClass }: { leadClass?: any; newLeadClass?: any }) => {
  return (
    <ChangeLeadClassWrapper>
      <Badge className="my-auto" backgroundColor="var(--epods--color-white)">
        {leadClass}
      </Badge>
      <MIcon icon="arrow_forward" size="24px" style={{ color: 'var(--epods--color-bluegrey-600)' }} />
      <MIcon icon="check" size="24px" className="text-success" />
      <Badge className="my-auto" backgroundColor="var(--epods--color-white)">
        {newLeadClass}
      </Badge>
    </ChangeLeadClassWrapper>
  );
};

const ChangeLeadClassWrapper: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  alignItems: 'center',
  minWidth: 'max-content',
});

export default ChangeLeadClass;
