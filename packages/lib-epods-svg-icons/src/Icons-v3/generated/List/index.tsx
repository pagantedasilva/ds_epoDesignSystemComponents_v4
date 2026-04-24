/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const List = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ListIcon" ref={ref} {...props}>
        <path d="M148.90 363.09H448V320H148.90zM148.90 148.90V192H448V148.90zM148.90 235.09V276.90H448V235.09zM64 320V363.09H107.09V320zM64 148.90V192H107.09V148.90zM64 235.09V276.90H107.09V235.09zM64 235.09" />
      </SvgIcon>
    );
  })
);

List.displayName = 'List';

export { List };
export type { IconComponentProps } from '../types';
