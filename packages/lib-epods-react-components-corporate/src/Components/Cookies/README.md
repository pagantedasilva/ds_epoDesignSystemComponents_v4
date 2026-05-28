# Cookies

The `Cookies` component is a compound banner used to communicate cookie usage and collect consent. It is built from layout subcomponents and corporate-themed primitives (`Checkbox`, `Link`, `Button`).

**Exports:** `Cookies`, `CookiesContainer`, `TextSection`, `Header`, `Text`, `LinkIntroText`, `CheckboxSection`, `CookiesCheckbox`, `CookiesLinksSection`, `CookiesLink`, `ButtonSection`, `AcceptButton`, `RejectButton`.

## Features

- Information-themed background using Design System CSS variables
- Responsive layout with breakpoints at 576px, 768px, and 1200px
- Composable structure for heading, body text, checkboxes, policy links, and action buttons
- Essential cookie checkbox (typically checked and disabled) and optional toggles (e.g. YouTube)
- Optional intro text rendered inline before a policy link

## Props Overview

| Component             | Key Props                        | Description                                                                    |
| --------------------- | -------------------------------- | ------------------------------------------------------------------------------ |
| `Cookies`             | `children`, standard `div` props | Root banner wrapper with `data-epo` and `part` attributes.                     |
| `CookiesContainer`    | `children`                       | Alternative root container with the same visual shell as `Cookies`.            |
| `TextSection`         | `children`                       | Groups heading, body, checkboxes, and links.                                   |
| `Header`              | `children`                       | Renders an `h3` with corporate heading utility classes.                        |
| `Text`                | `children`                       | Body copy as a paragraph with `display-small` styling.                         |
| `LinkIntroText`       | `children`                       | Inline intro copy before a link (e.g. “For more information,”).                |
| `CheckboxSection`     | `children`                       | Vertical stack for cookie preference checkboxes.                               |
| `CookiesCheckbox`     | `CheckboxProps`                  | Corporate `Checkbox` wrapper for cookie options.                               |
| `CookiesLinksSection` | `children`                       | Container for one or more policy / information links.                          |
| `CookiesLink`         | `url`, `introText`, `children`   | Link with optional leading intro text; uses corporate `Link` (`size="small"`). |
| `ButtonSection`       | `children`                       | Action button group; stacks on small viewports, row layout from 576px up.      |
| `AcceptButton`        | `clickAction`, `children`        | Primary consent action (`Button`, `theme="secondary"`).                        |
| `RejectButton`        | `clickAction`, `children`        | Secondary / essential-only action (`Button`, `theme="secondary"`).             |

### Types

| Type                   | Description                           |
| ---------------------- | ------------------------------------- |
| `CookiesProps`         | `React.ComponentPropsWithRef<'div'>`  |
| `CookiesLinkProps`     | `CookiesProps` + `url?`, `introText?` |
| `CookiesButtonProps`   | `CookiesProps` + `clickAction?`       |
| `CookiesCheckboxProps` | Extends corporate `CheckboxProps`     |

## Example

```tsx
import { useState } from 'react';
import {
  Cookies,
  TextSection,
  Header,
  Text,
  CheckboxSection,
  CookiesCheckbox,
  CookiesLinksSection,
  CookiesLink,
  ButtonSection,
  AcceptButton,
  RejectButton,
} from '@epo/epods-react-components-corporate/lib/Components/Cookies';

export const CookieConsentBanner = () => {
  const [youtubeCookiesChecked, setYoutubeCookiesChecked] = useState(false);

  return (
    <Cookies>
      <TextSection>
        <Header>We use cookies</Header>
        <Text>
          We use cookies on our website to support technical features that enhance your user experience. We also use
          analytics. To watch videos on our website, you must accept YouTube cookies.
        </Text>
        <CheckboxSection>
          <CookiesCheckbox checked disabled>
            Essential cookies
          </CookiesCheckbox>
          <CookiesCheckbox
            checked={youtubeCookiesChecked}
            onChange={(event) => setYoutubeCookiesChecked(event.target.checked)}
          >
            YouTube cookies (non-essential)
          </CookiesCheckbox>
        </CheckboxSection>
        <CookiesLinksSection>
          <CookiesLink introText="For more information," url="#">
            check YouTube’s privacy policy.
          </CookiesLink>
          <CookiesLink url="#">Access full information on cookies that we use</CookiesLink>
        </CookiesLinksSection>
      </TextSection>
      <ButtonSection>
        <RejectButton clickAction={() => console.log('Accept only essential')}>Accept only essential</RejectButton>
        <AcceptButton clickAction={() => console.log('Accept all')}>Accept all</AcceptButton>
      </ButtonSection>
    </Cookies>
  );
};
```

## Styling

Component styles are defined in `styles.tsx` using Styletron and Design System CSS variables (e.g. `--epods--color-signal-info-bg`, spacing tokens). For implementation details, refer to `cookiesSubcomponents.tsx` and `styles.tsx`.
