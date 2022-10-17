
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { DevicesOther } from '../../../../Icons/DevicesOther'; // STATUS
import { ExaminerOverrides } from './DocsOverrides'
import React from 'react';

export const infoDescription = {
    name: "RoleIndicator",
    version: "v3.0.25",
    category: "Basics",
    type: "Atomic component",
    based: "BaseWeb",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/information/avatar",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Button",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/button--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "https://v9.baseweb.design/components/avatar/",
    usedby: ["Header"],
    uses: ["Paragraph"],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
    ],
    overridesID: <ExaminerOverrides />
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = []