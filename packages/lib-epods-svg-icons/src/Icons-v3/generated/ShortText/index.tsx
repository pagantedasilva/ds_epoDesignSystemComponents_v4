/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ShortText = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ShortTextIcon" ref={ref} {...props}>
        <path d="M84.90 235.09H299.09V192H84.90zM84.90 320H427.09V276.90H84.90zM84.90 320" />
      </SvgIcon>
    );
  })
);

ShortText.displayName = 'ShortText';

export { ShortText };
export type { IconComponentProps } from '../types';
