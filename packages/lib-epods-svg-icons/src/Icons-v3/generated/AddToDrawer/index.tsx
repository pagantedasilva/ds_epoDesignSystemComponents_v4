/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AddToDrawer = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AddToDrawerIcon" ref={ref} {...props}>
        <path d="M428.8 341.54V127.14H126.29V157.01H83.84V127.14A42.66 42.66 0 0 1 96.64 96.42Q109.01 83.62 126.08 83.84H429.01Q446.50 83.84 458.66 97.06Q471.25 109.86 471.25 127.14V341.54Q471.25 359.04 458.45 371.84Q445.86 384.64 429.01 384.64H297.81L254.72 428.16H126.08Q108.37 428.16 96 414.93Q83.84 402.13 83.84 384.85V307.62H126.08V341.76zM281.81 232.32L205.65 157.01L183.89 178.56L222.93 216.96H43.09V247.68H222.93L184.10 286.08L205.65 307.62zM281.81 232.32" />
      </SvgIcon>
    );
  })
);

AddToDrawer.displayName = 'AddToDrawer';

export { AddToDrawer };
export type { IconComponentProps } from '../types';
