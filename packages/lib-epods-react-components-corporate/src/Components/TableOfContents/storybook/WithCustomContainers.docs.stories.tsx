import React, { useEffect, useState } from 'react';
import { TableOfContents } from '..';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { DATA } from './mockData';
import { IconButton } from '../../IconButton';
import { Button } from '../../Button';

export default {
  title: 'Information/TableOfContents/Patterns',
};

const Header = () => {
  return <div className="px-s py-xs h6 text-ds">Table of contents</div>;
};

export const CustomContainer = () => {
  return (
    <div className="d-flex gap-xs2">
      <div className="p-s border-dashed" style={{ width: '350px' }}>
        {'container width: 350px'}
        <div className="py-xs mb-m2 d-flex align-items-center text-ds gap-xs2 cursor-pointer">
          <MIcon size="small" icon="arrow_back" />
          <div>Parent section</div>
        </div>
        <div className="p-s bg-light rounded-sm">
          <Header />
          <TableOfContents items={DATA} onNavigate={(item) => console.log(item.id)} />
        </div>
      </div>
      <div className="p-s border-dashed" style={{ width: '650px' }}>
        {'container width: 650px'}
        <div className="py-xs mb-m2 d-flex align-items-center text-ds gap-xs2 cursor-pointer">
          <MIcon size="small" icon="arrow_back" />
          <div>Parent section</div>
        </div>
        <div className="p-s bg-light rounded-sm">
          <Header />
          <TableOfContents items={DATA} onNavigate={(item) => console.log(item.id)} />
        </div>
      </div>
    </div>
  );
};
export const MobileOverlayContainer = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Menu</Button>

      {/* Overlay Menu*/}
      {isOpen && (
        <div className="d-flex position-fixed z-dropdown" style={{ inset: 0 }} onClick={() => setIsOpen(false)}>
          {/* Panel */}
          <div className="p-m w-100 h-100 bg-light scrollable-y" onClick={(e) => e.stopPropagation()}>
            <div className="d-flex align-items-center justify-content-between">
              <Header />
              <IconButton theme="minimal" icon="close" onClick={() => setIsOpen(false)} />
            </div>

            <TableOfContents
              items={DATA}
              onNavigate={(item) => {
                console.log(item.id);
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};
