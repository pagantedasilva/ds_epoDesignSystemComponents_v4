
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { DevicesOther } from '../../../../Icons/DevicesOther'; // Variants
import { FilterFunnel } from '../../../../Icons/FilterFunnel'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import React from 'react';

// GROUPS: responsive (DevicesOther)


export const infoDescription = {
    name: "DataTable",
    version: "v3.0.25",
    category: "Basics",
    type: "Molecule component",
    based: "BaseWeb",
    drupal: "",
    figma: "",
    storybook: "",
    repository: "",
    original: "",
    usedby: ["Header", "Toolbar"],
    uses: ["Button", "DropdownButton", "Tooltip", "Popover", "FocusManager"]
}

export const examplesJson = [
    {
        group: "Variants",
        icon: ({ size, color }: any) => <Transform size={size} color={color} />,
        examples: [
            {
                title: "Basic table",
                storyId: "information-datatable--info",
                cols: "col-md-12 col-xxl-12",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Scroll",
                storyId: "information-datatable--scroll",
                cols: "col-md-12 col-xxl-12",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    },
    {
        group: "Responsive",
        icon: ({ size, color }: any) => <DevicesOther size={size} color={color} />,
        examples: [
            {
                title: "Reponsive columns",
                storyId: "information-datatable--responsive-columns-width-with-boundaries",
                cols: "col-md-12 col-xxl-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    },
    {
        group: "Filters",
        icon: ({ size, color }: any) => <FilterFunnel size={size} color={color} />,
        examples: [
            {
                title: "Filters",
                storyId: "information-datatable--filter",
                cols: "col-md-12 col-xxl-12",
                tags: [
                    { label: "Pattern", theme: "info" },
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
                title: "Tooltips",
                storyId: "button-group-tooltips--tooltips",
                cols: "col-md-12 col-xxl-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    }
]