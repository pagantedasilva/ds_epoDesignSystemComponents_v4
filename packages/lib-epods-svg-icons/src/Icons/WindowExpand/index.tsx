import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const WindowExpand = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WindowExpand'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M705.943 938.664c43.055 0 77.577-34.909 77.577-77.576v-155.145h77.568c43.055 0 77.577-34.909 77.577-77.576v-465.459c0-42.667-34.906-77.572-77.577-77.572h-543.031c-43.055 0-77.576 34.906-77.576 77.572v155.149h-77.57c-43.055 0-77.576 34.906-77.576 77.577v465.455c0 42.667 34.521 77.576 77.576 77.576h543.033zM705.943 705.942v77.569h-543.033v-387.879h77.57v232.734c0 42.667 34.521 77.576 77.576 77.576h387.887zM318.056 162.907h543.031v387.883h-543.031v-387.883z" />
      </SvgIcon>
    );
  })
);
