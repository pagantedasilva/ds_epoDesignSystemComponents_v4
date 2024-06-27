
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { Transform } from '@epo/epods-svg-icons/lib/Icons/Transform'; // Variants
import { DevicesOther } from '@epo/epods-svg-icons/lib/Icons/DevicesOther'; // STATUS
import { ExaminerOverrides } from './DocsOverrides'
import React from 'react';

export const infoDescription = {
    name: "Header next",
    version: "v3.0.25",
    category: "Basics",
    type: "Atomic component",
    based: "Custom",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/information/avatar",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Button",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/button--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "",
    usedby: [],
    uses: ["Button", "Tooltip"],
    changelog: [
        { type: "RELEASE", version: "3.0.20", description: "New major version released." },
    ],
    overridesID: <ExaminerOverrides />
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = []