import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { object } from '@storybook/addon-knobs';
import { Dropdown } from '../';
import { DocDropdown } from '../doc';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-dropdown-' });

export default {
	title: 'Dropdown',
	component: DocDropdown,
};

const value: any[] = [];

storiesOf('Doc|Form', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocDropdown],
			inline: true,
			source: false,
			text: `
			export const Demo = () => {
				return (
					<Dropdown
						preset={'select'}
						options={[
							{ label: 'AntiqueWhite', id: '#FAEBD7' },
							{ label: 'Aqua', id: '#00FFFF' },
							{ label: 'Aquamarine', id: '#7FFFD4' },
							{ label: 'Azure', id: '#F0FFFF' },
							{ label: 'Beige', id: '#F5F5DC' },
						]}
					/>
					<Dropdown
						preset={'combo'}
						options={[
							{ label: 'AntiqueWhite', id: '#FAEBD7' },
							{ label: 'Aqua', id: '#00FFFF' },
							{ label: 'Aquamarine', id: '#7FFFD4' },
							{ label: 'Azure', id: '#F0FFFF' },
							{ label: 'Beige', id: '#F5F5DC' },
						]}
					/>
					<Dropdown
						preset={'multi'}
						options={[
							{ label: 'AntiqueWhite', id: '#FAEBD7' },
							{ label: 'Aqua', id: '#00FFFF' },
							{ label: 'Aquamarine', id: '#7FFFD4' },
							{ label: 'Azure', id: '#F0FFFF' },
							{ label: 'Beige', id: '#F5F5DC' },
						]}
					/>
					<Dropdown
						preset={'multi-tags'}
						options={[
							{ label: 'AntiqueWhite', id: '#FAEBD7' },
							{ label: 'Aqua', id: '#00FFFF' },
							{ label: 'Aquamarine', id: '#7FFFD4' },
							{ label: 'Azure', id: '#F0FFFF' },
							{ label: 'Beige', id: '#F5F5DC' },
						]}
					/>
					<Dropdown
						preset={'creatable'}
						options={[
							{ label: 'AntiqueWhite', id: '#FAEBD7' },
							{ label: 'Aqua', id: '#00FFFF' },
							{ label: 'Aquamarine', id: '#7FFFD4' },
							{ label: 'Azure', id: '#F0FFFF' },
							{ label: 'Beige', id: '#F5F5DC' },
						]}
					/>
				);
			};`,
		},
	})
	.add('Dropdown', () => (
		<StyletronProvider value={engine}>
			<h2>Dropdown presets:</h2>
			<h3>select</h3>
			<Dropdown
				data-attr="asdf"
				name="name"
				id="id"
				preset={'select'}
				clearable
				value={object('Value', [
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Aqua', id: '#00FFFF' },
				])}
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
			/>
			<br />
			<h3>combo</h3>
			<Dropdown
				data-attr="asdf"
				name="name"
				id="id"
				preset={'combo'}
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
			/>
			<br />
			<h3>multi</h3>
			<Dropdown
				preset={'multi'}
				clearable
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
				badge={true}
			/>
			<br />
			<h3>multi-tags</h3>
			<Dropdown
				preset={'multi-tags'}
				clearable
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
			/>
			<br />
			<h3>creatable</h3>
			<Dropdown
				preset={'creatable'}
				clearable
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
			/>
			<br />
		</StyletronProvider>
	));
