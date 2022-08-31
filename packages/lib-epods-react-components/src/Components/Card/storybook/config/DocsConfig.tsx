
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import { ButtonOverrides } from './DocsOverrides'
import React from 'react';

export const infoDescription = {
    name: "Card",
    version: "v3.0.25",
    category: "Basics",
    type: "Atomic component",
    based: "BaseWeb",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/information/card",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Card",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/card--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "https://v9.baseweb.design/components/card/",
    usedby: [],
    uses: ["CardFooter", "Button", "Link"],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
        { type: "Feature", version: "3.0.2", description: "New 'large' size available." },
    ],
    overridesID: <ButtonOverrides />
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Theme and layout",
        icon: ({ size, color }: any) => <Style size={size} color={color} />,
        examples: [
            {
                title: "Icon",
                storyId: "information-card-themeandlayout-icon--icon",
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
        group: "Behaviours",
        icon: ({ size, color }: any) => <Sitemap size={size} color={color} />,
        examples: [
            {
                title: "Expanded 01",
                storyId: "information-card-behaviours-expanded--expanded",
                cols: "col-md-12",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Expanded 02",
                storyId: "information-card-behaviours-expanded-2--expanded-2",
                cols: "col-md-12",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    },
    {
        group: "Variants",
        icon: ({ size, color }: any) => <Transform size={size} color={color} />,
        examples: [
            {
                title: "No header",
                storyId: "information-card-variants-no-header--no-header",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "No separator",
                storyId: "information-card-variants-no-separator--no-separator",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    },
    {
        group: "Patterns",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Footer",
                storyId: "information-card-patterns-footer--footer",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Header",
                storyId: "information-card-patterns-header--header",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    }
]