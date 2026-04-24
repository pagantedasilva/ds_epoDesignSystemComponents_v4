/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Toc = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TocIcon" ref={ref} {...props}>
        <path d="M404.90 235.09V276.90H448V235.09zM404.90 363.09H448V320H404.90zM404.90 148.90V192H448V148.90zM64 148.90V192H363.09V148.90zM64 235.09V276.90H363.09V235.09zM64 320V363.09H363.09V320zM64 320" />
      </SvgIcon>
    );
  })
);

Toc.displayName = 'Toc';

export { Toc };
export type { IconComponentProps } from '../types';
