import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '@epo/epods-react-components/lib/Components/Badge';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

const RemoveClassConfirmation = ({ leadClass }: { leadClass?: any }) => {
  return (
    <RemoveClassWrapper>
      <MIcon icon="close" className="text-danger" size="24px" />
      <Badge className="my-auto ml-xs" backgroundColor="var(--epods--history-color-bg)">
        {leadClass}
      </Badge>
    </RemoveClassWrapper>
  );
};

const RemoveClassWrapper: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
});

export default RemoveClassConfirmation;
