import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Pen = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pen'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M883.627 723.627c-14.507-14.507-28.587-28.587-29.013-42.667-1.28-13.653 13.227-27.733 26.88-40.96 20.48-21.333 40.533-40.533 39.68-61.44s-22.613-42.667-44.373-64l-176.213-176.64-60.587 60.587 181.333 180.907-40.96 40.96-60.587-60.16-160 160 163.84 163.413c16.64 16.64 44.373 16.64 60.16 0l99.84-99.84c16.64-15.787 16.64-43.52 0-60.16zM128 288l407.893 408.32 160-160-407.893-408.32h-160v160z" />
      </SvgIcon>
    );
  })
);
