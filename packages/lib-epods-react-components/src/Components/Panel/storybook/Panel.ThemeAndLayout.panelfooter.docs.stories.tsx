import React from 'react';

import { Button } from '../../Button';
import { PanelFooter, Panel } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { Link } from '../../Link';

export default {
  title: 'Information/Panel/Theme and layout/Footer',
  component: Panel,

  parameters: {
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

export const Footer = () => {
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
      <Panel title="Panel title" expanded={status} onClick={(e) => handleClick(e)} onKeyDown={(e) => handleClick(e)}>
        Use this area to add text, images or videos.
        <PanelFooter>
          <Link as="button" onClick={() => null}>
            Link as button
          </Link>
          <div>
            <Button theme="secondary" className="mr-s" disabled>
              Button
            </Button>
            <Button onClick={(e) => handleClick(e)}>Button</Button>
          </div>
        </PanelFooter>
      </Panel>
    </div>
  );
};
