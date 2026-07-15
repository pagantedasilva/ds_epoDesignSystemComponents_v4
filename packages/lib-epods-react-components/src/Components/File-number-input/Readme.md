## Behaviour:

- List is open onFocus, onChange, onClick (case of error state) or using Arrow up/down
- The cursor has to stay always in the input
- The highlight item is not always done (see below)
  - no highliht (-1) when there is an empty string
  - highlight is done when there is a match and an input value
  - Arrow down will highlight the 1st item of the list then another key down move down
- Filtering (ON/OFF) is not always activ (filter the items list based on input match)
- Enabled (ON) on copy/paste action (see noOftypings variable)
- Enabled (ON) on 1st typing in input
- Disabled (OFF) when any of onListClose, onItemSelect, onInputSelect is called
- Elements are bold depending on the input match. No bold is applied if the input is empty
- Has controlled/unctonrolled versions by `useSetInputValue`
- `preserveInputOnBlur` and `onChange` works together to make component's behaviour controlled within `value`
- add `iconBefore` prop
