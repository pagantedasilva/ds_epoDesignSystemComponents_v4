import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExposurePlusB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 726v-172h170v-84h-170v-172h-86v172h-170v84h170v172h86zM684 328h254v-72h-368v64l178 194c27.051 27.051 44.466 50.776 62 80 9.657 16.095 16 33.377 16 56 0 27.976-9.972 45.963-22 62-12.776 17.035-30.076 26-60 26-30.802 0-54.673-12.673-70-28-13.992-13.992-22-43.42-22-70h-92c0 51.336 20.69 92.69 48 120 16 16 34 30 58 38s50 12 80 12c28 0 50-4 72-10 20-8 40-16 54-30 26.805-22.976 46-61.985 46-110 0-40.444-14.717-72.348-32-100-10-16-20-34-34-50s-30-34-46-50z"
        />
      </SvgIcon>
    );
  })
);

export const ExposurePlusB = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExposurePlusB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 726v-172h170v-84h-170v-172h-86v172h-170v84h170v172h86zM684 328h254v-72h-368v64l178 194c27.051 27.051 44.466 50.776 62 80 9.657 16.095 16 33.377 16 56 0 27.976-9.972 45.963-22 62-12.776 17.035-30.076 26-60 26-30.802 0-54.673-12.673-70-28-13.992-13.992-22-43.42-22-70h-92c0 51.336 20.69 92.69 48 120 16 16 34 30 58 38s50 12 80 12c28 0 50-4 72-10 20-8 40-16 54-30 26.805-22.976 46-61.985 46-110 0-40.444-14.717-72.348-32-100-10-16-20-34-34-50s-30-34-46-50z"
        />
      </SvgIcon>
    );
  })
);
