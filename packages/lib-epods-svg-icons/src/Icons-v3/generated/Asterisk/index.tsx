/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Asterisk = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AsteriskIcon" ref={ref} {...props}>
        <path d="M448 234.66H307.2L407.46 134.4L377.6 104.53L277.33 204.80V64H234.66V206.93L134.4 106.66L104.53 136.53L200.53 234.66H64V277.33H204.8L104.53 377.6L134.4 407.46L234.66 307.20V448H277.33V311.46L375.46 409.6L405.33 377.6L305.06 277.33H448zM448 234.66" />
      </SvgIcon>
    );
  })
);

Asterisk.displayName = 'Asterisk';

export { Asterisk };
export type { IconComponentProps } from '../types';
