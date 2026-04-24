/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DeveloperBoard = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DeveloperBoardIcon" ref={ref} {...props}>
        <path d="M256.00 276.90H340.90V148.90H256.00zM128.00 363.09H235.09V256H128.00zM256.00 363.09H340.90V299.09H256.00zM128.00 235.09H235.09V148.90H128.00zM384.00 107.09V404.90H84.90V107.09zM468.90 320H427.09V276.90H468.90V235.09H427.09V192H468.90V148.90H427.09V107.09C427.09 84.05 407.04 64 384.00 64H84.90A42.66 42.66 0 0 0 43.09 107.09V404.90C43.09 427.94 61.86 448 84.90 448H384.00C407.04 448 427.09 427.94 427.09 404.90V363.09H468.90zM468.90 320" />
      </SvgIcon>
    );
  })
);

DeveloperBoard.displayName = 'DeveloperBoard';

export { DeveloperBoard };
export type { IconComponentProps } from '../types';
