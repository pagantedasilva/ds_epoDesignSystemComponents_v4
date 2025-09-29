<!-- filepath: /home/gogai/Wololooo/ds_epoDesignSystemComponents_v4/packages/lib-epods-react-components-corporate/src/Components/Footer/README.md -->

# Footer Component

The Footer component is a standard component used at the bottom of web pages. It typically contains copyright information, links to other pages, social media icons, and other relevant information.

This directory contains the main Footer component and its various subcomponents, built using React and Styletron for styling.

## Props Overview

| Component                  | Key Props                      | Description                                                                                   |
| -------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------- |
| `PreFooterContainer`       | `children`                     | Container for pre-footer content.                                                             |
| `PreFooterColumn`          | `children`                     | A column within the pre-footer.                                                               |
| `ExpandableColumn`         | `heading`, `children`          | A pre-footer column with an expandable section. `heading` is an object with `text` and `url`. |
| `ExpandableHeading`        | `href`, `children`             | Heading text for an `ExpandableColumn`, acts as a link.                                       |
| `ExpandableColumnItem`     | `link`, `children`             | A link item within an `ExpandableColumn`.                                                     |
| `LinkedHeading`            | `link`, `children`             | A heading that is also a link.                                                                |
| `Separator`                | -                              | A horizontal separator line.                                                                  |
| `HeadingsSecondColumn`     | `children`                     | A pre-footer column for secondary headings.                                                   |
| `HeadingsSecondColumnItem` | `link`, `children`             | An item (linked heading + separator) in `HeadingsSecondColumn`.                               |
| `SoMeCombosColumn`         | `children`                     | A pre-footer column for social media icon combos.                                             |
| `SoMeCombo`                | `soMeIconsVariant`, `profiles` | Displays a social media icon and associated profile links.                                    |
| `FooterContainer`          | `children`                     | Main container for the footer content (copyright, legal links, etc.).                         |
| `FooterContainerItem`      | `link`, `children`             | A link item within the `FooterContainer`.                                                     |

## Components

The Footer is composed of several subcomponents that can be used to construct different footer layouts:

### 1. `PreFooterContainer`

- **Purpose**: A container for the pre-footer section. This section usually appears above the main footer and can contain elements like expandable columns or social media links.
- **Props**:
  - `children`: `React.ReactNode` - The content to be rendered inside the pre-footer container.
- **Usage**:
  ```tsx
  <PreFooterContainer>{/* ... pre-footer content ... */}</PreFooterContainer>
  ```

### 2. `PreFooterColumn`

- **Purpose**: Represents a column within the `PreFooterContainer`. Used to organize content horizontally.
- **Props**:
  - `children`: `React.ReactNode` - The content to be rendered inside the column.
- **Usage**:
  ```tsx
  <PreFooterContainer>
    <PreFooterColumn>{/* ... column 1 content ... */}</PreFooterColumn>
    <PreFooterColumn>{/* ... column 2 content ... */}</PreFooterColumn>
  </PreFooterContainer>
  ```

### 3. `ExpandableColumn`

- **Purpose**: A specialized `PreFooterColumn` that contains a heading and content that can be expanded or collapsed by the user. An icon button is included for toggling visibility.
- **Props**:
  - `heading`: `{ text: React.ReactNode; url: string }` - An object containing the text and URL for the heading of the expandable section. The heading itself will be an `ExpandableHeading`.
  - `children`: `React.ReactNode` - The content within the expandable section.
- **Usage**:
  ```tsx
  <PreFooterColumn>
    <ExpandableColumn heading={{ text: 'Useful Links', url: '/useful-links-summary' }}>
      <ExpandableColumnItem link="/link1">Link 1</ExpandableColumnItem>
      <ExpandableColumnItem link="/link2">Link 2</ExpandableColumnItem>
    </ExpandableColumn>
  </PreFooterColumn>
  ```

### 4. `ExpandableHeading`

- **Purpose**: Renders the heading text as a link within an `ExpandableColumn`.
- **Props**:
  - `href`: `string` - The URL the heading links to.
  - `children`: `React.ReactNode` - The text or elements for the heading.
- **Usage**:
  (Typically used internally by `ExpandableColumn`, but can be used directly if needed)
  ```tsx
  <ExpandableHeading href="/my-section-overview">My Expandable Section</ExpandableHeading>
  ```

### 5. `ExpandableColumnItem`

- **Purpose**: Represents a link item within an `ExpandableColumn`.
- **Props**:
  - `link`: `string` - The URL the link points to.
  - `children`: `React.ReactNode` - The text or elements for the link.
  - Other props are passed to the underlying `span` element.
