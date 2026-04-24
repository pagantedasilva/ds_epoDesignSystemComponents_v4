/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Contributions = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ContributionsIcon" ref={ref} {...props}>
        <path d="M353.92 396.58L323.62 426.66L256 359.04L188.37 426.66L158.08 396.58L256 298.66zM158.08 115.41L188.37 85.33L256 152.96L323.62 85.33L353.70 115.41L256 213.33zM115.41 353.92L213.33 256L115.41 158.08L85.33 188.37L152.96 256L85.33 323.62zM396.58 158.08L298.66 256L396.58 353.70L426.66 323.62L359.04 256L426.66 188.37zM396.58 158.08" />
      </SvgIcon>
    );
  })
);

Contributions.displayName = 'Contributions';

export { Contributions };
export type { IconComponentProps } from '../types';
