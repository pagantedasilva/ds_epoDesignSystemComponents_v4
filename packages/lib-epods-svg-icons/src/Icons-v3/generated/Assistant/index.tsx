/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Assistant = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AssistantIcon" ref={ref} {...props}>
        <path d="M296.10 247.89L384 288.21L296.10 328.32L256 416L216.10 328.10L128 288L216.10 248.10L256 160zM404.90 480C427.94 480 448 461.01 448 438.18V139.09C448 116.05 427.94 96 404.90 96H320L256 32L192 96H107.09A43.94 43.94 0 0 0 64 139.09V438.18C64 461.01 84.05 479.99 107.09 479.99zM404.90 480" />
      </SvgIcon>
    );
  })
);

Assistant.displayName = 'Assistant';

export { Assistant };
export type { IconComponentProps } from '../types';
