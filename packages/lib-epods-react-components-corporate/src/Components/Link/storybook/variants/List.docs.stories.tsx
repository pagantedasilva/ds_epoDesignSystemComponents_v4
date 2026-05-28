import React from 'react';
import { Link } from '../../index';
import { LINK_ICON } from '../../types';
import { PdfDoc } from '@epo/epods-svg-icons/lib/Icons/PdfDoc';

export default {
  title: 'Navigation/Link/List',
  component: Link,
};

export const List = () => {
  return (
    <div className="d-flex" style={{ gap: '32px' }}>
      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">Normal</div>
        <Link hasIcon={LINK_ICON.list} icon="arrow_forward" href="#">
          List label content
        </Link>
      </div>

      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">Small</div>
        <Link
          hasIcon={LINK_ICON.list}
          icon="open_in_new"
          size="small"
          href="#"
          title="Open List label content in a new tab"
          aria-label="List label content open in a new tab"
        >
          List label content
        </Link>
      </div>

      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">DS SVG React component</div>
        <Link hasIcon={LINK_ICON.list} href="#" icon={<PdfDoc size="small" />}>
          Label content
        </Link>
      </div>
    </div>
  );
};
