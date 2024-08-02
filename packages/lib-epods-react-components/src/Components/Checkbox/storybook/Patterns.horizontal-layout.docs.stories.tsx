import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { FormControl, FormControlFieldset } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Checkbox } from '..';

export default {
  title: 'Forms/Checkbox/Patterns/Horizontal Layout',
  component: Checkbox,
  parameters: {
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
											{'Long checkbox item label'}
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
											{'Checkbox label'}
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
											{'Short label'}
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
											{'Long checkbox item label'}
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
											{'Checkbox label'}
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
											{'Short label'}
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
											{'Long checkbox item label'}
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
											{'Checkbox label'}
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
											{'Short label'}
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

export const HorizontalLayout = () => {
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
              description={'Optional text'}
              checked={valueFirst}
              onChange={(e: any) => setValueFirst(e.target.checked)}
            >
              {'Long checkbox item label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={'Optional text'}
              checked={valueSecond}
              onChange={(e: any) => setValueSecond(e.target.checked)}
            >
              {'Checkbox label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={'Checkbox label'}
              isIndeterminate
              checked={valueThird}
              onChange={(e: any) => setValueThird(e.target.checked)}
            >
              {'Short label'}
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
              description={'Optional text'}
              checked={valueFirst}
              onChange={(e: any) => setValueFirst(e.target.checked)}
            >
              {'Long checkbox item label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={'Optional text'}
              checked={valueSecond}
              onChange={(e: any) => setValueSecond(e.target.checked)}
              error
            >
              {'Checkbox label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={'Checkbox label'}
              isIndeterminate
              error
              checked={valueThird}
              onChange={(e: any) => setValueThird(e.target.checked)}
            >
              {'Short label'}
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
              description={'Optional text'}
              checked={valueFirst}
              onChange={(e: any) => setValueFirst(e.target.checked)}
            >
              {'Long checkbox item label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={'Optional text'}
              checked={valueSecond}
              onChange={(e: any) => setValueSecond(e.target.checked)}
              disabled
            >
              {'Checkbox label'}
            </Checkbox>
          </div>
          <div className="mr-m">
            <Checkbox
              aria-label="Checkbox label"
              description={'Checkbox label'}
              isIndeterminate
              disabled
              checked={valueThird}
              onChange={(e: any) => setValueThird(e.target.checked)}
            >
              {'Short label'}
            </Checkbox>
          </div>
        </div>
      </FormControlFieldset>
    </>
  );
};
