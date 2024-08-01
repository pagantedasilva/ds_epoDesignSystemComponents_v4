import React, { useState } from 'react';

import { Input, InputProps } from '..';
import { FormControl } from '../../Form-control';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
export default {
  title: 'Drupal/Forms/Input',
  component: Input,
  argTypes: {
    disabled: { table: { category: 'Theme and layout' } },
    readOnly: { table: { category: 'Theme and layout' } },
    iconBefore: { table: { category: 'Theme and layout' } },
    iconAfter: { table: { category: 'Theme and layout' } },
    placeholder: { table: { category: 'Theme and layout' }, defaultValue: 'Placeholder' },
    positive: { table: { category: 'Theme and layout' } },
    error: { table: { category: 'Theme and layout' } },
    warning: { table: { category: 'Theme and layout' } },
    phantom: { table: { category: 'Theme and layout' } },
    clearable: { table: { category: 'Theme and layout' } },
    size: {
      table: { category: 'Theme and layout' },
      control: { type: 'radio', options: ['mini', 'compact', 'default', 'large'] },
      defaultValue: 'default',
    },
    type: { table: { category: 'Theme and layout' }, options: ['text', 'number', 'password', 'color'] },
    value: { table: { disable: true } },
    clearOnEscape: { table: { disable: true } },
    inputMode: { table: { disable: true } },
    pattern: { table: { disable: true } },
    required: { table: { disable: true } },
    autoComplete: { table: { disable: true } },
    autoFocus: { table: { disable: true } },
    max: { table: { disable: true } },
    maxLength: { table: { disable: true } },
    min: { table: { disable: true } },
    onBlur: { table: { disable: true } },
    onChange: { table: { disable: true } },
    onFocus: { table: { disable: true } },
    onKeyDown: { table: { disable: true } },
    onKeyPress: { table: { disable: true } },
    onKeyUp: { table: { disable: true } },
    inputRef: { table: { disable: true } },
    'aria-errormessage': { table: { disable: true } },
    'aria-describedby': { table: { disable: true } },
    'aria-label': { table: { disable: true } },
    'aria-labelledby': { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code',
        code: `export const Example = ({ error, positive, disabled, warning, ...args }: InputProps) => {
						const [value, setValue] = useState('Default');
						const myRef = React.createRef();
						return (
							<div
								className="p-xs my-0"
								style={{
									width: '400px',
								}}
							>
								<FormControl
									caption="Optional help text	"
									error={error}
									positive={positive}
									warning={warning}
									disabled={disabled}
									label={
										<>
											Input example <span className="regular">(optional)</span>
										</>
									}
								>
									<Input
										{...args}
										inputRef={myRef}
										tabIndex={0}
										name="name"
										id="id-input"
										data-test="test"
										value={value}
										aria-label="Real label"
										warning={warning}
										disabled={disabled}
										onChange={(e: any) => {
											setValue(e.target.value);
											console.log(myRef);
										}}
									/>
								</FormControl>
							</div>
						);
					};`,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({ error, positive, disabled, size, warning, ...args }: InputProps) => {
  const [value, setValue] = useState('Default');
  const myRef = React.createRef<HTMLInputElement>();

  return (
    <div
      className="p-xs my-0"
      style={{
        width: '400px',
      }}
    >
      <FormControl
        caption="Optional help text"
        error={error}
        positive={positive}
        disabled={disabled}
        warning={warning}
        size={size}
        label={
          <>
            Input example <span className="regular">(optional)</span>
          </>
        }
      >
        <Input
          {...args}
          inputRef={myRef}
          tabIndex={0}
          name="name"
          id="id-input"
          data-test="test"
          value={value}
          size={size}
          aria-label="Real label"
          warning={warning}
          disabled={disabled}
          onChange={(e: any) => {
            setValue(e.target.value);
            console.log(myRef);
          }}
        />
      </FormControl>
    </div>
  );
};
