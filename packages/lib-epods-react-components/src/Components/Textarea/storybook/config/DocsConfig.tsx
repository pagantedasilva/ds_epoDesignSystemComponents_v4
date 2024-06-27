import React from 'react';
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { ButtonGroupOverrides } from './DocsOverrides';

export const infoDescription = {
	name: 'Textarea',
	version: 'v4.0.0',
	category: 'Form',
	type: 'Atomic component',
	based: 'PrimeReact',
	drupal: 'https://designsystem.internal.epo.org/neutral-components/text-area',
	figma: 'https://www.figma.com/design/y4uuRPB9gh8v8qxIVKr8Mt/UI-kit-3.1---Next-(BETA)?node-id=2579-278689&t=bm2hDPHNXQPiXheD-0',
	storybook:
		'https://pages.git.epo.org/web/ds_epoDesignSystemComponents/?path=/story/drupal-forms-textarea--playground-lite',
	repository: 'ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git',
	original: 'https://baseweb.design/components/textarea/#textarea',
	usedby: [],
	uses: ['Tab'],
	changelog: [
		{ type: 'RELEASE', version: '3.0.0', description: 'New major version released.' },
		{ type: 'RELEASE', version: '4.0.0', description: 'New major version released.' }
	],
	overridesID: <ButtonGroupOverrides />,
};

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
	{
        group: "Theme and layout",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Themes",
                storyId: "forms-textarea-theme-and-layout-themes--themes",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" },
                    { label: "v4.0", theme: "positive" }
                ]
            },
            {
                title: "Captions",
                storyId: "forms-textarea-theme-and-layout-captions--captions",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" },
                    { label: "v4.0", theme: "positive" }
                ]
            },
        ]
    },
	{
		group: 'Behaviours',
		icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
		examples: [
			{
				title: 'Resizable',
				storyId: 'forms-textarea-behaviours-resizable--resizable',
				cols: 'col-12 col-md-6',
				tags: [
					{ label: 'Basic', theme: 'info' },
					{ label: 'v2.0', theme: 'warning' },
					{ label: 'v3.0', theme: 'positive' },
					{ label: 'v4.0', theme: 'positive' },
				],
			},
		],
	},
];
