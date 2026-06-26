/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Flag = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FlagIcon" ref={ref} {...props}>
        <path d="M307.2 384H427.09V171.09H276.90L269.01 212.90H148.90V64H107.09V427.09H299.09zM307.2 384" />
      </SvgIcon>
    );
  })
);

Flag.displayName = 'Flag';

export { Flag };
export type { IconComponentProps } from '../types';
