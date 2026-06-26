/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DirectionsBus = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DirectionsBusIcon" ref={ref} {...props}>
        <path d="M384 276.90V384H128V276.90zM352 148.90C369.92 148.90 384 162.98 384 180.90C384 199.04 369.92 212.90 352 212.90S320 199.04 320 180.90C320 162.98 334.08 148.90 352 148.90M160 148.90C177.92 148.90 192 162.98 192 180.90C192 199.04 177.92 212.90 160 212.90S128 199.04 128 180.90C128 162.98 142.08 148.90 160 148.90M84.90 171.09V384C84.90 459.09 161.92 468.90 256 468.90S427.09 459.09 427.09 384V171.09C427.09 151.89 417.92 134.82 404.90 123.09V84.90C404.90 72.96 395.94 64 384 64H363.09A21.33 21.33 0 0 0 340.90 84.90V107.09H171.09V84.90A21.33 21.33 0 0 0 148.90 64H128A20.48 20.48 0 0 0 107.09 84.90V123.09A64 64 0 0 0 84.90 171.09M84.90 171.09" />
      </SvgIcon>
    );
  })
);

DirectionsBus.displayName = 'DirectionsBus';

export { DirectionsBus };
export type { IconComponentProps } from '../types';
