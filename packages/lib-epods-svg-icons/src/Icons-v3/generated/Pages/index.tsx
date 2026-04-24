/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Pages = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PagesIcon" ref={ref} {...props}>
        <path d="M404.90 448C427.94 448 448 427.94 448 404.90V276.90H340.90L363.09 363.09L276.90 340.90V448zM363.09 148.90L340.90 235.09H448V107.09C448 84.05 427.94 64 404.90 64H276.90V171.09zM171.09 235.09L148.90 148.90L235.09 171.09V64H107.09A43.94 43.94 0 0 0 64 107.09V235.09zM64 404.90C64 427.94 84.05 448 107.09 448H235.09V340.90L148.90 363.09L171.09 276.90H64zM64 404.90" />
      </SvgIcon>
    );
  })
);

Pages.displayName = 'Pages';

export { Pages };
export type { IconComponentProps } from '../types';
