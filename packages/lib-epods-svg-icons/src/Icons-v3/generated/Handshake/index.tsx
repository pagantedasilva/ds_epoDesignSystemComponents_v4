/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Handshake = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HandshakeIcon" ref={ref} {...props}>
        <path d="M234.66 383.89H298.66L368.85 454.29A21.33 21.33 0 0 0 399.14 454.29L454.18 399.04A21.33 21.33 0 0 0 454.18 368.96L405.33 319.89H234.66V277.22A21.33 21.33 0 0 0 192.00 277.22V341.22C192.00 364.69 211.20 383.89 234.66 383.89M106.66 277.22V191.89L57.81 143.04A21.33 21.33 0 0 1 57.81 112.96L112.85 57.70A21.33 21.33 0 0 1 143.14 57.70L234.66 149.22H320.00A21.33 21.33 0 0 1 341.33 170.56V191.89H362.66A21.33 21.33 0 0 1 384.00 213.22V234.56H405.33A21.33 21.33 0 0 1 426.66 255.89V277.22H277.33V255.89A42.66 42.66 0 0 0 234.66 213.22H192.00A42.66 42.66 0 0 0 149.33 255.89V319.89zM106.66 277.22" />
      </SvgIcon>
    );
  })
);

Handshake.displayName = 'Handshake';

export { Handshake };
export type { IconComponentProps } from '../types';
