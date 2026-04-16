import React from 'react';
import { Link } from '..';
import { StyleObject } from 'styletron-standard';

export default {
  title: 'Navigation/Link/Variants/Underlined Link',
  component: Link,
};

const containerStyles: StyleObject = { display: 'flex', flexDirection: 'column' };

export const DefaultBehavior = {
  render: () => (
    <div style={containerStyles}>
      <div>
        <Link href="#">Link (not underlined by default)</Link>
      </div>
      <div>
        <a href="#">Anchor tag (not underlined by default)</a>
      </div>
    </div>
  ),
};

export const LinkAs = () => (
  <div style={containerStyles}>
    <h3>Inside div</h3>
    <div>
      <Link as="button" href="#">
        Link as button component inside div
      </Link>
    </div>
    <div>
      <Link as="anchor" href="#">
        Link as anchor component inside div
      </Link>
    </div>

    <h3>Inside paragraph</h3>
    <p>
      Opening links in the new tab or window should be avoided in most cases, aside from cases where opening other EPO
      tools is required. It can be disorienting for the users, particularly for those who rely on assistive
      technologies, as they may not perceive that a new tab has been opened. It can also create accessibility issues and
      interrupt user workflows. Read the W3.org page G200: Opening new windows and tabs from a{' '}
      <Link href="#">Link as anchor component inside paragraph</Link> only when necessary for more detail and
      exceptions.
    </p>
    <p>
      Opening links in the new tab or window should be avoided in most cases, aside from cases where opening other EPO
      tools is required. It can be disorienting for the users, particularly for those who rely on assistive
      technologies, as they may not perceive that a new tab has been opened. It can also create accessibility issues and
      interrupt user workflows. Read the W3.org page G200: Opening new windows and tabs from a{' '}
      <Link as="button" href="#">
        Link as button component inside paragraph
      </Link>{' '}
      only when necessary for more detail and exceptions.
    </p>
  </div>
);

export const ExplicitUnderline = () => (
  <div style={containerStyles}>
    <div>
      <Link href="#" isUnderlined>
        Link component with isUnderlined prop
      </Link>
    </div>
    <div>
      <a href="#" className="text-underline">
        Anchor tag with .text-underline className utility
      </a>
    </div>
  </div>
);

export const SimpleAnchor = () => (
  <div style={containerStyles}>
    <p>
      Some paragraph and <a href="#">anchor link</a> text.
    </p>
    <div>
      Some div and <a href="#">anchor link</a> text.
    </div>
  </div>
);
