/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowJoin = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowJoinIcon" ref={ref} {...props}>
        <path d="M272.21 469.33V335.57L328.96 388.69L352 367.36L256 277.33L160 367.14L183.04 388.48L239.78 335.57V469.33zM239.78 42.66V176.42L183.04 123.30L160 144.64L256 234.66L352 144.85L328.96 123.52L272.21 176.42V42.66zM239.78 42.66" />
      </SvgIcon>
    );
  })
);

ArrowJoin.displayName = 'ArrowJoin';

export { ArrowJoin };
export type { IconComponentProps } from '../types';
