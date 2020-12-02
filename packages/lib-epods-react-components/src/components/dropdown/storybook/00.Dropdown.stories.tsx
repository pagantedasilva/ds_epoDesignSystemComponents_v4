import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, boolean, select, number, object, array } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown, DocDropdown } from '../../..';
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
					<EpoDropdown
						preset={'select'}
						options={[
							{ label: 'AntiqueWhite', id: '#FAEBD7' },
							{ label: 'Aqua', id: '#00FFFF' },
							{ label: 'Aquamarine', id: '#7FFFD4' },
							{ label: 'Azure', id: '#F0FFFF' },
							{ label: 'Beige', id: '#F5F5DC' },
						]}
					/>
					<EpoDropdown
						preset={'combo'}
						options={[
							{ label: 'AntiqueWhite', id: '#FAEBD7' },
							{ label: 'Aqua', id: '#00FFFF' },
							{ label: 'Aquamarine', id: '#7FFFD4' },
							{ label: 'Azure', id: '#F0FFFF' },
							{ label: 'Beige', id: '#F5F5DC' },
						]}
					/>
					<EpoDropdown
						preset={'multi'}
						options={[
							{ label: 'AntiqueWhite', id: '#FAEBD7' },
							{ label: 'Aqua', id: '#00FFFF' },
							{ label: 'Aquamarine', id: '#7FFFD4' },
							{ label: 'Azure', id: '#F0FFFF' },
							{ label: 'Beige', id: '#F5F5DC' },
						]}
					/>
					<EpoDropdown
						preset={'multi-tags'}
						options={[
							{ label: 'AntiqueWhite', id: '#FAEBD7' },
							{ label: 'Aqua', id: '#00FFFF' },
							{ label: 'Aquamarine', id: '#7FFFD4' },
							{ label: 'Azure', id: '#F0FFFF' },
							{ label: 'Beige', id: '#F5F5DC' },
						]}
					/>
					<EpoDropdown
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
			<EpoDropdown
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
			<EpoDropdown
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
			<EpoDropdown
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
			<EpoDropdown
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
			<EpoDropdown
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
