/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const OpenInNew = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="OpenInNewIcon" ref={ref} {...props}>
        <path d="M299.09 448H448V299.09H404.90V375.04L195.84 165.97L165.97 195.84L375.04 404.90H299.09zM404.90 107.09V256H448V107.09C448 84.05 427.94 64 404.90 64H107.09A43.30 43.30 0 0 0 64 107.09V404.90C64 427.94 83.2 448 107.09 448H256V404.90H107.09V107.09zM404.90 107.09" />
      </SvgIcon>
    );
  })
);

OpenInNew.displayName = 'OpenInNew';

export { OpenInNew };
export type { IconComponentProps } from '../types';
