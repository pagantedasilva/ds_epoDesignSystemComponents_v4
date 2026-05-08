/**
 * Figma Code Connect mapping for Drawer component
 *
 * Connected to: UI-kit-v4 Drawer component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=7820-74847&t=C26OyOVYCOBPPGHv-0
 *
 * | prop     | comment                                          |
 * |----------|--------------------------------------------------|
 * | subtitle | Missing in Figma but present in code.            |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Drawer } from './index';

figma.connect(
  Drawer,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=7820-74847&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Drawer } from '@epo/epods-react-components/lib/Components/Drawer'"],
    props: {
      size: figma.enum('size', {
        compact: 'compact',
        default: 'default',
      }),
      maintitle: figma.string('title'),
      dettachable: figma.boolean('isDetachable'),
      closeable: figma.boolean('hasCloseButton'),
      children: figma.children('*'),
    },
    example: ({ size, maintitle, dettachable, closeable, children }) => {
      return (
        <Drawer
          isOpen={true}
          size={size}
          maintitle={maintitle}
          dettachable={dettachable}
          closeable={closeable}
          onClose={() => {}}
        >
          {children}
        </Drawer>
      );
    },
  }
);
