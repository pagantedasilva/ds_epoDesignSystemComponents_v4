/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CollapsedArea = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CollapsedAreaIcon" ref={ref} {...props}>
        <path d="M392.74 162.13L363.94 133.54L241.49 256L363.94 378.45L392.74 349.65L299.30 256zM270.50 162.13L241.49 133.54L119.46 256L241.70 378.45L270.72 349.65L176.85 256zM270.50 162.13" />
      </SvgIcon>
    );
  })
);

CollapsedArea.displayName = 'CollapsedArea';

export { CollapsedArea };
export type { IconComponentProps } from '../types';
