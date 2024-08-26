import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { FormControl, FormControlFieldset } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Checkbox } from '..';
import { Tooltip } from '../../Tooltip';

export default {
  title: 'Forms/Checkbox/Variants/Icons',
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

export const Icons = () => {
  const [checkA, setCheckA] = useState(false);
  const [checkB, setCheckB] = useState(true);
  return (
    <div>
      <div className="d-flex">
        <Tooltip content="Favourite" placement="right">
          <div>
            <Checkbox
              aria-label="Favourite"
              checked={checkA}
              id="e01"
              onChange={(e: any) => {
                const target = e.target as HTMLInputElement;
                setCheckA(target.checked);
              }}
              checkmarkIcon="search"
              className="d-inline"
            />
          </div>
        </Tooltip>
        <label htmlFor="e01" for="e01" className="d-inline">
          Checkmark icon
        </label>
      </div>
      <br />
      <div className="d-flex">
        <Tooltip content="Like">
          <div className="d-inline-flex">
            <Checkbox
              aria-label="Like"
              checked={checkB}
              id="e02"
              onChange={(e: any) => {
                const target = e.target as HTMLInputElement;
                setCheckB(target.checked);
              }}
              checkmarkIcon="search"
              checkmarkIconActive="purple"
            />
          </div>
        </Tooltip>
        <label htmlFor="e02" for="e02" className="d-inline-flex">
          Checkmark icon and active colour
        </label>
      </div>
    </div>
  );
};
