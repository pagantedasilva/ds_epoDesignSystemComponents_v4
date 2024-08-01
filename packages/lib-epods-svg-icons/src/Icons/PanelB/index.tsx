import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanelB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M861.090 861.088h-698.181c-42.667 0-77.576-34.909-77.576-77.576v-465.454c0-42.667 34.909-77.577 77.576-77.577h193.94v-77.577h310.304v77.577h193.937c42.667 0 77.188 34.91 77.188 77.577l0.388 465.454c0 42.667-34.91 77.576-77.577 77.576zM473.212 318.059h-310.303v465.454h310.303v-465.454zM550.788 318.059v465.454h310.302v-465.454h-310.302z"
        />
      </SvgIcon>
    );
  })
);

export const PanelB = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanelB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M861.090 861.088h-698.181c-42.667 0-77.576-34.909-77.576-77.576v-465.454c0-42.667 34.909-77.577 77.576-77.577h193.94v-77.577h310.304v77.577h193.937c42.667 0 77.188 34.91 77.188 77.577l0.388 465.454c0 42.667-34.91 77.576-77.577 77.576zM473.212 318.059h-310.303v465.454h310.303v-465.454zM550.788 318.059v465.454h310.302v-465.454h-310.302z"
        />
      </SvgIcon>
    );
  })
);
