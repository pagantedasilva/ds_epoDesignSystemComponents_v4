/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FolderSpecial = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FolderSpecialIcon" ref={ref} {...props}>
        <path d="M382.93 148.90L365.86 219.94L420.90 267.94L349.01 273.92L320.00 340.90L290.98 273.92L219.09 267.94L273.92 219.94L256.85 148.90L320.00 186.02zM427.09 384C449.92 384 468.90 363.94 468.90 340.90V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09H212.90L256.00 384zM427.09 384" />
      </SvgIcon>
    );
  })
);

FolderSpecial.displayName = 'FolderSpecial';

export { FolderSpecial };
export type { IconComponentProps } from '../types';
