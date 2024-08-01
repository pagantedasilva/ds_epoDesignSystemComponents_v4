import React from 'react';

import { Textarea, TextareaProps } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Textarea/Theme and layout/Captions',
  component: Textarea,
  argTypes: argTypes,
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
        code: `export const Captions = (args: TextareaProps) => {
						const [css] = useStyletron();
						return (
							<div>
								<div className="p-m resizable border border-dashed rounded m-m mb-l">
									<FormControl label={'Default'} caption="Caption Caption Caption Caption Caption">
										<Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" className="w-auto" />
									</FormControl>
								</div>
								<br />
								<div className="p-m resizable border border-dashed rounded m-m mb-l">
									<FormControl
										label={'Disabled'}
										caption="Caption Caption Caption Caption Caption"
										caption-props={{ className: 'd-inline m-0 align-text-top' }}
									>
										<Textarea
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
										caption="Caption Caption Caption Caption Caption"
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
										<Textarea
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
					};`,
      },
    },
  },
};

export const Captions = (args: TextareaProps) => {
  const [css] = useStyletron();
  return (
    <div>
      <div className="p-m resizable border border-dashed rounded m-m mb-l">
        <FormControl label={'Default'} caption="Caption Caption Caption Caption Caption">
          <Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" className="w-auto" />
        </FormControl>
      </div>
      <br />
      <div className="p-m resizable border border-dashed rounded m-m mb-l">
        <FormControl
          label={'Disabled'}
          caption="Caption Caption Caption Caption Caption"
          caption-props={{ className: 'd-inline m-0 align-text-top' }}
        >
          <Textarea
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
          caption="Caption Caption Caption Caption Caption"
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
          <Textarea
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
