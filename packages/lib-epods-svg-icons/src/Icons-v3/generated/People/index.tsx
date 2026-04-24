/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const People = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PeopleIcon" ref={ref} {...props}>
        <path d="M340.90 235.09C391.04 235.09 491.09 209.92 491.09 160V107.09H363.09V160C363.09 192 346.02 215.89 321.06 234.02Q331.73 235.30 340.90 235.09M171.09 235.09C221.01 235.09 320 209.92 320 160V107.09H20.90V160C20.90 209.92 121.17 235.09 171.09 235.09M171.09 276.90C136.10 276.90 107.09 305.92 107.09 340.90S136.10 404.90 171.09 404.90A64 64 0 0 0 234.02 340.90C234.02 305.92 206.08 276.90 171.09 276.90M340.90 276.90C305.92 276.90 276.90 305.92 276.90 340.90S305.92 404.90 340.90 404.90S404.90 375.89 404.90 340.90S375.89 276.90 340.90 276.90M340.90 276.90" />
      </SvgIcon>
    );
  })
);

People.displayName = 'People';

export { People };
export type { IconComponentProps } from '../types';
