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
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
			source: {
				type: 'code',
				code: `export const HorizontalLayout = (args: any) => {
	const [valueFirst, setValueFirst] = useState(false);
	const [valueSecond, setValueSecond] = useState(true);
	const [valueThird, setValueThird] = useState(false);
	return (
		<div className="d-flex flex-wrap w-100">
			<div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
				<FormControlFieldset className="mb-m w-fitcontent mw-100" caption="Caption group" label="Default:" className="h-100">
					<>
						<div className="w-100">
							<Checkbox
								aria-label="Checkbox label"
								checked={valueFirst}
								onChange={(e: any) => setValueFirst(e.target.checked)}
							>
								{args.children || 'Checkbox label'}
							</Checkbox>
						</div>
						<div className="w-100">
							<Checkbox
								aria-label="Checkbox label"
								className="mt-xs"
								checked={valueSecond}
								onChange={(e: any) => setValueSecond(e.target.checked)}
							>
								{args.children || 'Checkbox label'}
							</Checkbox>
						</div>
						<div className="w-100">
							<Checkbox
								className="mt-xs"
								aria-label="Checkbox label"
								description={args.description || 'Checkbox label'}
								isIndeterminate
								checked={valueThird}
								onChange={(e: any) => setValueThird(e.target.checked)}
							>
								{args.children || 'Short label'}
							</Checkbox>
						</div>
					</>
				</FormControlFieldset>
			</div>
			<div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
				<FormControlFieldset className="mb-m w-fitcontent mw-100" caption="Caption group" label="Error:" className="h-100">
					<>
						<div className="w-100">
							<Checkbox
								error
								aria-label="Checkbox label"
								checked={valueFirst}
								onChange={(e: any) => setValueFirst(e.target.checked)}
								description={args.description || 'Optional text'}
							>
								{args.children || 'Checkboxlabel'}
							</Checkbox>
						</div>
						<div className="w-100">
							<Checkbox
								aria-label="Checkbox label"
								description={args.description || 'Optional text'}
								checked={valueSecond}
								onChange={(e: any) => setValueSecond(e.target.checked)}
								error
							>
								{args.children || 'Checkbox label'}
							</Checkbox>
						</div>
						<div className="w-100">
							<Checkbox
								aria-label="Checkbox label"
								description={args.description || 'Checkbox label'}
								isIndeterminate
								error
								checked={valueThird}
								onChange={(e: any) => setValueThird(e.target.checked)}
							>
								{args.children || 'Short label'}
							</Checkbox>
						</div>
					</>
				</FormControlFieldset>
			</div>
			<div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
				<FormControlFieldset className="mb-m w-fitcontent mw-100" caption="Caption group" label="Disabled:" className="h-100">
					<>
						<div className="w-100">
							<Checkbox
								disabled
								aria-label="Checkbox label"
								description={args.description || 'Optional text'}
								checked={valueFirst}
								onChange={(e: any) => setValueFirst(e.target.checked)}
							>
								{args.children || 'Checkboxlabel'}
							</Checkbox>
						</div>
						<div className="w-100">
							<Checkbox
								aria-label="Checkbox label"
								description={args.description || 'Optional text'}
								disabled
								checked={valueSecond}
								onChange={(e: any) => setValueSecond(e.target.checked)}
							>
								{args.children || 'Checkbox label'}
							</Checkbox>
						</div>
						<div className="w-100">
							<Checkbox
								aria-label="Checkbox label"
								description={args.description || 'Checkbox label'}
								isIndeterminate
								disabled
								checked={valueThird}
								onChange={(e: any) => setValueThird(e.target.checked)}
							>
								{args.children || 'Short label'}
							</Checkbox>
						</div>
					</>
				</FormControlFieldset>
			</div>
		</div>
	);
};`
			}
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