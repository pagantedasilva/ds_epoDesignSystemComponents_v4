import React from 'react';
import { SplitterPanel as BaseSplitterPanel, SplitterPanelProps } from 'primereact/splitter';

export const SplitterPanel = React.forwardRef((props: SplitterPanelProps, ref: any) => {
  return (
    <BaseSplitterPanel ref={ref} {...props}>
      {props.children}
    </BaseSplitterPanel>
  );
});
