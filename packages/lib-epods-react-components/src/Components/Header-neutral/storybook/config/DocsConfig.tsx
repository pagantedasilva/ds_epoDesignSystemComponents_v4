
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import React from 'react';

// TODO: to have one only place for all assets

export const infoDescription = {
    name: "Header-neutral",
    version: "v3.1.75",
    category: "Basics",
    type: "Internal component",
    based: "BaseWeb",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/epo/header-neutral/",
    figma: "https://www.figma.com/file/y4uuRPB9gh8v8qxIVKr8Mt/branch/iGKUJw3rkXw5XuybIe6Kdi/UI-kit-3.1---Next-(BETA)?type=design&node-id=2377-112980&mode=design&t=o8waEv3QQs104xzj-0",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/story/epo-headerneutral--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "/",
    usedby: [],
    uses: ["MIcon", "Button", "DropdownButton", "SideCanvas" ],
    changelog: [
        { type: "RELEASE", version: "3.1.75", description: "New major version released." },
    ],
    overridesID: ""
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Theme and layout",
        icon: ({ size, color }: any) => <Style size={size} color={color} />,
        examples: [
            {
                title: "Theme",
                storyId: "basics-button-themeandlayout-themes--themes",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v2.1", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Sizes",
                storyId: "basics-button-themeandlayout-sizes--sizes",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v2.1", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Shapes",
                storyId: "basics-button-themeandlayout-shapes--shapes",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Icons",
                storyId: "basics-button-themeandlayout-icons--icons",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Phantom Button",
                storyId: "basics-button-themeandlayout-phantom--phantom",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v2.1", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
    {
        group: "States",
        icon: ({ size, color }: any) => <Sitemap size={size} color={color} />,
        examples: [
            {
                title: "Loading options",
                storyId: "basics-button-states-loading--loading",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Toggle Button",
                storyId: "basics-button-states-toggle--toggle",
                cols: "col-md-12 col-lg-6",
                description: <p>The <code>isSelected</code> property defines the toggle status.</p>,
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "warning" },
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
                title: "Button as a link",
                storyId: "basics-button-variants-link--link",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "TButton: Button with Tooltip",
                storyId: "basics-button-variants-tooltip--tooltip",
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
                title: "Hierarchy",
                storyId: "basics-button-patterns-hierarchy--hierarchy",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    }
]