
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import React from 'react';

export const infoDescription = {
    name: "SideCanvas",
    version: "v3.x.x",
    category: "Overlays",
    type: "Atomic component",
    based: "Custom",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/overlays/sideCanvas",
    figma: "",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/drawer--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "",
    usedby: [],
    uses: [],
    changelog: [
        { type: "RELEASE", version: "3.x.x", description: "Released initial version of the SideCanvas." }
    ],
    overridesID: <></>
}

export const examplesJson = [
    {
        group: "Theme and layout",
        icon: ({ size, color }: any) => <Style size={size} color={color} />,
        examples: []
    },
    {
        group: "Patterns",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: []
    },
]