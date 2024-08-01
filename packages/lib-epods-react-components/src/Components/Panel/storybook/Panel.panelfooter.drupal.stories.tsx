import React from 'react';

import { Button } from '../../Button';
import { PanelFooter, Panel } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { Link } from '../../Link';

export default {
  title: 'Drupal/Information/Panel/PanelFooter',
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
  const handleClick = (e) => {
    var code = e.key !== undefined ? e.key : e.code !== undefined ? e.code : undefined;
    if (e.type == 'keydown') {
      if (code == ' ' || code == 'Enter') {
        setStatus(!status);
      }
    } else {
      setStatus(!status);
    }
  };
  return (
    <div className="p-m my-0" style={{ height: '250px', width: '500px' }}>
      <Panel title="Panel header" expanded={status} onClick={(e) => handleClick(e)} onKeyDown={(e) => handleClick(e)}>
        <PlaceholderComponent className="mt-0 mb-0" />
        <PanelFooter>
          <Link as="button" onClick={() => null}>
            Link as button
          </Link>
          <div>
            <Button theme="secondary" className="mr-s" disabled>
              Button
            </Button>
            <Button onClick={(e) => handleClick(e)}>Close</Button>
          </div>
        </PanelFooter>
      </Panel>
    </div>
  );
};
