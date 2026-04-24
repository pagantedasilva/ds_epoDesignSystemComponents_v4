/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Wrench = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WrenchIcon" ref={ref} {...props}>
        <path d="M484.65 108.08C493.61 101.89 493.61 86.96 482.52 78.00L433.45 28.93C424.71 19.97 412.55 19.97 403.59 28.93L209.45 223.07C160.60 203.87 103.64 213.89 62.68 255.07A136.53 136.53 0 0 0 34.52 412.93L128.60 320.99L192.60 384.99L100.65 476.93A140.8 140.8 0 0 0 258.52 448.99A136.53 136.53 0 0 0 290.52 301.79zM484.65 108.08" />
      </SvgIcon>
    );
  })
);

Wrench.displayName = 'Wrench';

export { Wrench };
export type { IconComponentProps } from '../types';
