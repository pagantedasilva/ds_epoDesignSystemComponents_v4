
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import React from 'react';
import { AsLink, Hierarchy, Icons, Loading, Phantom, Shapes, Sizes, Themes, Toggle, TooltipButton } from './basics.stories';

export const infoDescription = {
    name: "Button",
    version: "v3.0.25",
    category: "Basics",
    type: "Atomic component",
    based: "BaseWeb",
    drupal: "",
    figma: "",
    storybook: "",
    repository: "",
    original: "",
    usedby: ["ButtonGroup", "DropdownButton", "SplitButton"],
    uses: ["Icon", "Spinner", "Tooltip"]
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Theme and layout",
        icon: ({ size, color }: any) => <Style size={size} color={color} />,
        examples: [
            {
                title: "Theme",
                storyId: "button--themes",
                cols: "col-md-12 col-lg-6",
                url: '/?path: /story/button--themes',
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v2.1", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Sizes",
                storyId: "button--sizes",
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
                storyId: "button--shapes",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Icons",
                storyId: "button--icons",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Phantom Button",
                storyId: "button--phantom",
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
                storyId: "button--loading",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Toggle Button",
                storyId: "button--toggle",
                cols: "col-md-12 col-lg-6",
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
                storyId: "button--as-link",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "TButton: Button with Tooltip",
                storyId: "button--tooltip-button",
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
                storyId: "button--hierarchy",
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