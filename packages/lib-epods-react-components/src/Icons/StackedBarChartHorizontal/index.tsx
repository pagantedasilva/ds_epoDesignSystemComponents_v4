import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StackedBarChartHorizontal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M611.554 442.893v138.214h-398.221v-138.214h398.221zM810.667 442.893v138.214h-159.287v-138.214h159.287zM492.087 351.552v-138.219h-278.754v138.219h278.754zM651.379 351.552v-138.219h-119.467v138.219h119.467zM412.445 810.667v-138.217h-199.111v138.217h199.111zM531.913 810.667v-138.217h-79.646v138.217h79.646z"
        />
      </SvgIcon>
    );
  })
);

export const StackedBarChartHorizontal = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StackedBarChartHorizontal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M611.554 442.893v138.214h-398.221v-138.214h398.221zM810.667 442.893v138.214h-159.287v-138.214h159.287zM492.087 351.552v-138.219h-278.754v138.219h278.754zM651.379 351.552v-138.219h-119.467v138.219h119.467zM412.445 810.667v-138.217h-199.111v138.217h199.111zM531.913 810.667v-138.217h-79.646v138.217h79.646z"
        />
      </SvgIcon>
    );
  })
);
