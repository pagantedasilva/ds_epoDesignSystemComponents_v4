import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from '../../Examples/ToggleExample';
import { useStyletron } from 'baseui';
import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Toggle',
};

function GroupList() {
	const [css, theme] = useStyletron();
	const [checkboxes, setCheckboxes] = React.useState([true, false]);
	const allChecked = checkboxes.every(Boolean);
	const isIndeterminate = checkboxes.some(Boolean) && !allChecked;
	return (
		<div>
			<ToggleExample
				checkmarkType="checkbox"
				onChange={(e: any) => {
					setCheckboxes([e.target.checked, e.target.checked]);
				}}
				isIndeterminate={isIndeterminate}
				checked={allChecked}
				text="Indeterminate checkbox if not all subcheckboxes are checked"
			/>
			<div className={css({ padding: theme.sizing.scale400 })}>
				<ToggleExample
					checkmarkType="checkbox"
					checked={checkboxes[0]}
					onChange={(e: any) => {
						setCheckboxes([e.target.checked, checkboxes[1]]);
					}}
					text="First subcheckbox"
				/>
				<ToggleExample
					checkmarkType="checkbox"
					checked={checkboxes[1]}
					onChange={(e: any) => {
						setCheckboxes([checkboxes[0], e.target.checked]);
					}}
					text="Second subcheckbox"
				/>
			</div>
		</div>
	);
}

//let expanded = false;
storiesOf('Toggle', module).add('Checkbox Group', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '40%' }}>{GroupList()}</div>
	</StyletronProvider>
));
