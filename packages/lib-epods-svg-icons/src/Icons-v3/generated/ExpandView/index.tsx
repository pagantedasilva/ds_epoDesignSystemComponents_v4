/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ExpandView = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExpandViewIcon" ref={ref} {...props}>
        <path d="M171.94 314.45L105.81 256L171.94 197.54L171.52 242.34H234.45V269.65H171.52zM340.48 269.65H277.54V242.34H340.48L340.05 197.54L406.18 256.00L340.05 314.45zM422.4 426.66H85.33A42.66 42.66 0 0 1 42.66 386.13V125.86A42.66 42.66 0 0 1 85.33 85.33H426.66A42.66 42.66 0 0 1 469.33 125.86V386.13A42.66 42.66 0 0 1 422.4 426.66M424.53 128H85.33V384H424.53zM424.53 128" />
      </SvgIcon>
    );
  })
);

ExpandView.displayName = 'ExpandView';

export { ExpandView };
export type { IconComponentProps } from '../types';
