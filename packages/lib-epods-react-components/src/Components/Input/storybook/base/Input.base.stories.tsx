import React, { useState } from 'react';

import { Input, IPropTypes } from './InputDoc';
import { FormControl } from '../../../Form-control';
import { Button } from '../../../Button';
import { Input as _Input } from '../..';
import { Input as BaseInput, InputProps } from '../../base';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../../Utilities/types/SharedProps';
import { Textarea } from '../../../Textarea';
import { useStyletron } from '../../../../Themes';

export default {
  title: 'Forms/Input',
  component: Input,
  argTypes: {
    clearable: { table: { category: 'Theme and layout' } },
    disabled: { table: { category: 'Theme and layout' } },
    readOnly: { table: { category: 'Theme and layout' } },
    size: {
      table: { category: 'Theme and layout' },
      control: { type: 'radio', options: ['mini', 'compact', 'default', 'large'] },
      defaultValue: 'default',
    },
    iconBefore: { table: { category: 'Theme and layout' } },
    iconAfter: { table: { category: 'Theme and layout' } },
    placeholder: { table: { category: 'Theme and layout' } },
    positive: { table: { category: 'Theme and layout' } },
    warning: { table: { category: 'Theme and layout' } },
    error: { table: { category: 'Theme and layout' } },
    type: { table: { category: 'Theme and layout' } },
    value: { table: { category: 'Options' } },
    clearOnEscape: { table: { category: 'Options' } },
    inputMode: { table: { category: 'Options' } },
    pattern: { table: { category: 'Options' } },
    required: { table: { category: 'Options' } },
    autoComplete: { table: { category: 'Options' } },
    autoFocus: { table: { category: 'Options' } },
    max: { table: { category: 'Options' } },
    maxLength: { table: { category: 'Options' } },
    min: { table: { category: 'Options' } },
    onBlur: { table: { category: 'Events' } },
    onChange: { table: { category: 'Events' } },
    onFocus: { table: { category: 'Events' } },
    onKeyDown: { table: { category: 'Events' } },
    onKeyPress: { table: { category: 'Events' } },
    onKeyUp: { table: { category: 'Events' } },
    ...getStorybookBaseTableConfig,
    id: { table: { category: 'Input item properties' } },
    ...getStorybookFormTableConfig,
    name: { table: { category: 'Input item properties' } },
    inputRef: { table: { category: 'Input item properties' } },
    className: { table: { category: 'Input item properties' } },
    'aria-errormessage': { table: { category: 'Input item properties' } },
    'aria-describedby': { table: { category: 'Input item properties' } },
    'aria-label': { table: { category: 'Input item properties' } },
    'aria-labelledby': { table: { category: 'Input item properties' } },
  },
  parameters: {
    actions: {
      //argTypesRegex: '^on.*',
      //handles: ['mouseover', 'click .btn'],
    },
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const RefOverrides = () => {
  const myRef = React.createRef();
  const myIRef = React.createRef<HTMLInputElement>();
  const [value, setValue] = useState<any>('');
  const [ivalue, setIValue] = useState('');

  const [css, theme] = useStyletron();

  const f = function (k: any, v: any) {
    return k && v && typeof v !== 'number' ? '' + v : v;
  };

  return (
    <div>
      <div
        style={{
          padding: '16px',
        }}
      >
        <_Input
          ref={myRef}
          overrides={{
            Root: {
              style: {
                height: '64px',
                minWidth: '100%',
              },
            },
            Input: {
              style: {
                fontSize: 'var(--epods--font-size-h2)',
              },
            },
          }}
          placeholder="Type a title"
          inputRef={myIRef}
          value={ivalue}
          aria-label="Real label"
          onChange={(e: any) => {
            setIValue(e.target.value);
          }}
          className="w-8-24"
        />
      </div>
      <div className="m-xl p-l border rounded">
        <Button
          className="mb-l"
          onClick={() => {
            setValue(
              'Check console log \n -------------------------\n\n ' +
                JSON.stringify(myRef, f, 4) +
                '\n inputRef \n -------------------------\n\n ' +
                JSON.stringify(myIRef, f, 4)
            );
            console.log('myRef :: ', myRef);
            console.log('myIRef :: ', myIRef);
          }}
        >
          Press to get the REF
        </Button>

        <FormControl label="Ref result">
          <Textarea id="ref" readOnly value={value} className={`mb-l ${css({ minHeight: '200px' })}`}></Textarea>
        </FormControl>

        <FormControl label="Override">
          <Textarea
            id="override"
            readOnly
            className={css({ minHeight: '300px' })}
            value={JSON.stringify(
              {
                Root: {
                  style: {
                    height: '64px',
                    minWidth: '100%',
                  },
                },
                Input: {
                  style: {
                    fontSize: 'var(--epods--font-size-h2)',
                  },
                },
              },
              null,
              4
            )}
          ></Textarea>
        </FormControl>
      </div>
    </div>
  );
};

export const BaseComponent = (args: InputProps) => {
  const [value, setValue] = React.useState('Default text');

  return (
    <FormControl label={'Baseweb input with DS styling on it'} caption="Optional help text" className="w-16-24">
      <BaseInput
        clearable
        value={value}
        onChange={(event) => setValue(event.currentTarget.value)}
        aria-label="Base input"
        {...args}
      />
    </FormControl>
  );
};
