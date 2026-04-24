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
        <path d="M171.94 314.34L105.81 255.89L171.94 197.43L171.52 242.23H234.45V269.54H171.52zM340.48 269.54H277.54V242.23H340.48L340.05 197.43L406.18 255.89L340.05 314.34zM422.4 426.55H85.33A42.66 42.66 0 0 1 42.66 386.02V125.75A42.66 42.66 0 0 1 85.33 85.22H426.66A42.66 42.66 0 0 1 469.33 125.75V386.02A42.66 42.66 0 0 1 422.4 426.55M424.53 127.89H85.33V383.89H424.53zM424.53 127.89" />
      </SvgIcon>
    );
  })
);

ExpandView.displayName = 'ExpandView';

export { ExpandView };
export type { IconComponentProps } from '../types';
