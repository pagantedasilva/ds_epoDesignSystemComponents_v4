/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PencilPlus = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PencilPlusIcon" ref={ref} {...props}>
        <path d="M441.6 362.66C450.13 371.20 450.13 384 441.6 392.53L392.53 441.6C384 450.13 371.2 450.13 362.66 441.6L324.26 403.20L405.33 322.13M64 145.06V64H145.06L379.73 300.8L300.8 381.86zM149.33 469.33V405.33H213.33V362.66H149.33V298.66H106.66V362.66H42.66V405.33H106.66V469.33z" />
      </SvgIcon>
    );
  })
);

PencilPlus.displayName = 'PencilPlus';

export { PencilPlus };
export type { IconComponentProps } from '../types';
