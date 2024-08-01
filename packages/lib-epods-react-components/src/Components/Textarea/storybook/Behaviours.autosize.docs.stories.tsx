import React from 'react';

import { FormControl } from '../../Form-control';
import { Textarea, Textarea as _Textarea } from '..';

export default {
  title: 'Forms/Textarea/Behaviours/Autosize',
  component: Textarea,
  argTypes: {},
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
        code: `export const Autosize = () => {
					const [value, setValue] = React.useState('');
					
					const textAreaAdjust = (o) => {
						o.target.style.height = '1px';   
						o.target.style.height = (0+o.target.scrollHeight)+"px"; 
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
							clearable
							rows={1}
							value={value}
							onChange={(e: any) => {
								setValue(e.target.value); 
								textAreaAdjust(e)
							}}
							placeholder="Placeholder"
							id="textarea-r"
						></Textarea>
					</FormControl>
				)};`,
      },
      description: {
        component: '',
      },
    },
  },
};

export const Autosize = () => {
  const [value, setValue] = React.useState('');

  const textAreaAdjust = (o) => {
    o.target.style.height = '1px';
    o.target.style.height = 0 + o.target.scrollHeight + 'px';
  };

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
        clearable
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
