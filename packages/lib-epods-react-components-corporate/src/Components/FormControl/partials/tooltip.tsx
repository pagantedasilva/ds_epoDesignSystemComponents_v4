import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Tooltip as NeutralTooltip } from '@epo/epods-react-components/src/Components/Tooltip';

import React from 'react';

export const Tooltip = (props) => {
  //TODO: the icon with this color is almost non-visible
  //TODO: change for the corporate tooltip
  return (
    <NeutralTooltip content={props.children}>
      <MIcon icon="help" size="var(--epods--icon-x-small)" color="var(--epods--color-corporate-cool-grey-87)" />
    </NeutralTooltip>
  );
};
