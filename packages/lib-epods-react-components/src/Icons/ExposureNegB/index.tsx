import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExposureNegB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 554h340v-84h-340v84zM702 810c103.361 0 172-46.875 172-150 0-16-2-34-8-50s-12-34-22-50c-21.913-35.061-50.22-70.22-80-100l-122-132h254v-72h-368v64l178 194c27.051 27.051 44.466 50.776 62 80 10.155 16.925 14 31.054 14 56 0 12 0 26-4 36-11.918 29.795-34.301 52-76 52-60.876 0-92-36.935-92-98h-92c0 51.336 20.69 92.69 48 120 31.385 31.385 73.692 50 136 50z"
        />
      </SvgIcon>
    );
  })
);

export const ExposureNegB = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExposureNegB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 554h340v-84h-340v84zM702 810c103.361 0 172-46.875 172-150 0-16-2-34-8-50s-12-34-22-50c-21.913-35.061-50.22-70.22-80-100l-122-132h254v-72h-368v64l178 194c27.051 27.051 44.466 50.776 62 80 10.155 16.925 14 31.054 14 56 0 12 0 26-4 36-11.918 29.795-34.301 52-76 52-60.876 0-92-36.935-92-98h-92c0 51.336 20.69 92.69 48 120 31.385 31.385 73.692 50 136 50z"
        />
      </SvgIcon>
    );
  })
);
