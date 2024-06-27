
import { Sitemap } from '@epo/epods-svg-icons/lib/Icons/Sitemap'; // STATUS
import React from 'react';

// TODO: to have one only place for all assets

export const infoDescription = {
    name: "Aside",
    description: "Aside",
    version: "v4.0.0",
    category: "Basics",
    type: "Internal component",
    based: "Baseweb",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/epo/fileinput/",
    figma: "", // There is no figma UI
    storybook: "https://pages.git.epo.org/web/ds_epoDesignSystemComponents/?path=/story/drupal-navigation-aside--playground-lite",
    repository: "https://git.epo.org/web/ds_epoDesignSystemComponents.git",
    original: "/",
    usedby: [],
    uses: ["Tooltip", "Button"],
    changelog: [
        { type: "RELEASE", version: "4.0.0", description: "New major version released." },
    ],
    overridesID: ""
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Variants",
        icon: ({ size, color }: any) => <Sitemap size={size} color={color} />,
        examples: [
            {
                title: "Aside in DFR application",
                storyId: "drupal-navigation-aside-dfr--aside-version",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v4.0", theme: "positive" }
                ]
            },
        ]
    },
]