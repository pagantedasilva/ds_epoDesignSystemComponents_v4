import React from 'react';
import { Input } from '../../Input';
import { Panel } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Information/Panel/Variants/Editable Header',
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

export const EditableHeader = () => {
  const [status, setStatus] = React.useState(false);
  const [panelTitle, setPanelTitle] = React.useState('Header title');
  const handleClick = (e) => {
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
            <div
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="my-n-s"
            >
              <Input
                phantom
                value={panelTitle}
                asTitle="h4"
                onChange={(e) => {
                  setPanelTitle(e.target.value);
                }}
              />
            </div>
          </div>
        }
      >
        <PlaceholderComponent className="mt-0 mb-0" />
      </Panel>
    </div>
  );
};
