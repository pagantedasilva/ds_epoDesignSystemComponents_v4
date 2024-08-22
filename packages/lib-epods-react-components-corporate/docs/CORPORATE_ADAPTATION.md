# Adaptation of Neutral components to Corporate

Our Design System (DS) has different components and functionalities. Our main objective with this adaptation is to provide the corporate side of the EPO with a personalized design system. To do this, we will build on the theming possibilities already in place. So the first thing would be to review and try to understand how the theming works.

## Table of Contents

1. [Introduction](#introduction)
2. [Theming variables](#theming-variables)
   - [Level 0 variables](#level-0-variables)
   - [Level 1 variables](#level-1-variables)
   - [Level 2 variables](#level-2-variables)
3. [Remove $theme on Neutral](#remove-theme-on-neutral)
   - [Textarea Example](#textarea-example)
4. [Replicate the component on Corporate DS](#replicate-the-component-on-corporate-ds)
   - [Index](#index)
   - [Types](#types)
   - [Overrides](#overrides)
   - [Styles](#styles)
5. [Style the component via SCSS vars](#style-the-component-via-scss-vars)
   - [Create or check the existing vars for the component in Neutral and Corporate](#create-or-check-the-existing-vars-for-the-component-in-neutral-and-corporate)
   - [Adapt the existing variables](#adapt-the-existing-variables)
   - [Create a new variable for the value we want to change](#create-a-new-variable-for-the-value-we-want-to-change)
6. [Handling different functionalities in Corporate](#handling-different-functionalities-in-corporate)

## Theming variables

We have three levels of variables in the project to help us with the theming. The file directories are duplicated for Neutral and Corporate so the path will work for both packages.

### Level 0 variables

These are variables that define the base for the project. These would be, for example, all the colors that the project will use. This allows us to reference the colors as they are stored also on Figma. An example would be:
`--epods--color-grey-950: #0b0c0c;`

A relevant file would be:

`src/Themes/CssFramework/color-palette/sass/main.scss`

### Level 1 variables

These are the variables for the theme. For example, in here we would have general variables to be used by the components. Some examples would be:
`--epods--space-inset-m: 16px;`
or
`--epods--color-text-primary: var(--epods--color-grey-950);`
In this second example we see how the level 1 variable references a level 0 variable.

Some relevant files would be:

`src/Themes/CssFramework/sizing/sass/_vars.scss`

`src/Themes/CssFramework/theme-light/sass/_vars.scss`

`src/Themes/CssFramework/theme-dark/sass/_vars.scss`

> [!NOTE]  
> **The dark theme is not currently being used in Corporate** (even though the file is created), but since both Neutral and Corporate have to have all the same variables, if we add a variable in the Corporate light theme, we must replicate it in both the Neutral light and dark theme files.

### Level 2 variables

These variables are at the component level. They are used by the component and ideally refer to level 1 variables. For example:
`--epods--textarea-text-color: var(--epods--color-text-primary);`

So for example, if we change the theme, this would redefine the level 1 variable for the primary color of text, the `Textarea` component and all the others that use it will automatically get the new assigned variable for the primary color of text, thus automatically changing the color. If done correctly, this would allow us to create and change themes and all the components would easily adapt.

A relevant file would be:

`src/Themes/CssFramework/components/sass/components/common`

## Remove $theme on Neutral

In the future we want to remove the theming possibilities that we inherited from BaseWeb. Since we are going to change them, we can take this opportunity to remove the use of $theme from the Neutral components. Here's an example of how to do this.

On:
`packages/lib-epods-react-components/src/Components/Textarea/styles.tsx`

there are references to $theme that need be removed. For example:
`...borderWidth($theme.textarea.inputBorderWidth),`

We can see where the variables are that this points to inside:
`packages/lib-epods-react-components/src/Themes/themeProvider/ThemeProvider.tsx`

```tsx
textarea: {
  ...components.CustomTextarea,
  ...components.CustomTextareaColors,
},
```

If we follow inside the components folder
`packages/lib-epods-react-components/src/Themes/themeProvider/components`
we can find these variables (using the global search). In this case they are in the input file:
`packages/lib-epods-react-components/src/Themes/themeProvider/components/input.tsx
`

```tsx
export const CustomTextarea = {
  inputBorderWidth: 'var(--epods--border-width-input)',
  ...
}
```

The goal is to **replace the $theme reference with an scss variable**. So inside
`packages/lib-epods-react-components/src/Themes/CssFramework/components/sass/components/common/_textarea.scss`
we create a new variable (`--epods--textarea-border-width`) and assign the value found in theme (`'var(--epods--border-width-input)'`). And then inside the styles file
`packages/lib-epods-react-components/src/Components/Textarea/styles.tsx`

we change

```tsx
...borderWidth($theme.textarea.inputBorderWidth),
```

for

```tsx
...borderWidth('var(--epods--border-width-input)'),
```

Once we are done, we can **remove the unused arguments** from the functions. From

```tsx
export const TextareaBaseStyle = ($theme: typeof Theme, props: IDummyProps, _isFocused: boolean) => {
```

to

```tsx
export const TextareaBaseStyle = (props: IDummyProps, _isFocused: boolean) => {
```

and don't forget to also remove it from the places **where the function is called**. For example in `packages/lib-epods-react-components/src/Components/Textarea/base/BaseComponentStyling.tsx`
from

```tsx
...TextareaBaseStyle($theme, props as IDummyProps, $isFocused),
```

to

```tsx
...TextareaBaseStyle(props as IDummyProps, $isFocused),
```

Once we have removed the theming, we can proceed with the adaptation. It's important to note that we need to leave the Neutral components visually and functionally **exactly as they were after this whole process**.

## Replicate the component on Corporate DS

The next step would be to import the component into the Corporate DS. To do this, we create a new folder inside Components (`packages/lib-epods-react-components-corporate/src/Components/`).

The component should (at least initially) be very simple, with an index file, a types file, and only if needed, an overrides and styles file. We will also add a storybook folder for the stories and some tests before we finish. Here's a simple example of what it should look like.

### Index

The **index.tsx** file should import the Neutral component and export the new Corporate component:

```tsx
import { Textarea as BaseTextarea } from '@epo/epods-react-components/src/Components/Textarea';
import React from 'react';
import { TextareaProps } from './types';

export const Textarea = React.forwardRef((props: TextareaProps, ref) => {
  const { children, resizable = true, ...rest } = props;

  return <BaseTextarea {...rest} ref={ref} resizable={resizable} size="default"></BaseTextarea>;
});
```

### Types

The **types.tsx** file should import the original type for the component and then remove the props that we don't think we need for the corporate adaptation. For example:

```tsx
import { ISmartProps as BaseTextareaProps } from '@epo/epods-react-components/src/Components/Textarea/types';

export type TextareaProps = Omit<
  BaseTextareaProps,
  'clearable' | 'disableClearTooltip' | 'phantom' | 'positive' | 'readOnly' | 'size' | 'warning'
>;
```

With the Omit, we take the properties that we don't want from the original component. We can also add new properties, as we did in the `Button`, for example:

```tsx
export type ButtonProps = Omit<BaseButtonProps, 'text' | 'startEnhancer' | 'endEnhancer'> & {
  onlyIcon?: boolean;
  theme?: ThemeOptions;
  size?: SizeOptions;
};
```

### Overrides

If we want to override styles or entire parts of the components, we can do so using overrides. If we are going to use overrides, the first thing we should consider is adding them as a prop in the neutral component. There is also a feature in BaseWeb that allows us to merge our overrides with any existing ones. Here's an example:

```tsx
import { Input as BaseInput } from '@epo/epods-react-components/lib/Components/Input';
import { InputProps } from './types';
import { overrides as currentOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const Input = React.forwardRef((props: InputProps & { onlyIcon?: boolean }, ref) => {
  const { overrides, children, disableFocusRing, error, positive, ...rest } = props;

  return (
    <BaseInput
      {...rest}
      ref={ref}
      error={error}
      positive={positive}
      disableFocusRing={disableFocusRing}
      size="default"
      overrides={overrides ? mergeOverrides(currentOverrides(props), overrides as any) : currentOverrides(props)}
    >
      {!props.onlyIcon && children}
    </BaseInput>
  );
});
```

What we are doing here is checking to see if we are receiving overrides in our component. If so, we merge the new overrides with our overrides (currentOverrides). If not, we just look at our overrides. We have these overrides refactored in the `overrides.tsx` file.
Here's what the file looks like as an **example**:

```tsx
export const overrides = (props: InputProps) => {
  const { disableFocusRing, error, positive } = props;

  const visibilityIcon: (visibility: boolean) => JSX.Element = (visibility) => {
    return (
      <MIcon
        icon={`visibility${visibility ? '' : '_off'}`}
        size="var(--epods--icon-small)"
        color="var(--epods--color-text-button-tertiary-disabled)"
      ></MIcon>
    );
  };

  return {
    Root: {
      style: ({ $isFocused, $disabled }: any) => {
        return { ...rootStyles({ $isFocused, $disabled, error, positive, disableFocusRing }) };
      },
    },
    MaskToggleShowIcon: {
      component: () => visibilityIcon(true),
    },
    MaskToggleHideIcon: {
      component: () => visibilityIcon(false),
    },
  };
};
```

One thing we are doing here is replacing the `Toggle` icon entirely. So we create a new component and replace it in `component: () => {}`. Another thing we are doing is redefining some of the root element styles (we can refer to the original BaseWeb documentation to see how the overrides usually work). We have also refactored these styles into a `styles.tsx` file.

### Styles

Here's what the styles look like for the Input Corporate adaptation:

```tsx
export const rootStyles = ({
  $isFocused,
  $disabled,
  error,
  positive,
  disableFocusRing,
}: {
  $isFocused?: boolean;
  $disabled?: boolean;
  error?: boolean;
  positive?: boolean;
  disableFocusRing?: boolean;
}) => {
  return {
    height: 'var(--epods--input-height)',
    ...($isFocused &&
      !error &&
      !positive && {
        borderBottomColor: 'var(--epods--color-corporate-focus-inverted) !important',
        borderTopColor: 'var(--epods--color-corporate-focus-inverted) !important',
        borderLeftColor: 'var(--epods--color-corporate-focus-inverted) !important',
        borderRightColor: 'var(--epods--color-corporate-focus-inverted) !important',
        boxShadow:
          '0 0 0px 1px var(--epods--color-corporate-focus-inverted), 0 0 0px 3px var(--epods--color-corporate-focus) !important',
      }),
  };
};
```

The important thing to remember is that, depending to how we use the objects in the overrides, the function we define here must return a compatible Styletron object.
Here we can use existing variables or create new ones. Just remember that if we create new variables, we need to replicate them in the Neutral variables file (`lib-epods-react-components/src/Themes/CssFramework/components/sass/components/common/_input.scss`).

## Style the component via SCSS vars

Once we have the component working on the Corporate storybook, we have to restyle it. Our first approach should be to try to style it via SCSS vars.

### Create or check the existing vars for the component in Neutral and Corporate

First of all we need to make sure that we have the component vars file in the Themes folder. The path for, let's say, the Textarea component, should be:
`lib-epods-react-components-corporate/src/Themes/CssFramework/components/sass/components/common/_textarea.scss`

If the file doesn't exist, we have to create it, copying the original in the same folder of the Neutral:
`lib-epods-react-components/src/Themes/CssFramework/components/sass/components/common/_textarea.scss`

Then we have to make sure of two things:

First, we have to **add a new scope** only for corporate `[epo-theme='corporate']`.

If we had

```scss
[data-epo='epo-textarea-#{$version}'],
:root ::part(epo-textarea-#{$version}) {
```

now we should have

```scss
[epo-theme='corporate'] [data-epo='epo-textarea-#{$version}'],
:root [epo-theme='corporate'] ::part(epo-textarea-#{$version}) {
```

And second, we have to make sure **we have all the variables from Neutral**, initially with the same values.

### Adapt the existing variables

Once we have this, we have to go to the Figma of Corporate and start modifying variables in the Corporate scss file for the component to fit the design. Ideally it would be as simple as this:

The Textarea default size line height is different in Corporate than Neutral. So we have this variable:

`--epods--textarea-border-color-hover: var(--epods--color-border-active);`

and we change it for the correct value:

`--epods--textarea-border-color-hover: var(--epods--line-height-p);`

Now we have to **make sure that we have the `corporate` theme selected** in the theme selector of the storybook, in the upper bar. If done right, we should now see that when we hover, the border has the variable `--epods--textarea-border-color-hover` assigned, and this variable is assigned to a different variable for each theme: `var(--epods--color-border-active)` when in `light`, `var(--epods--color-grey-700)` when in `corporate`.

But there are some times that it is not as easy, as the value defined for something in the original Neutral component is assigned directly when styling, without using a variable.
In this case we have to proceed as follows:

### Create a new variable for the value we want to change

Check were is the styling we need to change defined. Chances are that it's inside the Neutral component folder (`lib-epods-react-components/src/Components/Textarea`). The styles are usually modified from the original BaseWeb components through the overrides. These overrides are objectes passed to the original component and are defined in the `overrides.tsx` files. The styles are also Styletron objects passed inside the overrides. Usually these objects are defined in the `styles.tsx` files.
Once we find were the style is defined, we have to check how is it defined, and if it's not defined, we have to define it.

Following the Textarea example, we had the `fontFamily` defined with a Level 0 variable: `fontFamily: 'var(--epods--font-secondary)'` in the `style.tsx` file. The problem is that in Corporate we need the `fontFamily` to be `--epods--font-primary`. So first we go to the component variables file (`lib-epods-react-components/src/Themes/CssFramework/components/sass/components/common/_textarea.scss`) and create a new variable (`--epods--textarea-font-family`). In Neutral, we are going to have to assign to this variable the value **it already has**:

`--epods--textarea-font-family: var(--epods--font-secondary)`

and then you assign the new variable to the `style.tsx`:

`fontFamily: 'var(--epods--textarea-font-family)'`

Now the only thing missing is to have (copy) the same variable defined in Corporate and reassign it to the value that we want for the Corporate theme:

Inside the file `lib-epods-react-components-corporate/src/Themes/CssFramework/components/sass/components/common/_textarea.scss` we recreate the following var

`--epods--textarea-font-family: var(--epods--font-primary)`

and assign the value desired.
With the CSS and the Neutral component build on Corporate, we should now see the font family change according to the selected theme.

### Possible issues

One problem that we might experience when developing is that we don't see the changes. This can be due to different things:

#### The changes in Neutral repository are not showing

When we are talking about functionalities, the problem might be that when we import the component from the `lib` like in

```tsx
import { Input as BaseInput } from '@epo/epods-react-components/lib/Components/Input';
```

this is reading the compiled result of the Neutral component that we have in the `lib` folder. We have to options. One is to make a build of the Neutral with `npm run lib-react-ui-corporate:build-prod`. This option takes time and it's not optimal for a continuous development. Another choice that we have is to change `lib` by `src`.

```tsx
import { Input as BaseInput } from '@epo/epods-react-components/src/Components/Input';
```

This will bridge directly to the Neutral package `src` folder. It's important if we use this approach to **leave it pointing to `lib` before closing the task**.

Another possibility is that we are missing the vars from the light theme (Neutral). This is because the vars are not compiled and in the Corporate storybook. To do so and fix this issue, we can try running the following command:
`npm run lib-react-ui:build-css`

## What if the component has different functionalities?

It is possible that the Corporate adaptation has new functionalities that are not existing in the Neutral component. Or that the component we want to "adapt" doesn't look like any of the already existing components.
In the first case, we should try to implement the new functionalities in the Corporate side that we are creating. If this cannot be achieved, the we should try to implement such functionalities expanding the original (Neutral) component functionalities. It's **VERY IMPORTANT** to not break the existing component. The component for Neutral should function exactly the way they did after our changes (functionalities and styles), since these are already deployed elements in production pages and a breaking change or modification could have a serious impact.
