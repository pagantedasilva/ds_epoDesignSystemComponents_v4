
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { Transform } from '@epo/epods-svg-icons/lib/Icons/Transform'; // Variants
import { Sitemap } from '@epo/epods-svg-icons/lib/Icons/Sitemap'; // STATUS
import React from 'react';
import { ButtonGroupOverrides } from './DocsOverrides';
import { dialogSignalsBase64 } from './img/signals';
import { ButtonOverrides } from '../../../Button/storybook/config/DocsOverrides';

// GROUPS: responsive (DevicesOther)


export const infoDescription = {
    name: "Paginator",
    version: "v3.0.25",
    category: "Navigation",
    type: "Molecule component",
    based: "PrimeReact",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/navigation/list",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-List",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/list--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "",
    usedby: ["DataTable", "DataTree"],
    uses: ["Button"],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
    ],
    overridesID: <ButtonOverrides />
}

export const examplesJson = []