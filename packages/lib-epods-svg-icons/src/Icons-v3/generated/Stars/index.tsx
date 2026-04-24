/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Stars = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StarsIcon" ref={ref} {...props}>
        <path d="M346.02 128L321.92 231.04L401.92 299.94L296.96 308.90L256 404.90L215.04 308.05L110.08 299.94L190.08 231.04L165.97 128L256 181.97zM256 468.90A212.48 212.48 0 0 0 468.90 256A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 256A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Stars.displayName = 'Stars';

export { Stars };
export type { IconComponentProps } from '../types';
