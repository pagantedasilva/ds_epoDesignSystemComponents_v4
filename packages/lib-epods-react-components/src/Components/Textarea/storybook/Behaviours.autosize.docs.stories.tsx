import React from 'react';

import { Textarea, IPropTypes } from './TextareaDoc';
import { FormControl } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea as _Textarea } from '..';
import { Textarea as BaseTextarea } from '../base';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Forms/Textarea/Behaviours/Autosize',
  component: Textarea,
  argTypes: {},
  parameters: {
    actions: {
      //argTypesRegex: '^on.*',
      //handles: ['mouseover', 'click .btn'],
    },
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const Autosize = (args: IPropTypes) => {
  const [value, setValue] = React.useState('');

  function textAreaAdjust(o) {
    o.target.style.height = '1px';
    o.target.style.height = 0 + o.target.scrollHeight + 'px';
  }

  return (
    <FormControl
      label={
        <>
          Textarea: <span className="regular">(optional)</span>
        </>
      }
      className="m-s"
    >
      <Textarea
        //onKeyUp={textAreaAdjust}
        //rows={(value.match(/\n/g)||[]).length + 1}
        clearable
        //resizable
        rows={1}
        value={value}
        onChange={(e: any) => {
          setValue(e.target.value);
          textAreaAdjust(e);
        }}
        placeholder="Placeholder"
        id="textarea-r"
      ></Textarea>
    </FormControl>
  );
};