- **Usage**:
  ```tsx
  <ExpandableColumnItem link="/about-us">About Us</ExpandableColumnItem>
  ```

### 6. `LinkedHeading`

- **Purpose**: A heading that also acts as a link. Often used in non-expandable sections of the pre-footer.
- **Props**:
  - `link`: `string` - The URL the heading links to.
  - `children`: `React.ReactNode` - The text or elements for the heading.
- **Usage**:
  ```tsx
  <LinkedHeading link="/contact">Contact Us</LinkedHeading>
  ```

### 7. `Separator`

- **Purpose**: A simple horizontal rule (`<hr>`) component used to visually separate sections or items.
- **Props**: None.
- **Usage**:
  ```tsx
  <Separator />
  ```

### 8. `HeadingsSecondColumn`

- **Purpose**: A `PreFooterColumn` specifically intended for a secondary column of headings (often `LinkedHeading` components).
- **Props**:
  - `children`: `React.ReactNode` - The content, typically `HeadingsSecondColumnItem` components.
- **Usage**:
  ```tsx
  <HeadingsSecondColumn>
    <HeadingsSecondColumnItem link="/careers">Careers</HeadingsSecondColumnItem>
    <HeadingsSecondColumnItem link="/press">Press</HeadingsSecondColumnItem>
  </HeadingsSecondColumn>
  ```

### 9. `HeadingsSecondColumnItem`

- **Purpose**: Represents an item within `HeadingsSecondColumn`, usually a `LinkedHeading` followed by a `Separator`.
- **Props**:
  - `link`: `string` - (Passed to `LinkedHeading`) The URL the link points to.
  - `children`: `React.ReactNode` - (Passed to `LinkedHeading`) The text for the link.
- **Usage**:
  ```tsx
  <HeadingsSecondColumnItem link="/terms">Terms of Service</HeadingsSecondColumnItem>
  ```

### 10. `SoMeCombosColumn`

- **Purpose**: A `PreFooterColumn` designed to hold social media icon combinations (`SoMeCombo`).
- **Props**:
  - `children`: `React.ReactNode` - The content, typically `SoMeCombo` components.
- **Usage**:
  ```tsx
  <SoMeCombosColumn>
    <SoMeCombo soMeIconsVariant="facebook" profiles={[{ name: 'Facebook', url: 'https://facebook.com/epo' }]} />
  </SoMeCombosColumn>
  ```

### 11. `SoMeCombo`

- **Purpose**: Displays a social media icon along with one or more profile links. Profile links are separated by a " | ".
- **Props**:
  - `soMeIconsVariant`: `string` - The variant of the social media icon to display (e.g., 'facebook', 'twitter', 'linkedin'). This corresponds to a key in the `SocialMediaIcons` component.
  - `profiles`: `Array<{ name: string; url: string }>` - An array of objects, each representing a social media profile with a name and URL.
- **Usage**:
  ```tsx
  <SoMeCombo
    soMeIconsVariant="linkedin"
    profiles={[
      { name: 'EPO LinkedIn', url: 'https://linkedin.com/company/epo' },
      { name: 'Careers at EPO', url: 'https://linkedin.com/company/epo/careers' },
    ]}
  />
  ```

### 12. `FooterContainer`

- **Purpose**: The main container for the footer section (the part that typically contains copyright, legal links, etc.).
- **Props**:
  - `children`: `React.ReactNode` - The content to be rendered inside the main footer container.
  - Other props are passed to the underlying `div` element.
- **Usage**:
  ```tsx
  <FooterContainer>
    <FooterContainerItem link="/copyright">© 2025 European Patent Office</FooterContainerItem>
    <FooterContainerItem link="/privacy">Privacy Policy</FooterContainerItem>
  </FooterContainer>
  ```

### 13. `FooterContainerItem`

- **Purpose**: Represents a link item within the `FooterContainer`.
- **Props**:
  - `link`: `string` - The URL the link points to.
  - `children`: `React.ReactNode` - The text or elements for the link.
- **Usage**:
  ```tsx
  <FooterContainerItem link="/sitemap">Sitemap</FooterContainerItem>
  ```

## Styling

Styling is handled using `useStyletron` from the `../../Themes` directory. Specific styles for each subcomponent are defined in `./styles.ts`.

This documentation provides a basic overview. For more detailed information on props and styling, refer to the source code in `footerSubcomponents.tsx` and `styles.ts`.
