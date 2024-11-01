# Theming

## Theming with CSS variables

One of the main requirements from the EPO was to create a system library based on third-party open-source libraries. This brings constraints. The solution we found was to create a set of CSS variables that could be fed to any kind of style engine used by libraries on the pool.

The design system is based on the [BaseUI](https://baseweb.design/)   library. BaseUI consistently outperforms other libraries available in the community. The highlights include the following:

**Extensibility** 

Base Web offers an extreme level of customization through the [Overrides API](https://baseweb.design/guides/understanding-overrides)  [](https://baseweb.design/). Modify a component in one place or build your design system on top.

Source: [BaseUI](https://baseweb.design/)  

Prime is a mature library that builds components for many libraries and frameworks. The design system uses a few of these powerful components, e.g. the table. Prime uses CSS for styling components so you won't encounter conflicts when wrapping the entire application with React-based style engines.

![style engines](images/style_engines.png)

### CSS variables

The EPO design system splits CSS into different stylesheets and modules. These variables belong to two groups: global variables and scoped variables. See the [Stylesheet guide](/resources-and-support/getting-started/developers/css-framework/stylesheet-guide) for more details.

### Globals

Globals are scoped to the `:root` so all elements can read the value of those variables. The global CSS variables are composed by:

*   the colour palette
*   sizing variables, containing spacing and typography sizing
*   the theme

The light theme is scoped to `:root` because it is the default. As a result, the dark theme is scoped to `.dark`. Variables are considered globals since they are a redefinition of the light theme.

See the [Global CSS variables](/resources-and-support/getting-started/developers/css-framework/variables) for more details.

### Scoped

Scoped variables are used by components and include specific position, spacing and sizing. These variables work using the `:part` CSS pseudo-element.

See [::part() from Mozilla MDN web docs](https://developer.mozilla.org/en-US/docs/Web/CSS/::part) for more details.

## Theming with variables

The variables used for creating a new theme are the ones from the `light-theme.min.css` module. With those variables, it is possible to define a new theme based on different colours for backgrounds, borders, typography and iconography.

See the [Theme tab of CSS variables](/resources-and-support/getting-started/developers/css-framework/variables) for more details.

To create a new theme, redefine the values from a copy of the light theme and import those into your project as the main theme.



## Architecture

|  |  |
|--|--|
| ![SCSS Structure](images/CSSArchitecture.png) | ![SCSS Structure](images/ThemeLevelsDiagram.png) |


## Theme Designer
View an early version of the [Theme editor tool](https://designsystem.internal.epo.org/sites/storybook-v3/iframe.html?args=&id=themedesigner--example&viewMode=story).

![Theme Designer](images/ThemeDesigner.png)

