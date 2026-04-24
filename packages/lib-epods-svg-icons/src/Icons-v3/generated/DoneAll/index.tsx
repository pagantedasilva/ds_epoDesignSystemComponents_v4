/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DoneAll = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DoneAllIcon" ref={ref} {...props}>
        <path d="M8 232.10L37.86 261.97L157.12 142.93L127.04 113.06zM473.06 398.93L504 369.06L248 113.06L128.10 231.89L159.04 261.97L248 173.01zM383.04 369.06L248 232.96L218.13 262.82L352.95 398.93zM383.04 369.06" />
      </SvgIcon>
    );
  })
);

DoneAll.displayName = 'DoneAll';

export { DoneAll };
export type { IconComponentProps } from '../types';
