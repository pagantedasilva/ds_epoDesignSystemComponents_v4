/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Done = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DoneIcon" ref={ref} {...props}>
        <path d="M187.52 171.94L413.65 398.93L443.52 369.06L187.52 113.06L68.48 231.89L97.49 261.97zM187.52 171.94" />
      </SvgIcon>
    );
  })
);

Done.displayName = 'Done';

export { Done };
export type { IconComponentProps } from '../types';
