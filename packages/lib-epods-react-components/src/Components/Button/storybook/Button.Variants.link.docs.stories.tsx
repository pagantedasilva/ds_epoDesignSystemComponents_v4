import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { OpenInNew } from '../../../Icons/OpenInNew';

export default {
	title: 'Button/Variants/AsALink',
	component: Button,
	args: {
		story: "dev" // STORYBOOK :: SEARCH AND REPLACE
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
			source: {
				type: 'code',
				code: `export const Example = () => {
	return (
		<>
			<div className="mb-m">
				<Button $as="a" href={'javascript:void(0)'}
					endEnhancer={<OpenInNew />}
					className="mr-s">
					Primary Anchor
				</Button>
				<Button $as="a" href={'javascript:void(0)'}
					theme="secondary" endEnhancer={<OpenInNew />}
					className="mr-s">
					Secondary Anchor
				</Button>
				<Button $as="a" href={'javascript:void(0)'}
					theme="tertiary" endEnhancer={<OpenInNew />}
					className="mr-s">
					Tertiary Anchor
				</Button>
			</div>
		</>
	);
};`
			},
		},
	},
};

export const Example = () => {
	return (
		<>
			<div className="mb-m">
				<Button $as="a"
					target="_blank"
					href={'javascript:void(0)'}
					endEnhancer={<OpenInNew />}
					className="mr-s">
					Primary link
				</Button>
				<Button $as="a"
					target="_blank"
					href={'javascript:void(0)'}
					theme="secondary" endEnhancer={<OpenInNew />}
					className="mr-s">
					Secondary link
				</Button>
				<Button $as="a"
					target="_blank"
					href={'javascript:void(0)'}
					theme="tertiary" endEnhancer={<OpenInNew />}
					className="mr-s">
					Tertiary link
				</Button>
			</div>
		</>
	);
};
