import React, { useState } from 'react';
import { PanelFooter } from '..';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { Checkbox } from '../../Checkbox';
import { FormControl } from '../../Form-control';
import { Link } from '../../Link';
import MemoPanel, { DocPanel as Panel, IPropTypes } from './PanelDoc';

export default {
	title: 'Information/Panel',
	component: Panel,
	argTypes: {
		title: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		//action: { table: { category: 'Content' } },
		//onAction: { table: { category: 'Content' } },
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
		//...getStorybookFormTableConfig,
		tabIndex: { table: { category: 'Header item properties' } },
		'header-props': { table: { category: 'Header item properties' } },
	},
	decorators: [
		Story => (
			<div style={{ width: '50rem' }}>
				<Story />
			</div>
		),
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

export const Info = ({ title = 'Panel header', ...args }: IPropTypes) => (
	<Panel title={'Panel header '}>
		Praesent condimentum ante ac ipsum aliquam, acscelerisque velit sagittis. Ut sit amet libero scelerisque,
		accumsan ante vitae, hendrerit tellus. Nullam metus est, vehicula a aliquet id, lobortis in mauris.
	</Panel>
);

export const ActionButton = ({ ...args }: IPropTypes) => (
	<Panel title={'Panel header '}>
		Praesent condimentum ante ac ipsum aliquam, acscelerisque velit sagittis. Ut sit amet libero scelerisque,
		accumsan ante vitae, hendrerit tellus. Nullam metus est, vehicula a aliquet id, lobortis in mauris.
		<PanelFooter>
			<div>
				<Link href="#">More info</Link>
			</div>
			<div className="d-flex align-items-center">
				<Button>Action</Button>
			</div>
		</PanelFooter>
	</Panel>
);

export const Variants = (args: IPropTypes) => {
	const [value, setValue] = useState(false);
	const [css, theme] = useStyletron();

	return (
		<Panel
			onChange={(e: any) => setValue(e.expanded)}
			title={
				<div className={'d-flex justify-content-between align-items-center w-100 ' + css({ height: '1.8rem' })}>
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
			Praesent condimentum ante ac ipsum aliquam, acscelerisque velit sagittis. Ut sit amet libero scelerisque,
			accumsan ante vitae, hendrerit tellus. Nullam metus est, vehicula a aliquet id, lobortis in mauris.
		</Panel>
	);
};

const WithDSComponent = ({ ...args }: IPropTypes) => {
	const [checkA, setCheckA] = useState(false);
	const [checkB, setCheckB] = useState(true);
	return (
		<Panel title={'Panel header'}>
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
	);
};
