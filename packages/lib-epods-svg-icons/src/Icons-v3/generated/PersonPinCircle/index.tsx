/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PersonPinCircle = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PersonPinCircleIcon" ref={ref} {...props}>
        <path d="M256 212.90C292.05 212.90 322.98 231.04 340.90 258.98C340.90 286.93 283.94 302.93 256 302.93S171.09 286.93 171.09 258.98A100.26 100.26 0 0 1 256 212.90M256 427.09C232.96 427.09 212.90 407.04 212.90 384C212.90 359.89 232.96 340.90 256 340.90S299.09 360.10 299.09 384C299.09 407.04 279.04 427.09 256 427.09M256 468.90A149.33 149.33 0 0 0 404.90 320C404.90 208 256 43.09 256 43.09S107.09 208 107.09 320A149.33 149.33 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

PersonPinCircle.displayName = 'PersonPinCircle';

export { PersonPinCircle };
export type { IconComponentProps } from '../types';
