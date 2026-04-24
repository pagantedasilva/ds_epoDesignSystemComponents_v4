/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Flag = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FlagIcon" ref={ref} {...props}>
        <path d="M296.10 394.45H416V181.54H265.81L257.92 223.36H137.81V74.45H96V437.54H288zM296.10 394.45" />
      </SvgIcon>
    );
  })
);

Flag.displayName = 'Flag';

export { Flag };
export type { IconComponentProps } from '../types';
