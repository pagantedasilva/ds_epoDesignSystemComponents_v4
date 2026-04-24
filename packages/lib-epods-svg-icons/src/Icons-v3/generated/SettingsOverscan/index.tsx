/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SettingsOverscan = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SettingsOverscanIcon" ref={ref} {...props}>
        <path d="M448 106.02V405.97H64V106.02zM448 448C471.04 448 491.09 427.94 491.09 404.90V107.09C491.09 84.05 471.04 64 448 64H64A43.94 43.94 0 0 0 20.90 107.09V404.90C20.90 427.94 40.96 448 64 448zM299.09 171.09L256 116.90L212.90 171.09zM128 299.09V212.90L75.09 256zM384 299.09L436.90 256L384 212.90zM256 395.09L299.09 340.90H212.90zM256 395.09" />
      </SvgIcon>
    );
  })
);

SettingsOverscan.displayName = 'SettingsOverscan';

export { SettingsOverscan };
export type { IconComponentProps } from '../types';
