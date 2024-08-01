import React from 'react';

import { Button } from '../../Button';
import { FormControl } from '../../Form-control';
import { Textarea } from '..';

export default {
  title: 'Forms/Textarea/Patterns/Phantom Save',
  component: Textarea,
  argTypes: {},
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
        code: `export const PhantomSave = () => {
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
												background:
													value != savedValue || isFocused ? 'var(--epods--color-bg-heading)' : undefined,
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
											className={
												savedValue != '' ? 'text-primary-action text-regular' : 'text-muted text-regular'
											}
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
											children={'Save'}
										/>
									</div>
								)}
							</div>
						</FormControl>
					);
				};;`,
      },
      description: {
        component: '',
      },
    },
  },
};

export const PhantomSave = () => {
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
              children={'Save'}
            />
          </div>
        )}
      </div>
    </FormControl>
  );
};
