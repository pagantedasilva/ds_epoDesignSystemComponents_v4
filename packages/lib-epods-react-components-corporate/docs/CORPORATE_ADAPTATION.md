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

We have three levels of variables in the project that helps us handle the theming. The file directories are duplicated for Neutral and Corporate so the path is going to work for both packages.

### Level 0 variables

These are variables define the base for the project. These would be, for example, all the colors that the project is going to use. This allows us to reference the colors as are stored also on Figma. An example would be:
`--epods--color-grey-950: #0b0c0c;`

Some relevant file would be:

`src/Themes/CssFramework/color-palette/sass/main.scss`

### Level 1 variables

These are the variables for the theme. For example, in here we would have general variables to be used by the components. Some examples would be:
`--epods--space-inset-m: 16px;`
or
`--epods--color-text-primary: var(--epods--color-grey-950);`
In this second example we see how the Level 1 variable is referencing a Level 0 variable.

Some relevant file would be:

`src/Themes/CssFramework/sizing/sass/_vars.scss`

`src/Themes/CssFramework/theme-light/sass/_vars.scss`

`src/Themes/CssFramework/theme-dark/sass/_vars.scss`

*PLEASE NOTE* that **the dark theme is not currently being used in Corporate** (even though the file is created), but since both Neutral and Corporate have to have all the same variables, if we add a variable in the Corporate light theme, we have to replicate it in the Neutral light and dark theme file.

### Level 2 variables

This variables are at the component level. These are used by the component and ideally they reference level 1 variables. For example:
`--epods--textarea-text-color: var(--epods--color-text-primary);`

So for example, if we change the theme, this would redefine the level 1 variable for the primary color text, the Textarea component and all the others that use it will automatically get the new assigned variable for the primary text color, thus automatically changing the color. If done right, this would allow us to create and change themes and all the components would adapt easily.

Some relevant file would be:

`src/Themes/CssFramework/components/sass/components/common`

## Remove $theme on Neutral

In the future we want to remove the theming possibilities that we inherited from the BaseWeb Design System. This is why, since we are going to be changing them, we can use this opportunity to remove the $theme funcionalities from the Neutral components. Here's an example of how to proceed.

On:
`packages/lib-epods-react-components/src/Components/Textarea/styles.tsx`

there are references to $theme that have to be removed. For example:
`...borderWidth($theme.textarea.inputBorderWidth),`

We can see where are the variables that this is pointing to inside:
`packages/lib-epods-react-components/src/Themes/themeProvider/ThemeProvider.tsx`

```tsx
textarea: {
  ...components.CustomTextarea,
  ...components.CustomTextareaColors,
},
```

If we follow inside the components folder
`packages/lib-epods-react-components/src/Themes/themeProvider/components`
we can find (with the help of the global search) these variables. In this case these are inside the input file:
`packages/lib-epods-react-components/src/Themes/themeProvider/components/input.tsx
`

```tsx
export const CustomTextarea = {
  inputBorderWidth: 'var(--epods--border-width-input)',
  ...
}
```

The objective is to **substitute the $theme reference for a scss variable**. So inside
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

Once we have the theming removed, we can proceed with the adaptation. It's important to note that we need to leave the Neutral components visually and functionally **exactly as they were after the whole process this**.

## Replicate the component on Corporate DS

The next step would be to import the component into the Corporate DS. For that, we generate a new folder inside Components (`packages/lib-epods-react-components-corporate/src/Components/`).

The component should be (at least initially) very basic, with an index file, a types file, and only if needed and overrides and styles file. We will also add a storybook folder for the stories and some tests before finishing. Here's a simple example of how they should look like.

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

The **types.tsx** file should import the original type for the component and then remove the props that we think we won't be needing for the corporate adaptation. For example:

```tsx
import { ISmartProps as BaseTextareaProps } from '@epo/epods-react-components/src/Components/Textarea/types';

export type TextareaProps = Omit<
  BaseTextareaProps,
  'clearable' | 'disableClearTooltip' | 'phantom' | 'positive' | 'readOnly' | 'size' | 'warning'
>;
```

With the Omit, we take properties that we don't want from the original component. We also can add new properties like we do in the Button, for example:

```tsx
export type ButtonProps = Omit<BaseButtonProps, 'text' | 'startEnhancer' | 'endEnhancer'> & {
  onlyIcon?: boolean;
  theme?: ThemeOptions;
  size?: SizeOptions;
};
```

### Overrides

In case we want to override styles or entire parts of the components, we can do it with overrides. If we are going to use overrides, the first thing we should consider is to add it as a prop in the neutral component. There is also a functionality in BaseWeb so we can merge our overrides with any existing ones. Here's an example:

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

What we are doing here is see if we are recieving overrides in our component. If so, we are merging the new overrides with our overrides (currentOverrides). If not, we just consider out overrides. We have this overrides refactored in the `overrides.tsx` file.
Here's how the file looks like as an **example**:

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

One thing we are doing here is replace the Toggle icon entirely. So we are creating a new component and we are replacing it in `component: () => {}`. And another thing we are doing here is redefine some of the root element styles (we can lean on the BaseWeb original documentation to see how the overrides usually work). We also have these styles refactored into a `styles.tsx` file.

### Styles

Here's how the styles look for the Input Corporate adaptation:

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

The important thing to have in mind is that according to how we are using the objects in the overrides, in here the function we are defining has to return a compatible Styletron object.
In here we may use existing variables or create new ones. Just have in mind that if we create new variables we have to replicate them in the Neutral variables file (`lib-epods-react-components/src/Themes/CssFramework/components/sass/components/common/_input.scss`).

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
