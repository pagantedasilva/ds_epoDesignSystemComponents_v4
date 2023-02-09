
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import { ButtonOverrides } from './DocsOverrides'
import React from 'react';

export const infoDescription = {
    name: "Dossier input",
    version: "v3.0.25",
    category: "Basics",
    type: "Molecule component",
    based: "BaseWeb",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/form/dropdown",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Dropdown",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/dropdown--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "https://v9.baseweb.design/components/dropdown/",
    usedby: [],
    uses: ["Dropdown"],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
        { type: "Feature", version: "3.0.2", description: "New sizes available." },
    ],
    overridesID: <ButtonOverrides />
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = []