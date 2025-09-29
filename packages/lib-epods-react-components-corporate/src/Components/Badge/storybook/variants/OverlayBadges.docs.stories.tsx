import React from 'react';
import { Badge } from '../..';
import { Button } from '@epo/epods-react-components/lib/Components/Button';

export default {
  title: 'Information/Badge/Variants',
  component: Badge,
};

export const OverlayBadge = () => {
  return (
    <>
      <div className="d-flex align-items-start">
        <div className="ml-m">
          <h5>Dot</h5>
          <div className={'d-flex position-relative'}>
            <Button
              theme={'tertiary-phantom'}
              iconBefore="dock_right"
              endEnhancer={<Badge className={'position-absolute mt-n-m ml-n-s2'} theme={'blue'} />}
            ></Button>
          </div>
        </div>

        <div className="ml-m">
          <h5>Number</h5>
          <div className={'d-flex position-relative'}>
            <Button
              theme={'tertiary-phantom'}
              iconBefore="markunread"
              endEnhancer={
                <Badge className={'position-absolute mt-n-m1 ml-n-m'} theme={'blue'}>
                  4
                </Badge>
              }
            ></Button>
          </div>
        </div>
      </div>
    </>
  );
};
