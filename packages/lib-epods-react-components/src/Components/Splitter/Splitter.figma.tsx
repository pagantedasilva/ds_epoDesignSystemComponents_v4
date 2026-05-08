/**
 * Figma Code Connect mapping for Splitter component
 *
 * Connected to: UI-kit-v4 Splitter component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=19125-11341&t=C26OyOVYCOBPPGHv-0
 *
 * Note: Splitter is the main wrapper around SplitterPanel components, but Figma doesn't offer prop to set those panels.
 * In the example, we render 2 panels with placeholder content.
 *
 * | prop           | comment                                                                                                                                                                  |
 * |----------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
 * | layout         | Missing completely in Figma and there is only vertical layout available.                                                                                                 |
 * | children       | In case that we are able to set panels in Figma, we could use figma.children('*') prop to render them dynamically instead of hardcoding them in the example.            |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Splitter, SplitterPanel } from './index';

figma.connect(
  Splitter,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=19125-11341&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Splitter, SplitterPanel } from '@epo/epods-react-components/lib/Components/Splitter'"],
    props: {},
    example: ({}) => {
      return (
        <Splitter>
          <SplitterPanel>
            <div>Panel 1</div>
          </SplitterPanel>
          <SplitterPanel>
            <div>Panel 2</div>
          </SplitterPanel>
        </Splitter>
      );
    },
  }
);
