import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { boolean } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown } from '../index';
import { DocDropdown } from '../doc';
import { engine } from '../../../../.storybook/stories/0-Welcome.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';
import { Icon } from 'components/icon';

export default {
	title: 'Playground/Form/Dropdown',
	component: DocDropdown,
};

const value: any[] = [];

const afterOptions = (color: string) => {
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

const beforeOptions = {
	default: (
		<span style={{ paddingRight: '8px' }}>
			<Icon icon="check" color="transparent" />
		</span>
	),
	selected: (
		<span style={{ paddingRight: '8px' }}>
			<Icon icon="check" color="var(--epods--color-primary)" />
		</span>
	),
};

const customValueLabel = ({ option }: any) => {
	const styles = (color: string) => {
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
	return (
		<React.Fragment>
			<div style={{ display: 'flex', alignItems: 'center' }}>
				<span style={styles(option.id)}></span> <span style={{ flex: '1 1 auto' }}>{option.label}</span>
			</div>
		</React.Fragment>
	);
};

storiesOf('Dropdown', module)
	.addParameters({
		info: { disable: false, propTables: [DocDropdown], inline: false },
	})
	.add('Custom options III', () => (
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
							after: (
								<>
									<span style={afterOptions('#F0F8FF')}></span> #00FFFF
								</>
							),
						},
						{
							label: 'AntiqueWhite',
							id: '#FAEBD7',
							after: (
								<>
									<span style={afterOptions('#FAEBD7')}></span> #00FFFF
								</>
							),
						},
						{
							label: 'Aqua',
							id: '#00FFFF',
							after: (
								<>
									<span style={afterOptions('#00FFFF')}></span> #00FFFF
								</>
							),
						},
						{
							label: 'Aquamarine',
							id: '#7FFFD4',
							after: (
								<>
									<span style={afterOptions('#7FFFD4')}></span> #7FFFD4
								</>
							),
						},
						{
							label: 'Azure',
							id: '#F0FFFF',
							after: (
								<>
									<span style={afterOptions('#F0FFFF')}></span> #F0FFFF
								</>
							),
						},
						{
							label: 'Beige',
							id: '#F5F5DC',
							after: (
								<>
									<span style={afterOptions('#F5F5DC')}></span> #F5F5DC
								</>
							),
						},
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
					itemBefore={beforeOptions}
					getValueLabel={customValueLabel}
				/>
			</FormControl>
		</StyletronProvider>
	));
