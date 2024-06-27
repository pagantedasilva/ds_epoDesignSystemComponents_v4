
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { Transform } from '@epo/epods-svg-icons/lib/Icons/Transform'; // Variants
import { Sitemap } from '@epo/epods-svg-icons/lib/Icons/Sitemap'; // STATUS
import { ButtonOverrides } from './DocsOverrides'
import React from 'react';

export const infoDescription = {
    name: "Context menu",
    version: "v3.0.25",
    category: "Basics",
    type: "Atomic component",
    based: "custom",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/form/checkbox",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Checkbox",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/checkbox--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "",
    usedby: ["Paragraph"],
    uses: ["List", "Item", "Paragraph"],
    changelog: [
        { type: "RELEASE", version: "3.0.12", description: "New major version released." },
    ],
    overridesID: <ButtonOverrides />
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Patterns",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Close from inside",
                storyId: "overlays-contextmenu-patterns-context-footer-component--context-footer-component",
                cols: "col-md-12",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "List of options",
                storyId: "overlays-contextmenu-patterns-list-component--list-component",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Form within",
                storyId: "overlays-contextmenu-patterns-form-assets--form-assets",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Color selector",
                storyId: "overlays-contextmenu-patterns-colour-selector--colour-selector",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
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
                title: "Random position",
                storyId: "overlays-contextmenu-variants-random-position--random-position",
                cols: "col-md-12",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
    {
        group: "Experimental",
        icon: ({ size, color }: any) => <Transform size={size} color={color} />,
        examples: [
            {
                title: "Experimental custom items",
                storyId: "overlays-contextmenu-experimental-item-component--item-component",
                cols: "col-md-12",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
]