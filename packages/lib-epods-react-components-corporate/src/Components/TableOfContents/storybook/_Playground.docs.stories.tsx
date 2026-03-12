import React from 'react';
import { TableOfContents } from '../';
import { DATA } from './mockData';

export default {
  title: 'Information/TableOfContents',
};

export const PlaygroundLite = () => {
  return (
    <div>
      <div className="p-s bg-light rounded-sm" style={{ width: '350px' }}>
        <TableOfContents
          items={DATA}
          activeElementId={'ch-6'}
          onNavigate={(item) => {
            console.log(item.label);
          }}
        />
      </div>
    </div>
  );
};
