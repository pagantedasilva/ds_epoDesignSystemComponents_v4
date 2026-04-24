/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ZoomOutMap = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ZoomOutMapIcon" ref={ref} {...props}>
        <path d="M448 192V64H320L369.06 113.06L307.2 174.08L337.92 205.01L398.93 143.14zM192 64H64V192L113.06 142.93L174.08 204.8L205.01 174.08L143.14 113.06zM64 320V448H192L142.93 398.93L204.8 337.92L174.29 307.20L113.06 369.06zM320 448H448V320L398.93 369.06L337.92 307.20L306.98 337.92L368.85 398.93zM320 448" />
      </SvgIcon>
    );
  })
);

ZoomOutMap.displayName = 'ZoomOutMap';

export { ZoomOutMap };
export type { IconComponentProps } from '../types';
