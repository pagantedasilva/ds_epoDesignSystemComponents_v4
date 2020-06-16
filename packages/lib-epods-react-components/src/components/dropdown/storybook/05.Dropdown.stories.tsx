import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { boolean } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown } from '../index';
import { DocDropdown } from '../doc';
import { engine } from '../../../../.storybook/stories/0-Welcome.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';

export default {
	title: 'Playground/Form/Dropdown',
	component: DocDropdown,
};

const value: any[] = [];

const beforeOptions = (color: string) => {
	return {
		marginRight: '8px',
		height: '16px',
		width: '16px',
		borderRadius: '4px',
		display: 'inline-block',
		backgroundColor: color,
		border: '1px solid #999',
	};
};

// const customValueLabel = ({ option }: any) => {
// 	return (
// 		<React.Fragment>
// 			<div style={{ display: 'flex', alignItems: 'center' }}>
// 				<span style={beforeOptions(option.id)}></span> <span style={{ flex: '1 1 auto' }}>{option.label}</span>
// 			</div>
// 		</React.Fragment>
// 	);
// };

storiesOf('Dropdown', module)
	.addParameters({
		info: { disable: false, propTables: [DocDropdown], inline: false },
	})
	.add('Custom options II', () => (
		<StyletronProvider value={engine}>
			<FormControl
				label={() => 'label'}
				caption={() => 'caption'}
				positive={boolean('positive', false, 'FormControl')}
				error={boolean('error', false, 'FormControl')}
				disabled={boolean('disabled', false, 'FormControl')}
			>
				<EpoDropdown
					options={[
						{
							label: 'BAliceBlue',
							id: '#F0F8FF',
							before: <span style={beforeOptions('#F0F8FF')}></span>,
						},
						{
							label: 'AntiqueWhite',
							id: '#FAEBD7',
							before: <span style={beforeOptions('#FAEBD7')}></span>,
						},
						{ label: 'Aqua', id: '#00FFFF', before: <span style={beforeOptions('#00FFFF')}></span> },
						{ label: 'Aquamarine', id: '#7FFFD4', before: <span style={beforeOptions('#7FFFD4')}></span> },
						{ label: 'Azure', id: '#F0FFFF', before: <span style={beforeOptions('#F0FFFF')}></span> },
						{ label: 'Beige', id: '#F5F5DC', before: <span style={beforeOptions('#F5F5DC')}></span> },
					]}
					value={value}
					onChange={action('dropdown-onChange')}
					onInputChange={action('dropdown-onInputChange')}
					onOpen={action('dropdown-onOpen')}
					onClose={action('dropdown-onClose')}
					labelKey="label"
					valueKey="id"
					searchable={false}
					clearable={false}
					itemBefore={true}
					//getValueLabel={customValueLabel}
				/>
			</FormControl>
		</StyletronProvider>
	));
