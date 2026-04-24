/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Code = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CodeIcon" ref={ref} {...props}>
        <path d="M311.04 157.86L410.02 256L311.04 354.13L340.90 384L468.90 256L340.90 128zM200.96 157.86L171.09 128L43.09 256L171.09 384L200.96 354.13L101.97 256zM200.96 157.86" />
      </SvgIcon>
    );
  })
);

Code.displayName = 'Code';

export { Code };
export type { IconComponentProps } from '../types';
