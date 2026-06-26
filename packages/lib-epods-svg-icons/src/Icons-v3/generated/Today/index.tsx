/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Today = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TodayIcon" ref={ref} {...props}>
        <path d="M148.90 299.09H256V192H148.90zM404.90 107.09V340.90H107.09V107.09zM404.90 448C427.94 448 448 427.94 448 404.90V107.09C448 84.05 427.94 64 404.90 64H107.09A43.30 43.30 0 0 0 64 107.09V404.90C64 427.94 83.2 448 107.09 448H128V491.09H171.09V448H340.90V491.09H384V448zM404.90 448" />
      </SvgIcon>
    );
  })
);

Today.displayName = 'Today';

export { Today };
export type { IconComponentProps } from '../types';
