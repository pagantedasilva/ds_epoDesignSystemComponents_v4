import React from 'react';
import { SplitterComponent } from '..';

export default {
  title: 'Experimental/Splitter',
  component: SplitterComponent,
  args: {
    story: 'prod',
  },
};

export const SplitterTest = () => {
  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitterComponent
        panels={[
          <div
            style={{
              padding: '10px',
              height: '100%',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <button>MY FIRST PANEL</button>
            <button>MY FIRST PANEL</button>
            <button>MY FIRST PANEL</button>
            <button>MY FIRST PANEL</button>
            <button>MY FIRST PANEL</button>
          </div>,
          <div
            style={{
              padding: '10px',
              height: '100%',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <button>MY SECOND PANEL</button>
            <button>MY SECOND PANEL</button>
            <button>MY SECOND PANEL</button>
            <button>MY SECOND PANEL</button>
            <button>MY SECOND PANEL</button>
          </div>,
        ]}
      />
    </div>
  );
};
