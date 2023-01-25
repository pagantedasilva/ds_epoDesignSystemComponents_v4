
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import { ButtonOverrides } from './DocsOverrides'
import React from 'react';

export const infoDescription = {
    name: "Datepicker",
    version: "v3.0.25",
    category: "Basics",
    type: "Molecule component",
    based: "BaseWeb",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/form/datepicker",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Datepicker",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/datepicker--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "https://v9.baseweb.design/components/datepicker/",
    usedby: [],
    uses: ["Input", "Popover", "Icon", "Calendar", "Dropdown"],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
        { type: "Feature", version: "3.0.2", description: "New sizes available." },
    ],
    overridesID: <ButtonOverrides />
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Behaviours",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Range",
                storyId: "forms-datepicker-behaviours-range--range",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Min and max dates",
                storyId: "forms-datepicker-behaviours-min-and-max-dates--min-and-max-dates",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Exclude dates",
                storyId: "forms-datepicker-behaviours-exclude-dates--exclude-dates",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    }
]