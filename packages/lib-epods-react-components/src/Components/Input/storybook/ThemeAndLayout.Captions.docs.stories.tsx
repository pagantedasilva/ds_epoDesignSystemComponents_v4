import React from 'react';

import { Input, InputProps } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Input/Theme and layout/Captions',
  component: Input,
  argTypes: argTypes,
  parameters: {
    actions: {},
    docs: {},
  },
};

export const Captions = (args: InputProps) => {
  const [css] = useStyletron();
  return (
    <div>
      <div className="p-m resizable border border-dashed rounded m-m mb-l">
        <FormControl
          label={'Default'}
          caption="This is a long caption that demonstrates how text looks like when there is enough space for it"
        >
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" className="w-auto" />
        </FormControl>
      </div>
      <br />
      <div className="p-m resizable border border-dashed rounded m-m mb-l">
        <FormControl
          label={'Disabled'}
          caption="This is a long caption that demonstrates how text truncates when space is limited"
          caption-props={{
            className: 'm-0 align-top',
            style: { width: '50px' },
          }}
          overrides={{
            ControlContainer: {
              style: {
                display: 'inline-flex',
                alignItems: 'center',
                marginBottom: 0,
              },
            },
          }}
        >
          <Input
            size={args.size}
            placeholder="Placeholder"
            aria-label="Real label"
            className="w-auto mr-s2 d-inline-block"
            disabled
          />
        </FormControl>
      </div>
      <br />
      <div className="p-m resizable border border-dashed rounded m-m mb-l">
        <FormControl
          label="Disabled"
          label-props={{ className: 'd-inline-block m-0 ml-s2 w-auto' }}
          caption="This is a long caption used as an example"
          caption-props={{ className: 'd-inline ml-s2 text-ellipsis-2' }}
          className="d-flex align-items-center"
          overrides={{
            ControlContainer: {
              style: {
                display: 'inline-flex',
                alignItems: 'center',
                marginBottom: 0,
              },
            },
          }}
        >
          <Input
            size={args.size}
            placeholder="Placeholder"
            aria-label="Real label"
            className={'d-inline-block ml-s2 w-auto ' + css({ minWidth: '150px' })}
            disabled
          />
        </FormControl>
      </div>
    </div>
  );
};
