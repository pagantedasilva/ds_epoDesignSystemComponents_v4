import React from 'react';

import { Textarea, IPropTypes } from './TextareaDoc';
import { FormControl } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea as _Textarea } from '..';
import { Textarea as BaseTextarea } from '../base';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Forms/Textarea/Patterns/Phantom Save',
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

export const PhantomSave = (args: IPropTypes) => {
  const [value, setValue] = React.useState('');
  const [savedValue, setSavedValue] = React.useState('');
  const [isFocused, setFocused] = React.useState(false);
  return (
    <FormControl
      label={
        <>
          Textarea: <span className="regular">(optional)</span>
        </>
      }
      className="m-s"
      htmlFor="textarea-r"
      warning={value != savedValue}
      caption={value != savedValue ? 'Press save to save the content' : undefined}
    >
      <div>
        <Textarea
          phantom
          resizable
          placeholder="Placeholder"
          id="textarea-r"
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          warning={value != savedValue}
          onChange={(e: any) => setValue(e.target.value)}
          className={value != savedValue || isFocused ? 'rounded-0 rounded-top' : ''}
        ></Textarea>
        {(value != savedValue || isFocused) && (
          <div
            className={
              value != savedValue || isFocused
                ? 'rounded-bottom border p-xs d-flex justify-content-between'
                : 'p-xs d-flex justify-content-between'
            }
            style={
              {
                background: value != savedValue || isFocused ? 'var(--epods--color-bg-heading)' : undefined,
                borderBottom: '0',
              } as any
            }
          >
            <Button
              disabled={savedValue != ''}
              size="mini"
              theme="minimal"
              iconBefore="warning"
              onClick={() => {
                setValue('');
              }}
              className={savedValue != '' ? 'text-primary-action text-regular' : 'text-muted text-regular'}
            >
              Delete note
            </Button>
            <Button
              disabled={value == savedValue}
              size="mini"
              theme="secondary"
              iconBefore="save"
              onClick={() => {
                setSavedValue(value);
              }}
              text={'Save'}
            />
          </div>
        )}
      </div>
    </FormControl>
  );
};
