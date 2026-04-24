/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Filter = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FilterIcon" ref={ref} {...props}>
        <path d="M448 148.90V448H148.90V148.90zM448 491.09C471.04 491.09 491.09 471.04 491.09 448V148.90C491.09 126.08 471.04 107.09 448 107.09H148.90A42.66 42.66 0 0 0 107.09 148.90V448C107.09 471.04 126.08 491.09 148.90 491.09zM64 404.90V64H404.90V20.90H64A43.94 43.94 0 0 0 20.90 64V404.90zM340.05 291.84L416 192H180.90L240.00 267.09L282.02 216.96zM340.05 291.84" />
      </SvgIcon>
    );
  })
);

Filter.displayName = 'Filter';

export { Filter };
export type { IconComponentProps } from '../types';
