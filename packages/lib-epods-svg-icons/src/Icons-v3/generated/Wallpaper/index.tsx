/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Wallpaper = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WallpaperIcon" ref={ref} {...props}>
        <path d="M84.90 235.09V84.90H235.09V43.09H84.90A42.66 42.66 0 0 0 43.09 84.90V235.09zM427.09 84.90V235.09H468.90V84.90C468.90 62.08 449.92 43.09 427.09 43.09H276.90V84.90zM427.09 468.90C449.92 468.90 468.90 449.92 468.90 427.09V276.90H427.09V427.09H276.90V468.90zM363.09 331.09C363.09 312.96 349.01 299.09 331.09 299.09C312.96 299.09 299.09 312.96 299.09 331.09C299.09 349.01 312.96 363.09 331.09 363.09C349.01 363.09 363.09 349.01 363.09 331.09M212.90 235.09L276.90 156.16L320 212.69L384 128H128zM84.90 427.09V276.90H43.09V427.09C43.09 449.92 62.08 468.90 84.90 468.90H235.09V427.09zM84.90 427.09" />
      </SvgIcon>
    );
  })
);

Wallpaper.displayName = 'Wallpaper';

export { Wallpaper };
export type { IconComponentProps } from '../types';
