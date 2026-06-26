/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ZoomInAlt = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ZoomInAltIcon" ref={ref} {...props}>
        <path d="M256 298.66H341.33V256H256V170.66H213.33V256H128V298.66H213.33V384H256zM234.66 469.33A192 192 0 0 0 384.64 157.44L463.14 79.14L432.85 48.85L354.56 127.36A192 192 0 1 0 234.66 469.33M234.66 426.66A149.33 149.33 0 1 1 234.66 128A149.33 149.33 0 0 1 234.66 426.66" />
      </SvgIcon>
    );
  })
);

ZoomInAlt.displayName = 'ZoomInAlt';

export { ZoomInAlt };
export type { IconComponentProps } from '../types';
