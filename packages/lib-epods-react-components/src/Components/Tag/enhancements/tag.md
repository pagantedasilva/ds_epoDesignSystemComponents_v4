# TAG - Enhancements for next versions

## Accesibility Issues:

1 - Ensures that interactive controls are not nested, as they are not always announced by screen readers or may cause focus problems for assistive technologies. (Storybook)

```
This accessibility error is due to the fact that the component is made up of multiple nested interactive elements, to check it you must have the prop closable = true
```
