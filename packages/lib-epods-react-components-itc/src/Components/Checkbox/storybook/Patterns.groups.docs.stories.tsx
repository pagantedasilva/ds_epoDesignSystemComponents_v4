import React, { useState } from 'react';
import { Checkbox } from '..';
import { useStyletron } from '../../../Themes';
import { FormControlFieldset } from '../../../../../lib-epods-react-components/src/Components/Form-control';

export default {
	title: 'Forms/Checkbox/Patterns/Nested Groups',
	component: Checkbox,
};

export const NestedGroups = () => {
	const [checkA, setCheckA] = useState(false);
	const [checkB, setCheckB] = useState(true);

	const allChecked = () => checkA && checkB;
	const isIndeterminate = () => checkA || checkB;
	const [css, theme] = useStyletron();

	const placement = () => {
		return { paddingLeft: 'var(--epods--space-inset-l)' };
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
