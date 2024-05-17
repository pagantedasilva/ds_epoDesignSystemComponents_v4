import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';
import { LayerTooltip, layerTooltipProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { Paragraph } from '../../Typography';
import { argTypes } from './argTypes';

export default {
	title: 'Drupal/Overlays/LayerTooltip',
	component: LayerTooltip,
	argTypes: argTypes,
	parameters: {
		epo: 'drupal-playground',
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
				code: `<div style={{ margin: '125px auto 125px 500px' }}>
				<LayerTooltip {...args} content={
					<Paragraph size={args.size} className="m-0 text-inverted">
						Tether component provides a behavior where its content positioned relatively to a provided anchor element.
					</Paragraph>} >
					<Button ellipsis onClick={() => alert("Button event")}>
						Hover me
					</Button>
				</LayerTooltip>
			</div>`,
			},
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = (args: layerTooltipProps) => {
	return (
		<div style={{ margin: '125px auto 125px 500px' }}>
			<LayerTooltip {...args} content={
				<Paragraph size={args.size} className="m-0 text-inverted">
					Tether component provides a behavior where its content positioned relatively to a provided anchor element.
				</Paragraph>} >
				<Button ellipsis onClick={() => alert("Button event")}>
					Hover me
				</Button>
			</LayerTooltip>
		</div>
	)
};
