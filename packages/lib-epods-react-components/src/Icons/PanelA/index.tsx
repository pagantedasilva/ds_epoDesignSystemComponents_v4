import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanelA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M162.909 861.088h698.181c42.667 0 77.577-34.909 77.577-77.576l-0.388-465.454c0-42.667-34.522-77.577-77.188-77.577h-193.937v-77.577h-310.304v77.577h-193.94c-42.667 0-77.576 34.91-77.576 77.577v465.454c0 42.667 34.909 77.576 77.576 77.576zM162.909 318.059h698.181v465.454h-698.181v-465.454z"
        />
      </SvgIcon>
    );
  })
);

export const PanelA = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanelA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M162.909 861.088h698.181c42.667 0 77.577-34.909 77.577-77.576l-0.388-465.454c0-42.667-34.522-77.577-77.188-77.577h-193.937v-77.577h-310.304v77.577h-193.94c-42.667 0-77.576 34.91-77.576 77.577v465.454c0 42.667 34.909 77.576 77.576 77.576zM162.909 318.059h698.181v465.454h-698.181v-465.454z"
        />
      </SvgIcon>
    );
  })
);
