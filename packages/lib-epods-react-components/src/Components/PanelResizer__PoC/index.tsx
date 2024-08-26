/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import PanelResizerContainer from './component/PanelResizer/PanelResizer_PoC';

export const PanelResizer = React.forwardRef((props: any, ref: any) => {
  return <PanelResizerContainer {...props} ref={ref} />;
});
