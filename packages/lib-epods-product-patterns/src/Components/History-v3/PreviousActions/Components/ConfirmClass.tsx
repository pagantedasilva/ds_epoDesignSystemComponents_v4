import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '@epo/epods-react-components/lib/Components/Badge';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

const ConfirmClass = ({ leadClass }: { leadClass?: any }) => {
  return (
    <ConfirmClassWrapper>
      <MIcon icon="check" className="icon-medium text-success" size="24px" />
      <Badge className="my-auto ml-xs" backgroundColor="var(--epods--history-color-bg)">
        {leadClass}
      </Badge>
    </ConfirmClassWrapper>
  );
};

const ConfirmClassWrapper: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
});

export default ConfirmClass;
