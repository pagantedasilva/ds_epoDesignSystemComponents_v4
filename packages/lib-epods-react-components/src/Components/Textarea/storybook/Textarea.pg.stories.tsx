import React from 'react';

import { FormControl } from '../../Form-control';
import { Textarea } from '..';
import { IPropTypes } from './TextareaDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
  title: 'Drupal/Forms/Textarea',
  component: Textarea,
  argTypes: {
    'aria-label': { table: { disable: true } },
    'aria-describedby': { table: { disable: true } },
    'aria-labelledby': { table: { disable: true } },
    error: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
    warning: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
    positive: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
    placeholder: { table: { disable: true } },
    clearable: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
    disabled: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
    readOnly: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
    phantom: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
    resizable: { table: { category: 'Theme and layout' } },
    size: {
      table: { category: 'Theme and layout' },
      control: { type: 'radio', options: ['mini', 'compact', 'default', 'large'] },
      defaultValue: 'default',
    },
    autoFocus: { table: { disable: true } },
    pattern: { table: { disable: true } },
    required: { table: { disable: true } },
    value: { table: { disable: true } },
    onBlur: { table: { disable: true } },
    onChange: { table: { disable: true } },
    onKeyDown: { table: { disable: true } },
    onKeyPress: { table: { disable: true } },
    onKeyUp: { table: { disable: true } },
    onFocus: { table: { disable: true } },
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
        code: `export const Example = ({ error, disabled, positive, ...args }: IExampleTypes) => {
	const [value, setValue] = React.useState('');
	const maxChars = 50;
	return (
		<div className="p-xs my-0">
			<FormControl
				error={error || value?.length > maxChars}
				disabled={disabled}
				positive={positive}
				warning={warning}
				label={
					<>
						Textarea: <span className="regular">(optional)</span>
					</>
				}
				caption={() => (
					<>
						Counter: {value?.length} / {maxChars}
					</>
				)}
			>
				<Textarea
					{...args}
					placeholder="Placeholder"
					id="textarea"
					value={value}
					warning={warning}
					onChange={(e: any) => setValue(e.target.value)}
				></Textarea>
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

export const PlaygroundLite = ({ error, disabled, positive, size, warning, ...args }: IPropTypes) => {
  const [value, setValue] = React.useState('');
  const maxChars = 50;
  return (
    <div className="p-xs my-0">
      <FormControl
        error={error || value?.length > maxChars}
        disabled={disabled}
        positive={positive}
        warning={warning}
        size={size}
        label={
          <>
            Textarea: <span className="regular">(optional)</span>
          </>
        }
        caption={() => (
          <>
            Counter: {value?.length} / {maxChars}
          </>
        )}
      >
        <Textarea
          {...args}
          size={size}
          disabled={disabled}
          warning={warning}
          placeholder="Placeholder"
          id="textarea"
          value={value}
          onChange={(e: any) => setValue(e.target.value)}
        ></Textarea>
      </FormControl>
    </div>
  );
};
