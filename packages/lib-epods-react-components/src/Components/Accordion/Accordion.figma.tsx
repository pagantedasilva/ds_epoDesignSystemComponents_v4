/**
 * Figma Code Connect mapping for Panel component
 *
 * Connected to: UI-kit-v4 Panel component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=1173-32519&t=C26OyOVYCOBPPGHv-0
 *
 * Note: Panel is an expandable/collapsible accordion-style component.
 * Panel is a single accordion item. Multiple Panels should be wrapped in an Accordion container.
 * There is no separate Accordion component in Figma, but we can use Panel component to represent both Panel and Accordion in code.
 *
 * | prop            | comment                                                                                                                                                               |
 * |-----------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
 * | reverse         | Missing in Figma but is present in code.                                                                                                                              |
 * | headerEllipsis  | Missing in Figma but is present in code.                                                                                                                              |
 * | hideBorderTop   | Missing in Figma but is present in code.                                                                                                                              |
 * | hideBorderBottom| Missing in Figma but is present in code.                                                                                                                              |
 * | hideShadow      | Missing in Figma but is present in code.                                                                                                                              |
 * | rounded         | Missing in Figma but is present in code. However, in Figma corners are rounded by default.                                                                            |
 * | large (size)    | Missing in Figma but is present in code.                                                                                                                              |
 * | theme           | Missing in Figma but is present in code.                                                                                                                              |
 * | hasRightActions | Missing in code but is present in Figma. However, title prop is type of react.node, should those buttons be handled by this prop?                                    |
 * | hasLeftActions  | Missing in code but is present in Figma. However, title prop is type of react.node, should those buttons be handled by this prop?                                    |
 * | PanelFooter     | Panel has nested PanelFooter component available in code, however there is no way of distinguishing it from content in Figma since it is handled as part of content. |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Accordion } from './index';
import { Panel } from '../Panel/index';

figma.connect(
  Panel,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=1173-32519&t=C26OyOVYCOBPPGHv-0',
  {
    imports: [
      "import { Accordion } from '@epo/epods-react-components/lib/Components/Accordion'",
      "import { Panel } from '@epo/epods-react-components/lib/Components/Panel'",
    ],
    props: {
      hideSeparator: figma.boolean('hasSeparator'),
      expanded: figma.boolean('isOpen'),
      hideBorder: figma.boolean('isPhantom'),
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      hasTitle: figma.boolean('hasTitle'),
      title: figma.string('title'),
      children: figma.children('Content'),
    },
    example: ({ expanded, size, title, hideSeparator, hideBorder, hasTitle, children }) => {
      return (
        <Accordion>
          <Panel
            expanded={expanded}
            size={size}
            title={hasTitle && title}
            hideSeparator={hideSeparator}
            hideBorder={hideBorder}
          >
            {children}
          </Panel>
        </Accordion>
      );
    },
  }
);
