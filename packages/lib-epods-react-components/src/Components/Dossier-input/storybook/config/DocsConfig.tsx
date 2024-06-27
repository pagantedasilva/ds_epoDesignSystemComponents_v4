
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { Transform } from '@epo/epods-svg-icons/lib/Icons/Transform'; // Variants
import { Sitemap } from '@epo/epods-svg-icons/lib/Icons/Sitemap'; // STATUS
import { ButtonOverrides } from './DocsOverrides'
import React from 'react';

export const infoDescription = {
    name: "Dossier input",
    version: "v4.0.0",
    category: "Basics",
    type: "Molecule component",
    based: "BaseWeb",
    drupal: "https://designsystem.internal.epo.org/neutral-components/dossier-input",
    figma: "", // No figma file
    storybook: "https://pages.git.epo.org/web/ds_epoDesignSystemComponents/?path=/story/epo-dossierinput--playground-lite",
    repository: "https://git.epo.org/web/ds_epoDesignSystemComponents.git",
    usedby: [],
    uses: ["Dropdown"],
    changelog: [
        { type: "RELEASE", version: "4.0.0", description: "New major version released." },
    ],
    overridesID: <ButtonOverrides />
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = []