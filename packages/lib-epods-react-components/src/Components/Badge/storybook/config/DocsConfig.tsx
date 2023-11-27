
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import React from 'react';
import { ButtonGroupOverrides } from './DocsOverrides';

// GROUPS: responsive (DevicesOther)


export const infoDescription = {
    name: "Badge",
    version: "v3.0.25",
    category: "Basics",
    type: "Molecule component",
    based: "Custom",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/information/badge",
    figma: "",
    storybook: "",
    repository: "",
    original: "",
    usedby: ["Input", "Dropdown"],
    uses: [],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
        { type: "Feature", version: "3.0.2", description: "New 'large' size available." },
        { type: "Feature", version: "3.0.50", description: "More customizable properties" },
    ],
    overridesID: <ButtonGroupOverrides />
}

export const examplesJson = [
    {
        group: "Theme and layout",
        icon: ({ size, color }: any) => <Style size={size} color={color} />,
        examples: [
            {
                title: "Themes",
                storyId: "information-badge-themeandlayout-themes--themes",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
    {
        group: "Patterns",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Indicator",
                storyId: "information-badge-patterns-indicator--indicator",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
]