/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FormatSize = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FormatSizeIcon" ref={ref} {...props}>
        <path d="M64 256V320H256V256H192V107.09H128V256zM192 427.09H468.90V363.09H363.09V107.09H299.09V363.09H192zM192 427.09" />
      </SvgIcon>
    );
  })
);

FormatSize.displayName = 'FormatSize';

export { FormatSize };
export type { IconComponentProps } from '../types';
