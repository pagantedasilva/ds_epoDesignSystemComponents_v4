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
        <path d="M234.66 384H298.66L368.85 454.4A21.33 21.33 0 0 0 399.14 454.4L454.18 399.14A21.33 21.33 0 0 0 454.18 369.06L405.33 320H234.66V277.33A21.33 21.33 0 0 0 192 277.33V341.33C192 364.8 211.2 384 234.66 384M106.66 277.33V192L57.81 143.14A21.33 21.33 0 0 1 57.81 113.06L112.85 57.81A21.33 21.33 0 0 1 143.14 57.81L234.66 149.33H320A21.33 21.33 0 0 1 341.33 170.66V192H362.66A21.33 21.33 0 0 1 384 213.33V234.66H405.33A21.33 21.33 0 0 1 426.66 256V277.33H277.33V256A42.66 42.66 0 0 0 234.66 213.33H192A42.66 42.66 0 0 0 149.33 256V320zM106.66 277.33" />
      </SvgIcon>
    );
  })
);

Handshake.displayName = 'Handshake';

export { Handshake };
export type { IconComponentProps } from '../types';
