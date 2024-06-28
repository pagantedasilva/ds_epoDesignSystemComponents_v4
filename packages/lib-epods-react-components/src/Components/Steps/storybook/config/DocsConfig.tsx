
import React from 'react';
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns

export const infoDescription = {
    name: "Stepper",
    version: "v3.0.25",
    category: "Form",
    type: "Atomic component",
    based: "PrimeReact",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/form/checkbox",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Checkbox",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/checkbox--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "https://v9.baseweb.design/components/checkbox/",
    usedby: [],
    uses: [],
    changelog: [],
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Patterns",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Theme",
                storyId: "navigation-steps--icons",
                cols: "col-md-12",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v3.0", theme: "warning" },
                    { label: "v4.0", theme: "positive" },
                ]
            },
        ]
    }
]