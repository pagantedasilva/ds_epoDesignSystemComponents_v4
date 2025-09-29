import React from 'react';
import { Link } from '../../index';

export default {
  title: 'Navigation/Link/External',
  component: Link,
};

export const External = () => {
  return (
    <div className="d-flex" style={{ gap: '32px' }}>
      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">Normal</div>
        <Link
          hasIcon="before"
          href="#"
          title="Open Label content in a new tab"
          aria-label="Label content open in a new tab"
        >
          Label content
        </Link>
      </div>

      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">Small</div>
        <Link
          hasIcon="before"
          size="small"
          href="#"
          title="Open Label content in a new tab"
          aria-label="Label content open in a new tab"
        >
          Label content
        </Link>
      </div>
    </div>
  );
};
