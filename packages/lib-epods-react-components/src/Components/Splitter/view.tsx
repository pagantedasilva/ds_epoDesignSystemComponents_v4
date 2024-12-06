import { Splitter, SplitterPanel, SplitterProps } from 'primereact/splitter';
import React from 'react';

export type SplitterPropsExt = SplitterProps & { panels: React.ReactNode[] };

export const View = React.forwardRef((props: SplitterPropsExt, ref: any) => {
  return (
    <Splitter
      pt={{
        gutterHandler: () => ({
          style: {
            display: 'none',
          },
        }),
        gutter: () => ({
          style: {
            border: '1px solid var(--epods--color-border)',
          },
        }),
      }}
    >
      {props.panels.map((panel, index) => (
        <SplitterPanel key={index}>{panel}</SplitterPanel>
      ))}
    </Splitter>
  );
});
