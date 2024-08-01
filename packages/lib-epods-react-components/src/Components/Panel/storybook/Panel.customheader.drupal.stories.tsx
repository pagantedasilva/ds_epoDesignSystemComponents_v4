import React from 'react';

import { Button } from '../../Button';
import { Panel } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Drupal/Information/Panel/CustomHeader',
  component: Panel,

  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const Example = () => {
  const [status, setStatus] = React.useState(false);

  const handleClick = (e: Event & KeyboardEvent) => {
    var code = e.key !== undefined ? e.key : e.code !== undefined ? e.code : undefined;
    if (e.type === 'keydown') {
      if (code === ' ' || code == 'Enter') {
        setStatus(!status);
      }
    } else {
      setStatus(!status);
    }
  };

  return (
    <div className="p-m my-0" style={{ height: '300px', width: '500px' }}>
      <Panel
        expanded={status}
        onClick={(e) => setStatus(!status)}
        onKeyDown={(e) => handleClick(e)}
        title={
          <div className={'d-flex justify-content-between align-items-center w-100 '}>
            <div>Panel header</div>
            <div
              className="d-flex align-items-center"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <small className="mr-s my-0 text-ds-dark">{status ? '' : ' Some summary '}</small>
              <Button theme="tertiary" size="mini">
                Action
              </Button>
            </div>
          </div>
        }
      >
        <PlaceholderComponent className="mt-0 mb-0" />
      </Panel>
    </div>
  );
};
