/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ScreenLockPortrait = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ScreenLockPortraitIcon" ref={ref} {...props}>
        <path d="M363.09 107.09V404.90H148.90V107.09zM363.09 491.09C385.92 491.09 404.90 471.04 404.90 448V64C404.90 40.96 385.92 20.90 363.09 20.90H148.90A42.66 42.66 0 0 0 107.09 64V448C107.09 471.04 126.08 491.09 148.90 491.09zM229.97 299.09V276.90H282.02V299.09A25.6 25.6 0 0 1 256.00 324.05A25.6 25.6 0 0 1 229.97 299.09M212.90 171.09A20.48 20.48 0 0 0 192.00 192V256C192.00 267.94 200.96 276.90 212.90 276.90V299.09A42.66 42.66 0 0 0 256.00 340.90C279.04 340.90 299.09 322.98 299.09 299.09V276.90C311.04 276.90 320.00 267.94 320.00 256V192C320.00 180.05 311.04 171.09 299.09 171.09zM212.90 171.09" />
      </SvgIcon>
    );
  })
);

ScreenLockPortrait.displayName = 'ScreenLockPortrait';

export { ScreenLockPortrait };
export type { IconComponentProps } from '../types';
