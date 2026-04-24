/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const OpenWith = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="OpenWithIcon" ref={ref} {...props}>
        <path d="M299.09 192V128H363.09L256 20.90L148.90 128H212.90V192zM491.09 256L384 148.90V212.90H320V299.09H384V363.09zM192 299.09V212.90H128V148.90L20.90 256L128 363.09V299.09zM212.90 320V384H148.90L256 491.09L363.09 384H299.09V320zM212.90 320" />
      </SvgIcon>
    );
  })
);

OpenWith.displayName = 'OpenWith';

export { OpenWith };
export type { IconComponentProps } from '../types';
