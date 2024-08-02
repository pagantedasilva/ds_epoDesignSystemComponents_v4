import React, { useState } from 'react';
import { Checkbox as _Checkbox, IPropTypes } from './CheckboxDoc';
import { useStyletron } from '../../../Themes';
import { FormControl, FormControlFieldset } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Checkbox } from '..';

export default {
  title: 'Drupal/Forms/Checkbox/HorizontalLayout',
  component: Checkbox,
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const HorizontalLayout = (args: IPropTypes) => {
					const [valueFirst, setValueFirst] = useState(false);
					const [valueSecond, setValueSecond] = useState(true);
					const [valueThird, setValueThird] = useState(false);
					return (
						<>
							<FormControlFieldset className="mb-m w-fitcontent mw-100" caption="Caption group" label="Default:">
								<div className="d-flex flex-wrap w-100">
									<div className="mr-m">
										<Checkbox
											aria-label="Checkbox label"
											description={args.description || 'Optional text'}
											checked={valueFirst}
											onChange={(e: any) => setValueFirst(e.target.checked)}
											size={args.size}
										>
											{args.children || 'Long checkbox item label'}
										</Checkbox>
									</div>
									<div className="mr-m">
										<Checkbox
											aria-label="Checkbox label"
											description={args.description || 'Optional text'}
											checked={valueSecond}
											onChange={(e: any) => setValueSecond(e.target.checked)}
											size={args.size}
										>
											{args.children || 'Checkbox label'}
										</Checkbox>
									</div>
									<div className="mr-m">
										<Checkbox
											aria-label="Checkbox label"
											description={args.description || 'Checkbox label'}
											isIndeterminate
											checked={valueThird}
											onChange={(e: any) => setValueThird(e.target.checked)}
											size={args.size}
										>
											{args.children || 'Short label'}
										</Checkbox>
									</div>
								</div>
							</FormControlFieldset>
							<FormControlFieldset className="mb-m w-fitcontent mw-100" caption="Caption group" label="Error:" error>
								<div className="d-flex flex-wrap w-100">
									<div className="mr-m">
										<Checkbox
											error
											aria-label="Checkbox label"
											description={args.description || 'Optional text'}
											checked={valueFirst}
											size={args.size}
											onChange={(e: any) => setValueFirst(e.target.checked)}
										>
											{args.children || 'Long checkbox item label'}
										</Checkbox>
									</div>
									<div className="mr-m">
										<Checkbox
											aria-label="Checkbox label"
											description={args.description || 'Optional text'}
											checked={valueSecond}
											size={args.size}
											onChange={(e: any) => setValueSecond(e.target.checked)}
											error
										>
											{args.children || 'Checkbox label'}
										</Checkbox>
									</div>
									<div className="mr-m">
										<Checkbox
											aria-label="Checkbox label"
											description={args.description || 'Checkbox label'}
											isIndeterminate
											error
											checked={valueThird}
											size={args.size}
											onChange={(e: any) => setValueThird(e.target.checked)}
										>
											{args.children || 'Short label'}
										</Checkbox>
									</div>
								</div>
							</FormControlFieldset>
							<FormControlFieldset className="mb-m w-fitcontent mw-100" caption="Caption group" label="Disabled:" disabled>
								<div className="d-flex flex-wrap w-100">
									<div className="mr-m">
										<Checkbox
											disabled
											aria-label="Checkbox label"
											description={args.description || 'Optional text'}
											checked={valueFirst}
											size={args.size}
											onChange={(e: any) => setValueFirst(e.target.checked)}
										>
											{args.children || 'Long checkbox item label'}
										</Checkbox>
									</div>
									<div className="mr-m">
										<Checkbox
											aria-label="Checkbox label"
											description={args.description || 'Optional text'}
											checked={valueSecond}
											size={args.size}
											onChange={(e: any) => setValueSecond(e.target.checked)}
											disabled
										>
											{args.children || 'Checkbox label'}
										</Checkbox>
									</div>
									<div className="mr-m">
										<Checkbox
											aria-label="Checkbox label"
											description={args.description || 'Checkbox label'}
											isIndeterminate
											disabled
											checked={valueThird}
											size={args.size}
											onChange={(e: any) => setValueThird(e.target.checked)}
										>
											{args.children || 'Short label'}
										</Checkbox>
									</div>
								</div>
							</FormControlFieldset>
						</>
					);
				};`,
      },
    },
  },
};

export const Example = (args: IPropTypes) => {
  const [valueFirst, setValueFirst] = useState(false);
  const [valueSecond, setValueSecond] = useState(true);
  const [valueThird, setValueThird] = useState(false);
  return (
    <>
      <FormControlFieldset className="mb-m w-fitcontent mw-100" caption="Caption group" label="Default:">
        <div className="d-flex flex-wrap w-100">
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={args.description || 'Optional text'}
              checked={valueFirst}
              onChange={(e: any) => setValueFirst(e.target.checked)}
              size={args.size}
              checkboxSize={args.checkboxSize}
            >
              {args.children || 'Long checkbox item label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={args.description || 'Optional text'}
              checked={valueSecond}
              onChange={(e: any) => setValueSecond(e.target.checked)}
              size={args.size}
              checkboxSize={args.checkboxSize}
            >
              {args.children || 'Checkbox label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={args.description || 'Checkbox label'}
              isIndeterminate
              checked={valueThird}
              onChange={(e: any) => setValueThird(e.target.checked)}
              size={args.size}
              checkboxSize={args.checkboxSize}
            >
              {args.children || 'Short label'}
            </Checkbox>
          </div>
        </div>
      </FormControlFieldset>
      <FormControlFieldset className="mb-m w-fitcontent mw-100" caption="Caption group" label="Error:" error>
        <div className="d-flex flex-wrap w-100">
          <div className="mr-m">
            <Checkbox
              error
              aria-label="Checkbox label"
              description={args.description || 'Optional text'}
              checked={valueFirst}
              size={args.size}
              checkboxSize={args.checkboxSize}
              onChange={(e: any) => setValueFirst(e.target.checked)}
            >
              {args.children || 'Long checkbox item label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={args.description || 'Optional text'}
              checked={valueSecond}
              size={args.size}
              checkboxSize={args.checkboxSize}
              onChange={(e: any) => setValueSecond(e.target.checked)}
              error
            >
              {args.children || 'Checkbox label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={args.description || 'Checkbox label'}
              isIndeterminate
              error
              checked={valueThird}
              size={args.size}
              checkboxSize={args.checkboxSize}
              onChange={(e: any) => setValueThird(e.target.checked)}
            >
              {args.children || 'Short label'}
            </Checkbox>
          </div>
        </div>
      </FormControlFieldset>
      <FormControlFieldset className="mb-m w-fitcontent mw-100" caption="Caption group" label="Disabled:" disabled>
        <div className="d-flex flex-wrap w-100">
          <div className="mr-m">
            <Checkbox
              disabled
              aria-label="Checkbox label"
              description={args.description || 'Optional text'}
              checked={valueFirst}
              size={args.size}
              checkboxSize={args.checkboxSize}
              onChange={(e: any) => setValueFirst(e.target.checked)}
            >
              {args.children || 'Long checkbox item label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={args.description || 'Optional text'}
              checked={valueSecond}
              size={args.size}
              checkboxSize={args.checkboxSize}
              onChange={(e: any) => setValueSecond(e.target.checked)}
              disabled
            >
              {args.children || 'Checkbox label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={args.description || 'Checkbox label'}
              isIndeterminate
              disabled
              checked={valueThird}
              size={args.size}
              checkboxSize={args.checkboxSize}
              onChange={(e: any) => setValueThird(e.target.checked)}
            >
              {args.children || 'Short label'}
            </Checkbox>
          </div>
        </div>
      </FormControlFieldset>
    </>
  );
};
