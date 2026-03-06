import React from 'react';
import { SideCanvasContentProps } from '../types';
import meta from '../../../meta-data.json';

export const SideCanvasContent: React.FC<SideCanvasContentProps> = ({
  sideCanvasStyle,
  effectiveRef,
  handleKeyDown,
  children,
}) => (
  <div
    data-epo={`side-canvas-${meta.version}`}
    className={sideCanvasStyle}
    ref={effectiveRef as React.Ref<HTMLDivElement>}
    onKeyDown={handleKeyDown}
  >
    {children}
  </div>
);
