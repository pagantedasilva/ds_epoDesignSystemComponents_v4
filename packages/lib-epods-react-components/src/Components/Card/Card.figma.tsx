/**
 * Figma Code Connect mapping for Card component
 *
 * Connected to: UI-kit-v4 Card component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=1017-1448&t=C26OyOVYCOBPPGHv-0
 *
 * | prop                | comment                                          |
 * |---------------------|--------------------------------------------------|
 * | headerEllipsis      | Missing in Figma but present in code.            |
 * | headerBackground    | Missing in Figma but present in code.            |
 * | bodyBackgroundColor | Missing in Figma but present in code.            |
 * | expanded            | Missing in Figma but present in code.            |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Card } from './index';
import { MIcon } from '../Icon/index';
import { Badge } from '../Badge/index';

figma.connect(
  Card,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=1017-1448&t=C26OyOVYCOBPPGHv-0',
  {
    imports: [
      "import { Card } from '@epo/epods-react-components/lib/Components/Card'",
      "import { MIcon } from '@epo/epods-react-components/lib/Components/Icon'",
      "import { Badge } from '@epo/epods-react-components/lib/Components/Badge'",
    ],
    props: {
      size: figma.enum('size', {
        compact: 'compact',
        default: 'default',
      }),
      hideHeader: figma.enum('hasHeader', {
        true: false,
        false: true,
      }),
      hideSeparator: figma.enum('hasSeparator', {
        true: false,
        false: true,
      }),
      header: figma.string('title'),
      hasIcon: figma.boolean('hasIcon'),
      iconName: figma.string('HeaderIcon.Icon'),
      iconSize: figma.enum('HeaderIcon.size', {
        XS: 'XS',
        S: 'S',
        M: 'M',
        L: 'L',
        XL: 'XL',
      }),
      hasCounter: figma.boolean('hasCounter'),
      counterContent: figma.string('Counter.content'),
      counterTheme: figma.enum('Counter.colour', {
        green: 'green',
        grey: 'grey',
        red: 'red',
        blue: 'blue',
        default: 'default',
      }),
      counterSize: figma.enum('Counter.size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
        large: 'large',
      }),
      children: figma.children('*'),
    },
    example: ({
      size,
      hideHeader,
      hideSeparator,
      header,
      hasIcon,
      iconName,
      iconSize,
      hasCounter,
      counterContent,
      counterTheme,
      counterSize,
      children,
    }) => {
      return (
        <Card
          size={size}
          hideHeader={hideHeader}
          hideSeparator={hideSeparator}
          header={
            <>
              {header}
              {hasCounter && (
                <Badge theme={counterTheme} size={counterSize}>
                  {counterContent}
                </Badge>
              )}
            </>
          }
          icon={hasIcon && iconName && <MIcon icon={iconName} size={iconSize} />}
        >
          {children}
        </Card>
      );
    },
  }
);
