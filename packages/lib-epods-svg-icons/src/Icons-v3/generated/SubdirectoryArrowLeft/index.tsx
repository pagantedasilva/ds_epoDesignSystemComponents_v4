/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SubdirectoryArrowLeft = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SubdirectoryArrowLeftIcon" ref={ref} {...props}>
        <path d="M224 330.45L253.86 300.58L177.06 223.36H372.90V437.54H416V181.54H177.06L253.86 104.53L224 74.45L96 202.45zM224 330.45" />
      </SvgIcon>
    );
  })
);

SubdirectoryArrowLeft.displayName = 'SubdirectoryArrowLeft';

export { SubdirectoryArrowLeft };
export type { IconComponentProps } from '../types';
