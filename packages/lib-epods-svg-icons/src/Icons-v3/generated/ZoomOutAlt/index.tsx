/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ZoomOutAlt = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ZoomOutAltIcon" ref={ref} {...props}>
        <path d="M320 256H149.33V298.66H320zM234.66 469.33A192 192 0 0 0 384.64 157.44L463.14 79.14L432.85 48.85L354.56 127.36A192 192 0 1 0 234.66 469.33M234.66 426.66A149.33 149.33 0 1 1 234.66 128A149.33 149.33 0 0 1 234.66 426.66" />
      </SvgIcon>
    );
  })
);

ZoomOutAlt.displayName = 'ZoomOutAlt';

export { ZoomOutAlt };
export type { IconComponentProps } from '../types';
