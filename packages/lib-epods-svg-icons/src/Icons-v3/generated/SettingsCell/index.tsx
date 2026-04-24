/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SettingsCell = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SettingsCellIcon" ref={ref} {...props}>
        <path d="M340.90 171.09V427.09H171.09V171.09zM340.90 512C363.94 512 384 491.94 384 468.90V128C384 104.96 363.94 84.90 340.90 84.90H171.09A43.94 43.94 0 0 0 128 128V468.90C128 491.94 148.05 512 171.09 512zM320 0V43.09H363.09V0zM235.09 0V43.09H276.90V0zM148.90 0V43.09H192V0zM148.90 0" />
      </SvgIcon>
    );
  })
);

SettingsCell.displayName = 'SettingsCell';

export { SettingsCell };
export type { IconComponentProps } from '../types';
