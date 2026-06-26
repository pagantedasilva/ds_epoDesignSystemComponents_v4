/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LaptopWindows = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LaptopWindowsIcon" ref={ref} {...props}>
        <path d="M84.90 404.90V192H427.09V404.90zM427.09 128H512V84.90H0V128H84.90V148.90A42.66 42.66 0 0 0 43.09 192V404.90C43.09 427.94 61.86 448 84.90 448H427.09C449.92 448 468.90 427.94 468.90 404.90V192C468.90 168.96 449.92 148.90 427.09 148.90zM427.09 128" />
      </SvgIcon>
    );
  })
);

LaptopWindows.displayName = 'LaptopWindows';

export { LaptopWindows };
export type { IconComponentProps } from '../types';
