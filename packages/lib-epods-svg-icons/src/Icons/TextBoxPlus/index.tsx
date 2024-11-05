import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const TextBoxPlus = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TextBoxPlus'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M725.333 426.667h85.333v-128h128v-85.333h-128v-128h-85.333v128h-128v85.333h128v128zM512 298.667v85.333h-213.333v-85.333h213.333zM725.333 554.667h-426.667v-85.333h328.107c-69.12-45.653-114.773-124.16-114.773-213.333 0-46.507 12.373-90.453 34.133-128h-332.8c-47.36 0-85.333 38.4-85.333 85.333v597.333c0 47.36 37.973 85.333 85.333 85.333h597.333c47.128 0 85.333-38.205 85.333-85.333v0-332.8c-37.547 21.76-81.493 34.133-128 34.133l-42.667-3.413v46.080zM725.333 640v85.333h-426.667v-85.333h426.667z" />
      </SvgIcon>
    );
  })
);
