/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ExpandArea = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExpandAreaIcon" ref={ref} {...props}>
        <path d="M118.61 349.86L147.62 378.88L270.50 256L147.62 133.12L118.61 161.92L212.48 256zM241.49 349.86L270.50 378.88L393.38 256L270.50 133.12L241.49 161.92L335.36 256.00zM241.49 349.86" />
      </SvgIcon>
    );
  })
);

ExpandArea.displayName = 'ExpandArea';

export { ExpandArea };
export type { IconComponentProps } from '../types';
