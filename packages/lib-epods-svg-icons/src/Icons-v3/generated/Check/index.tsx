/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Check = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CheckIcon" ref={ref} {...props}>
        <path d="M187.52 173.01L413.65 399.14L443.52 368.85L187.52 112.85L68.48 231.68L98.34 261.97zM187.52 173.01" />
      </SvgIcon>
    );
  })
);

Check.displayName = 'Check';

export { Check };
export type { IconComponentProps } from '../types';
