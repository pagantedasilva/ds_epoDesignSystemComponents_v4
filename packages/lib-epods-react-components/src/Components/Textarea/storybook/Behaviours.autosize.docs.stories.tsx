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
      source: {
        type: 'code', // It shows all code of story not only the button definition
        code: `export const Resizable = (args: IPropTypes) => (
	<FormControl
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea
			resizable
			placeholder="Placeholder"
			id="textarea-r"
			value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
		></Textarea>
	</FormControl>
);`,
      },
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
