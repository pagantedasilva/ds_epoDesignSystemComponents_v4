import React from 'react';
import { Tooltip } from '..';
import { Button } from '../../Button';
import { TooltipProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { argTypes } from './config/argTypes'
import { Link } from '../../Link';
import { Paragraph } from '../../Typography';
export default {
	title: 'Overlays/Tooltip',
	component: Tooltip,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = ({ ...args }: TooltipProps) => {
	return (
		<div className="py-m my-0 pl-l d-flex" style={{ width: 'fit-content', height: '130px', alignItems: 'center', marginLeft: '200px' }}>
			<Tooltip
				{...args}
				content={<Paragraph size={args.size as any} className="m-0 text-inverted">Download invoice</Paragraph>}
			>
				<span>
					<Button theme="primary">Hover here</Button>
				</span>
			</Tooltip>
		</div>
	);
};
