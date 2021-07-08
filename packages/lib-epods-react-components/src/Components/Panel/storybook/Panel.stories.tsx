import React, { useState } from 'react';
import { PanelFooter } from '..';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { Checkbox } from '../../Checkbox';
import { Panel as _Panel } from '../';
import { FormControl } from '../../Form-control';
import { Link } from '../../Link';
import { Textarea } from '../../Textarea';
import { DocPanel as Panel, IPropTypes } from './PanelDoc';

export default {
	title: 'Information/Panel',
	component: Panel,
	argTypes: {
		title: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		onChange: { table: { category: 'Events' } },
		onClick: { table: { category: 'Events' } },
		onKeyDown: { table: { category: 'Events' } },
		disabled: { table: { category: 'Control' }, control: { type: 'boolean' } },
		expanded: { table: { category: 'Control' }, control: { type: 'boolean' }, defaultValue: true },
		withoutContainer: { table: { category: 'Control' } },
		renderPanelContent: { table: { disable: true } },
		renderAll: { table: { disable: true } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
		tabIndex: { table: { category: 'Header item properties' } },
		'header-props': { table: { category: 'Header item properties' } },
	},
	decorators: [
		/* Story => (
			<div style={{ width: '50rem' }}>
				<Story />
			</div>
		), */
	],
	parameters: {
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

export const Info = ({ title = 'Panel header', ...args }: IPropTypes) => {
	const [expanded, setExpanded] = useState(false);
	return (
		<div style={{ width: '50rem' }}>
			<Panel title={'Panel header '} expanded={expanded} onChange={() => setExpanded(!expanded)}>
				Praesent condimentum ante ac ipsum aliquam, acscelerisque velit sagittis. Ut sit amet libero
				scelerisque, accumsan ante vitae, hendrerit tellus. Nullam metus est, vehicula a aliquet id, lobortis in
				mauris.
			</Panel>
		</div>
	);
};

export const ActionButton = ({ ...args }: IPropTypes) => {
	const [expanded, setExpanded] = useState(false);
	return (
		<div style={{ width: '50rem' }}>
			<Panel title={'Panel header '} expanded={expanded} onChange={() => setExpanded(!expanded)}>
				Praesent condimentum ante ac ipsum aliquam, acscelerisque velit sagittis. Ut sit amet libero
				scelerisque, accumsan ante vitae, hendrerit tellus. Nullam metus est, vehicula a aliquet id, lobortis in
				mauris.
				<PanelFooter>
					<div>
						<Link href="#">More info</Link>
					</div>
					<div className="d-flex align-items-center">
						<Button>Action</Button>
					</div>
				</PanelFooter>
			</Panel>
		</div>
	);
};

export const Variants = (args: IPropTypes) => {
	const [value, setValue] = useState(false);
	const [css, theme] = useStyletron();

	return (
		<div style={{ width: '50rem' }}>
			<Panel
				expanded={value}
				onChange={(e: any) => setValue(e.expanded)}
				title={
					<div
						className={
							'd-flex justify-content-between align-items-center w-100 ' + css({ height: '1.8rem' })
						}
					>
						<div>Panel header</div>
						<div className="d-flex align-items-center">
							<p className="mr-s my-0 brand-grey-color">{value ? '' : ' Some sumary '}</p>
							<Button
								theme="secondary"
								onClick={(e: any) => {
									alert('button clicked');
									e.stopPropagation();
								}}
								onKeyPress={(e: any) => {
									alert('button pressed');
									e.stopPropagation();
								}}
							>
								action
							</Button>
						</div>
					</div>
				}
			>
				Praesent condimentum ante ac ipsum aliquam, acscelerisque velit sagittis. Ut sit amet libero
				scelerisque, accumsan ante vitae, hendrerit tellus. Nullam metus est, vehicula a aliquet id, lobortis in
				mauris.
			</Panel>
		</div>
	);
};

const WithDSComponent = ({ ...args }: IPropTypes) => {
	const [checkA, setCheckA] = useState(false);
	const [checkB, setCheckB] = useState(true);
	const [expanded, setExpanded] = useState(false);
	return (
		<div style={{ width: '50rem' }}>
			<Panel title={'Panel header'} expanded={expanded} onChange={() => setExpanded(!expanded)}>
				<div style={{ display: 'inline-block', width: '30rem' }}>
					<FormControl label="Default:">
						<div>
							<Checkbox
								aria-label="Checkbox label"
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
							<div className="pl-l">
								<Checkbox
									aria-label="Checkbox label"
									description={'Medium description. Medium description. Medium description'}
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
									description={'Medium description. Medium description. Medium description'}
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
					</FormControl>
				</div>
			</Panel>
		</div>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = useState<any>('');
	const [expanded, setExpanded] = useState(false);

	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	const text = 'User communication coming from the system or from another user, i.e., inbox message';

	return (
		<div>
			<div
				style={{
					padding: '1.6rem',
					width: '50rem',
				}}
			>
				<_Panel
					expanded={expanded}
					onChange={() => setExpanded(!expanded)}
					title={
						<div className="d-flex p-xl justify-content-space-between">
							Panel header<div>1324</div>1324
						</div>
					}
					ref={myRef}
					overrides={{
						PanelContainer: {
							style: {
								borderTopWidth: 0,
								borderBottomWidth: 0,
								borderRightWidth: 0,
								borderLeftWidth: 0,
								boxShadow: 'none',
							},
						},
						Header: {
							style: {
								backgroundColor: 'red',
								color: 'blue',
								padding: '0px',
							},
						},
						Content: {
							style: {
								backgroundColor: '#f2f2f2',
							},
						},
					}}
				>
					Praesent condimentum ante ac ipsum aliquam, acscelerisque velit sagittis. Ut sit amet libero
					scelerisque, accumsan ante vitae, hendrerit tellus. Nullam metus est, vehicula a aliquet id,
					lobortis in mauris.
				</_Panel>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
						console.log('myRef :: ', myRef);
					}}
				>
					Press to get the REF
				</Button>
				<h4>Ref result</h4>
				<Textarea readOnly value={value} className={`mb-l ${css({ minHeight: '20rem' })}`}></Textarea>
				<h4>Override</h4>
				<Textarea
					readOnly
					className={css({ minHeight: '30rem' })}
					value={JSON.stringify(
						{
							PanelContainer: {
								style: {
									borderTopWidth: 0,
									borderBottomWidth: 0,
									borderRightWidth: 0,
									borderLeftWidth: 0,
									boxShadow: 'none',
								},
							},
							Header: {
								style: {
									backgroundColor: 'red',
									color: 'blue',
									padding: '0px',
								},
							},
							Content: {
								style: {
									//TODO: use a color palette variable instead of hex colors
									backgroundColor: '#f2f2f2',
								},
							},
						},
						null,
						4,
					)}
				></Textarea>
			</div>
		</div>
	);
};
