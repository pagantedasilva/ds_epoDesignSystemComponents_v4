/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SettingsBrightness = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SettingsBrightnessIcon" ref={ref} {...props}>
        <path d="M256 320V192C290.98 192 320 221.01 320 256S290.98 320 256 320M171.09 171.09V224L139.09 256L171.09 288V340.90H224L256 372.90L288 340.90H340.90V288L372.90 256L340.90 224V171.09H288L256 139.09L224 171.09zM448 106.02V405.97H64V106.02zM448 448C471.04 448 491.09 427.94 491.09 404.90V107.09C491.09 84.05 471.04 64 448 64H64A43.94 43.94 0 0 0 20.90 107.09V404.90C20.90 427.94 40.96 448 64 448zM448 448" />
      </SvgIcon>
    );
  })
);

SettingsBrightness.displayName = 'SettingsBrightness';

export { SettingsBrightness };
export type { IconComponentProps } from '../types';
