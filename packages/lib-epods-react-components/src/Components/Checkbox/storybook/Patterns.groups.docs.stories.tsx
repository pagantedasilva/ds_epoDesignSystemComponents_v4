import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { FormControl, FormControlFieldset } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Checkbox } from '..';

export default {
	title: 'Forms/Checkbox/Patterns/Groups',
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
											description={'Optional text'}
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
											description={'Optional text'}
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
											description={'Checkbox label'}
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
											description={'Optional text'}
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
											description={'Optional text'}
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
											description={'Checkbox label'}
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
											description={'Optional text'}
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
											description={'Optional text'}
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
											description={'Checkbox label'}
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
				};`
			}
		},
	},
};

export const NestedGroups = () => {
	const [checkA, setCheckA] = useState(false);
	const [checkB, setCheckB] = useState(true);

	const allChecked = () => checkA && checkB;
	const isIndeterminate = () => checkA || checkB;
	const [css, theme] = useStyletron();

	const placement = () => {
		return { paddingRight: 'var(--epods--space-inset-l)' };
	};
	return (
		<>
			<FormControlFieldset label="Default:" className="d-inline-block m-s">
				<div className={`${css({ width: '500px' })} resizable`} >
					<Checkbox
						aria-label="Checkbox label"
						description={'Optional text'}
						onChange={(e: any) => {
							const target = e.target as HTMLInputElement;
							setCheckA(target.checked);
							setCheckB(target.checked);
						}}
						isIndeterminate={checkA || checkB}
						checked={checkA && checkB}
					>
						Indeterminate checkbox if not all subcheckboxes are checked
					</Checkbox>
					<div style={{ ...placement() }}>
						<Checkbox
							aria-label="Checkbox label"
							description={'Optional text'}
							checked={checkA}
							onChange={(e: any) => {
								const target = e.target as HTMLInputElement;
								setCheckA(target.checked);
							}}
						>
							First subcheckbox
						</Checkbox>
						<Checkbox
							aria-label="Checkbox label"
							description={'Optional text'}
							checked={checkB}
							onChange={(e: any) => {
								const target = e.target as HTMLInputElement;
								setCheckB(target.checked);
							}}
						>
							Second subcheckbox
						</Checkbox>
					</div>
				</div>
			</FormControlFieldset>
		</>
	);
};
