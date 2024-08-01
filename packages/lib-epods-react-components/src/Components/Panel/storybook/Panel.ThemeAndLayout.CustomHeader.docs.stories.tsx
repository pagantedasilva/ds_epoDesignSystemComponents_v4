import React from 'react';

import { Button } from '../../Button';
import { Panel } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { useStyletron } from 'styletron-react';

export default {
  title: 'Information/Panel/Theme and layout/Custom Header',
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

export const CustomHeader = () => {
  const [value, setValue] = React.useState(false);
  const [css] = useStyletron();

  return (
    <div style={{ width: '500px' }}>
      <Panel
        expanded={value}
        onChange={(e) => setValue(e.expanded)}
        title={
          <div className={'d-flex justify-content-between align-items-center w-100 ' + css({ height: '18px' })}>
            <div>Panel header</div>
            <div
              className="d-flex align-items-center"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <p className="mr-s my-0 text-ds-dark">{value ? '' : ' Some summary '}</p>
              <Button theme="tertiary" size="mini">
                Action
              </Button>
            </div>
          </div>
        }
      >
        Praesent condimentum ante ac ipsum aliquam, acscelerisque velit sagittis. Ut sit amet libero scelerisque,
        accumsan ante vitae, hendrerit tellus. Nullam metus est, vehicula a aliquet id, lobortis in mauris.
      </Panel>
    </div>
  );
};
