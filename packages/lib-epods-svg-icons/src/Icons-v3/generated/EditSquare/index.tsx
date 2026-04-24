/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const EditSquare = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="EditSquareIcon" ref={ref} {...props}>
        <path d="M141.43 292.76A42.66 42.66 0 0 1 129.05 262.68V129.34H262.17A42.66 42.66 0 0 1 292.47 141.93L425.16 274.62V83.48A42.66 42.66 0 0 0 382.49 40.81H83.83A42.66 42.66 0 0 0 41.16 83.48V382.14C41.16 405.61 60.36 424.81 83.83 424.81H273.69zM370.97 461.50A42.66 42.66 0 0 0 428.15 458.73L458.23 428.44L461.21 425.24A42.66 42.66 0 0 0 461.21 371.26L458.23 368.06L262.17 172.01H171.72V262.68L367.99 458.73zM214.39 244.97V214.68H244.68L359.88 329.88L329.59 360.17z" />
      </SvgIcon>
    );
  })
);

EditSquare.displayName = 'EditSquare';

export { EditSquare };
export type { IconComponentProps } from '../types';
