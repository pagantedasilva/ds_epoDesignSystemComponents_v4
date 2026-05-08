/**
 * Figma Code Connect mapping for Feedback component
 *
 * Connected to: UI-kit-v4 Feedback component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=2377-112387&t=C26OyOVYCOBPPGHv-0
 *
 * Note: Feedback component in Figma is done in different way than other components.
 * Note: There is no parent component grouping all of the variants together.
 *
 * | prop                         | comment                                                                                                                                           |
 * |------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------|
 * | theme                        | Missing in Figma but is present in code.                                                                                                          |
 * | title                        | Missing in Figma but is present in code.                                                                                                          |
 * | ActionLink icons             | hasIconLeft and hasIconRight in Figma are fully customizable but are not supported by link object in code (only text, url and action is).        |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Feedback } from './index';

figma.connect(Feedback, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=815-90369', {
  imports: ["import { Feedback } from '@epo/epods-react-components/lib/Components/Feedback'"],
  props: {
    closeable: figma.boolean('isCloseable'),
    truncated: figma.boolean('Description.isTruncated'),
    phantom: false,
    text: figma.string('Description.description'),
    hasActionLink: figma.boolean('Content.hasActionLink'),
    linkText: figma.string('Content.ActionLink.text'),
  },
  example: ({ text, closeable, phantom, truncated, hasActionLink, linkText }) => {
    return (
      <Feedback
        text={text}
        closeable={closeable}
        noEllipsis={truncated}
        link={hasActionLink ? { text: linkText } : undefined}
        phantom={phantom}
      />
    );
  },
});

figma.connect(
  Feedback,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=2377-112387&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Feedback } from '@epo/epods-react-components/lib/Components/Feedback'"],
    props: {
      closeable: figma.boolean('isCloseable'),
      truncated: figma.boolean('Description.isTruncated'),
      phantom: true,
      text: figma.string('Description.description'),
      hasActionLink: figma.boolean('Content.hasActionLink'),
      linkText: figma.string('Content.ActionLink.text'),
    },
    example: ({ text, closeable, phantom, truncated, hasActionLink, linkText }) => {
      return (
        <Feedback
          text={text}
          closeable={closeable}
          noEllipsis={truncated}
          link={hasActionLink ? { text: linkText } : undefined}
          phantom={phantom}
        />
      );
    },
  }
);
