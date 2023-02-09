
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import { ButtonGroupOverrides } from './DocsOverrides'
import React from 'react';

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
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
    ],
    overridesID: <ButtonGroupOverrides />
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Patterns",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Custom icons (css)",
                storyId: "navigation-stepper-patterns-custom-icons--custom-icons",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    }
]