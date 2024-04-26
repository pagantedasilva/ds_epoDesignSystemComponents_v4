import React, { useState } from 'react';
import { Checkbox } from '..';
import { FormControlFieldset } from '../../../../../lib-epods-react-components/src/Components/Form-control';

export default {
	title: 'Forms/Checkbox/Patterns/Vertical Layout',
	component: Checkbox,
};

export const VerticalLayout = (args: any) => {
	const [valueFirst, setValueFirst] = useState(false);
	const [valueSecond, setValueSecond] = useState(true);
	const [valueThird, setValueThird] = useState(false);
	return (
		<div className="d-flex flex-wrap w-100">
			<div style={{ minWidth: '200px', maxWidth: '300px' }} className="pb-m w-8-24">
				<FormControlFieldset label="Default:" caption="Caption group" className="h-100 ml-xs">
					<>
						<div className="w-100">
							<Checkbox
								aria-label="Checkbox label"
								checked={valueFirst}
								onChange={(e: any) => setValueFirst(e.target.checked)}
							>
								{args.children || 'Long checkbox item label'}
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
				<FormControlFieldset label="Error:" error caption="Caption group" className="h-100 ml-xs">
					<>
						<div className="w-100">
							<Checkbox
								error
								aria-label="Checkbox label"
								checked={valueFirst}
								onChange={(e: any) => setValueFirst(e.target.checked)}
								description={args.description || 'Optional text'}
							>
								{args.children || 'Long checkbox item label'}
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
				<FormControlFieldset label="Disabled:" disabled caption="Caption group" className="h-100 ml-xs">
					<>
						<div className="w-100">
							<Checkbox
								disabled
								aria-label="Checkbox label"
								description={args.description || 'Long checkbox item label'}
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
};