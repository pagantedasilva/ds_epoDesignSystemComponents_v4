import { Sitemap } from '../../../../Icons/Sitemap';
import React from 'react';

export const infoDescription = {
	name: 'History',
	version: 'v4.0.0',
	category: 'EPO',
	type: 'Custom component',
	based: '',
	drupal: 'https://batavia.internal.epo.org/designsystemmaster/assets/epo/history-v3',
	figma: '',
	storybook:
		'https://pages.git.epo.org/web/ds_epoDesignSystemComponents/?path=/story/epo-history-v3--playground-lite',
	repository: 'ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git',
	original: '',
	usedby: [''],
	uses: [''],
	changelog: [
		{ type: 'RELEASE', version: '4.0.0', description: 'New major version released.' }
	],
	overridesID: <></>,
};

export const examplesJson = [
    {
        group: "Variants",
        icon: ({ size, color }: any) => <Sitemap size={size} color={color} />,
        examples: [
            {
                title: "History component with enhanced body",
                storyId: "epo-history-v3-variants--enhanced-body-history",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v4.0", theme: "positive" }
                ]
            }
        ]
    },
]
