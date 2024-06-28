# Datepicker Component Release Notes

## New Features: `warning`, `password`, and `orientation` Props

As part of our migration to v4, we have added three new props to the Datepicker component: `warning`, `password`, and `orientation`. These features enhance the Datepicker's functionality and user experience, providing more customization options for developers.

### `warning` Prop Functionality

The `warning` prop allows you to render the Datepicker in a warning state. This can be particularly useful for alerting users about potential issues related to date selection.

### Usage Instructions

Enable `warning` by setting the prop to `true`:

```jsx
<Datepicker warning={true} />
```

## `password` Prop Functionality

The `password` prop enables you to render the selected dates as hidden, similar to password fields. This feature enhances privacy for sensitive date inputs.

### Usage Instructions

Enable `password` by setting the prop to `true`:

```jsx
<Datepicker password={true} />
```

## `orientation` Prop Functionality

The `orientation` prop allows you to set the orientation of the calendar when multiple months are displayed. This provides flexibility in how the Datepicker is presented, making it adaptable to different layout requirements.

### Usage Instructions

Set the `orientation` by assigning the desired value to the orientation prop. Possible values are `horizontal` or `vertical`:

```jsx
<Datepicker orientation="horizontal" />
```
```jsx
<Datepicker orientation="vertical" />
```

For detailed information, refer to the updated documentation. We welcome your feedback on this enhancement.
