import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InsertPhotoOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810.667 213.333h-597.333v597.333h597.333v-597.333zM810.667 896h-597.333c-22.632 0-44.337-8.99-60.34-24.994s-24.994-37.708-24.994-60.34v-597.333c0-22.63 8.99-44.335 24.994-60.339s37.708-24.994 60.34-24.994h597.333c22.63 0 44.335 8.99 60.339 24.994s24.994 37.709 24.994 60.339v597.333c0 22.632-8.99 44.337-24.994 60.34s-37.709 24.994-60.339 24.994zM595.627 499.627l-117.333-151.040-83.627 100.693-117.333-150.613h469.333l-151.040 200.96z"
        />
      </SvgIcon>
    );
  })
);

export const InsertPhotoOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InsertPhotoOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810.667 213.333h-597.333v597.333h597.333v-597.333zM810.667 896h-597.333c-22.632 0-44.337-8.99-60.34-24.994s-24.994-37.708-24.994-60.34v-597.333c0-22.63 8.99-44.335 24.994-60.339s37.708-24.994 60.34-24.994h597.333c22.63 0 44.335 8.99 60.339 24.994s24.994 37.709 24.994 60.339v597.333c0 22.632-8.99 44.337-24.994 60.34s-37.709 24.994-60.339 24.994zM595.627 499.627l-117.333-151.040-83.627 100.693-117.333-150.613h469.333l-151.040 200.96z"
        />
      </SvgIcon>
    );
  })
);
