
# **DROPDOWN**

## FUNCTIONAL DOCUMENT

Last updated: June 15st, 2020

_


## List of override elements

Override elements are the different pieces of the component that can be customized.

Next images, the yellow colour, show the piece than can be customized by the override element:

- **Root**

![](RackMultipart20200617-4-16na1r_html_c96bd2345070843b.png)

- **ControlContainer**

![](RackMultipart20200617-4-16na1r_html_2052d3d0447de53.png)

- **Placeholder**

![](RackMultipart20200617-4-16na1r_html_a4d5ed813774d8ca.png)

- **ValueContainer**

![](RackMultipart20200617-4-16na1r_html_51f7ce4aebd2a3e1.png)

- **SingleValue**

![](RackMultipart20200617-4-16na1r_html_a3522da806cc30b.png)

- **MultiValue**

![](RackMultipart20200617-4-16na1r_html_914749c3e50f5bd8.png)
_MultiValue_ allows changing the styling of the tag sub-components shown as selected options.

- **InputContainer**

![](RackMultipart20200617-4-16na1r_html_fc18b8bd68abc618.png)
If the component is configured as combo-box (with typing possibilities) there is a hidden input text.

- **Input**

![](RackMultipart20200617-4-16na1r_html_fc18b8bd68abc618.png)

- **IconsContainer**

![](RackMultipart20200617-4-16na1r_html_49d427457655d91f.png)

- **SelectArrow**

![](RackMultipart20200617-4-16na1r_html_6d9927110e10b84f.png)
It is for changing the icon element, not the appearance.

- **ClearIcon**

![](RackMultipart20200617-4-16na1r_html_b3bc0643f02ae3ff.png)
It is for changing the icon element, not the appearance.

- **LoadingIndicator**

![](RackMultipart20200617-4-16na1r_html_7851ba21e2573457.png)

- **SearchIconContainer**
 ![](RackMultipart20200617-4-16na1r_html_b6fb6af82402c4cd.png)
For type search, a kind of combo-box configuration


- **SearchIcon**

![](RackMultipart20200617-4-16na1r_html_b6fb6af82402c4cd.png)
It is for changing the icon element, not the appearance.

- **Popover**

![](RackMultipart20200617-4-16na1r_html_5f410601822a4471.png)

It is for changing the subcomponent

- **DropdownContainer**

![](RackMultipart20200617-4-16na1r_html_5f410601822a4471.png)

- **Dropdown**

![](RackMultipart20200617-4-16na1r_html_e99ef2063f227189.png)

- **DropdownOption**

![](RackMultipart20200617-4-16na1r_html_a0bd0ef18bb36600.png)
It is for changing the subcomponent

- **DropdownListItem**
 ![](RackMultipart20200617-4-16na1r_html_a0bd0ef18bb36600.png)

- **OptionContent**

![](RackMultipart20200617-4-16na1r_html_a54c4888bea3e959.png)

This case, like many others above, is for changing only the visual aspect of the original subcomponent. If the sub-component is replaced (in this case via properties) this override element won&#39;t longer useful.


_

# BASE PRESETS &amp; VARIANTS

Presets made with combinations of its properties.

## Preset: Similar to native select

![](RackMultipart20200617-4-16na1r_html_682afa2664fe3f7a.png)

OnHover the cursor indicates it is possible to click there

With **[Supr]**key the value (if selected\*) can be removed

Also, there is the possibility of activating the clear button (but it is not accessible via keyboard).

\*In the combo-box example, if the written text does not math with any option, this value cannot be selected.

### Other behaviours:

- Open option list onClick
- Close option list onSelect
- The options list is a list of labels, the selected option will be highlighted
- Only one option can be selected
- The selected option will be placed instead of the placeholder
- Only exiting options can be selected
- Not allowed to type for searching/filtering options
- Selected option is not removed from the options list

## Preset: Combo-box

![](RackMultipart20200617-4-16na1r_html_2acdaefd0c2a889c.png)

OnHover the cursor indicates it is possible to write there

OnFocus, the cursor starts blinking to indicate you can type.

The rest of the behaviours are the same as the select option.

### Other behaviours:

- Open option list onClick
- Close option list onSelect
- Options list is a list of labels, the selected option will be highlighted
- Only one option can be selected
- The selected option will be placed instead of the placeholder
- Only exiting options can be selected
- Is allowed to type for searching/filtering options
- Selected option is not removed from the options list

## Preset: Combo-box search

![](RackMultipart20200617-4-16na1r_html_eaa5dab1955832a1.png)

![](RackMultipart20200617-4-16na1r_html_253fd2d09ad84636.png)

OnHover the cursor indicates it is possible to write there

OnFocus, the cursor starts blinking to indicate you can type.

The main differences with combo-box configuration are:

- The options list is not opened onClick/onFocus, but it opens by pressing **[Down arrow]**key or when the user starts typing.
- This configuration removes the arrow at the ending
- This configuration shows the search icon at the beginning.
- Creatable: Can select a written non-existing option in the list

.

    For adding the possibility of insert any other icon it is necessary to create a new property for the epo-component. It will replace the sub-component with the override element: **SearchIcon**

    For **creatable** property, it is also necessary to implement an option to attach the created option to the option list.

### Other behaviours:

- Keep closed the options list onClick
- Close option list onSelect
- Options list is a list of labels, the selected option will be highlighted
- Only one option can be selected
- The selected option will be placed instead of the placeholder
- Only exiting options can be selected
- Is allowed to type for searching/filtering options
- Selected option is not removed from the options list

## Preset: Multi

![](RackMultipart20200617-4-16na1r_html_89db321ebd05a91b.png)

![](RackMultipart20200617-4-16na1r_html_80384222a35e15a6.png)

Many options can be selected and are shown like _closeable_ tags.

The component can grow if the tags do not fit in the container.

When an option is selected, it is removed from the option list.

_

### General behaviour:

- Open option list onClick
- Close option list onSelect
- The options list is a list of labels
- Many options can be selected
- The selected options will be placed like tags instead of the placeholder
- Only exiting options can be selected
- _It is not allowed to type for searching/filtering options \*_
- Selected options are removed from the options list


.

    The proposed Multi component works like a select, not like a combo-box. The example image may confuse _(non-writable, no left icon)_



## Variations: Status

### Positive

![](RackMultipart20200617-4-16na1r_html_e57e9b80d40d5a95.png)

### Error

![](RackMultipart20200617-4-16na1r_html_c54465c2168e60f5.png)

### Disabled

![](RackMultipart20200617-4-16na1r_html_ad4d20216ef8e82.png)

### Sizes

![](RackMultipart20200617-4-16na1r_html_c8a0574b89782a9d.png)

## Variations: Option list options

### Disabling options

![](RackMultipart20200617-4-16na1r_html_1fdfffc490f2f8d1.png) ![](RackMultipart20200617-4-16na1r_html_eb3e8c4231d8c17.png)

### Grouped options

![](RackMultipart20200617-4-16na1r_html_3092f13de1146aec.png) ![](RackMultipart20200617-4-16na1r_html_aefc469f91960dbf.png)

    Cannot find a way of styling the group names

![](RackMultipart20200617-4-16na1r_html_2dda62513d22eb4e.gif)

# NEW SUB-COMPONENTS, PRESETS &amp; VARIATIONS

## Implementing new option sub-component

Using **getOptionLabel** and **getValueLabel** properties it is possible to change the options layout, shown in options list or selected option respectively.

By creating a 3 columns layout it is possible to create some options like that.

| **itemBefore** | **label** | **Item-after** |
| --- | --- | --- |

Also a second row in the option for a caption/description

| **itemBefore** | **label** | **Item-after** |
| --- | --- | --- |
|
 | **Description** **(need confirmation)** |
 |

|
 **This new option subcomponent can be applied in most of the presets.**
 |
| --- |

### Custom item depending on the status of the option (example with Icon component)

![](RackMultipart20200617-4-16na1r_html_2acdaefd0c2a889c.png)

![](RackMultipart20200617-4-16na1r_html_3dd101bb8b6da8c6.png)

### Custom item depending on the option itself (example with HTML)

![](RackMultipart20200617-4-16na1r_html_2acdaefd0c2a889c.png)

![](RackMultipart20200617-4-16na1r_html_12ebf83875dd33b9.png)

### Mixing custom items in all regions

![](RackMultipart20200617-4-16na1r_html_2acdaefd0c2a889c.png)

![](RackMultipart20200617-4-16na1r_html_135ce519457209e7.png)

### Multi multiple selectors

![](RackMultipart20200617-4-16na1r_html_2acdaefd0c2a889c.png) ![](RackMultipart20200617-4-16na1r_html_7647fc08ccb94e5e.png)

![](RackMultipart20200617-4-16na1r_html_2ec0e1e67bb0b7dc.png)

This configuration is an ad-hoc solution, if there are some identified patterns, then it may deserve to plan some new presets:

Other possibilities apart of multi selectors

- Actions (example edit option label)
  - There is some limitations, e.g. delete an option already selected cause inconsistencies.
- Star as a toggle (example favourites)

The real value of the component are those selected options, favourite colour items must be managed by the developer.

This option configurations may have incompatibilities with grouped option list.

These options is not fully tested, it is possible to find blockers / stoppers for developing it.

## Preset: Multi 2

![](RackMultipart20200617-4-16na1r_html_2acdaefd0c2a889c.png) ![](RackMultipart20200617-4-16na1r_html_b569be5159e10066.png)

![](RackMultipart20200617-4-16na1r_html_aa6013ffe916ac25.png)

By changing the component that shows the selected options as tags.

This is a new Multi component configuration:

- Always keep the same height
- Show a summary of selected items
- The summary can be overwrite
- Options are not removed from option list when selected
- Option list keeps open on select option

### General behaviour:

- Open option list onClick
- Keeps open option list onSelect
- Option list is a list of labels
- Many options can be selected
- A text will show the number of options selected
  - Text can be replaced by a new property?
- _Creatable property can be activated \*_
- _Typing for searching/filtering options may be activated \*_
- Selected option is not removed from option list

.

    * The proposed Multi component works like a select, not like a combo-box. The example image may confuse _(non-writable, no left icon)_


##

## Variations: Combo-box search variations

Icon section of this preset can have variations:

![](RackMultipart20200617-4-16na1r_html_1e9b2c709ab7fb5.png)

![](RackMultipart20200617-4-16na1r_html_2dda62513d22eb4e.gif)

# NON-VISUAL FEATURES

## Lazy loading options

This feature needs to be developed by the project developer, by changing the options property in execution time, the options can be re-loaded. An example of how to use:

```
function debounce(fn: any, delay: number) {
  let timeoutId: any;
  function debounced(...args: any) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(...args);
    }, delay);
  }
  return debounced;
}
export default function() {
  const [value, setValue] = React.useState<any>([]);
  const [options, setOptions] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const handleInputChange = debounce(function(term: string) {
    if (!term) {
      setOptions([]);
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      const nextOptions = OPTIONS.filter(option => {
        return option.label
          .toLowerCase()
          .includes(term.toLowerCase());
      });
      setOptions(nextOptions);
      setIsLoading(false);
    }, 1000);
  }, 400);
  return (
    <Select
      isLoading={isLoading}
      options={options}
      onChange={({value}) => setValue(value)}
      onInputChange={(event: React.SyntheticEvent) => {
        const target = event.target as HTMLInputElement;
        handleInputChange(target.value);
      }}
      value={value}
    />
  );
}
```


![](RackMultipart20200617-4-16na1r_html_2dda62513d22eb4e.gif)

# EXPOSED AND NEW PROPERTIES

## Exposed properties from BaseUI component

| Name | Type | Description |
| --- | --- | --- |
| aria-describedby | string | Sets the aria-describedby attribute. |
| aria-label | string | Sets the aria-label attribute. |
| aria-labelledby | string | Sets the aria-describedby attribute. |
| autoFocus | boolean | Defines if select element is focused on the first mount. |
| clearable | boolean | Defines if the select value can be cleared. If true a clear icon is rendered when a value is set. |
| creatable | boolean | Defines if new options can be created along with choosing existing options. |
| disabled | boolean | Defines if the control is disabled. |
| error | boolean | Defines if the control is in error state. |
| id | string | Sets the id attribute of the internal input element. Allows for usage with labels. |
| isLoading | boolean | Defines if the select is in a loading (async) state. |
| maxDropdownHeight | string | Sets max height of the dropdown list. |
| multi | boolean | Defines if multiple options can be selected. |
| noResultsMsg | react node | Message to be displayed if no options is found for a search query. |
| onBlur | function | Called the onBlur event triggers. |
| onChange | function | Change handler of the select to be called when a value is changed. |
| onClose | function | A function that is called when the dropdown closes. |
| onFocus | function | Called the onFocus event triggers. |
| onInputChange | function | Change handler of the search input. |
| onOpen | function | A function that is called when the dropdown opens. |
| options | array | Options to be displayed in the dropdown. If an option has a disabled prop value set to true it will be rendered as a disabled option in the dropdown. |
| placeholder | string | Sets the placeholder. |
| positive | boolean | Defines if the control is in positive state. |
| required | boolean | Defines if the select field is required to have a selection. |
| size | enum | Defines the size (scale) of dropdown menu items. See the Menu component API. |
| startOpen | boolean | If true, opens the dropdown when the select mounts. |
| value | array | A current selected value(s). If a selected value has a clearableValue prop set to true it will be rendered as a disabled selected option that can&#39;t be cleared. |

## New custom properties

| Name | Type | Description |
| --- | --- | --- |
| iconButton | string | Replacement for the search icon for **combo-box-search** preset |
| itemBefore | react node | Custom element at the beginning of the option in option list. This property can add elements depending on the option status (checked/no-checked). |
| itemAfter | react node | Custom element at the ending of the option in the options list. This property can add elements depending on the option status (checked/no-checked). |
| textMultiSummary | string | (NO FULLY TESTED) allows to add custom text for the summary of selected items in the preset: **multi-multiple-selectors** |
| preset | string | For selecting one of the presets above. It will setup the exposed and non-exposed properties. |
| createOptionMsg | string | For creatable option. Default message
- &quot;Create option: &quot; + {option.label}
 |

## New option schema for the new sub-component (IOption)

### Reserved attributes

| Name | Type | Description |
| --- | --- | --- |
|
| id | string | Key value of the option |
| label | string | Readable value of the option |
| disabled | boolean | Set if the option is disabled |
| before | react node | Custom element at the beginning of the option in option list. This property can add elements depending on option information. |
| after | react node | Custom element at the ending of the option in option list. This property can add elements depending on option information. |
| description | string | Caption text for options |
|

## Presets configurations

| Name | Main internal properties values |
| --- | --- |
| select |
- searchable={false}
- clearable={false}
- creatable={false}
 |
| Combo-box |
- searchable={true}
- backspaceRemoves={true}
- clearable={true}
- creatable={false}
- closeOnSelect={true}
- deleteRemoves={true}
- escapeClearsValue={true}
- openOnClick={false}
 |
| Combo-box-icon |
- type={TYPE.search}
- searchable={true}
- icon={iconButton || &quot;search&quot;}
- clearable={true}
 |
| Multi |
- searchable={false}
- clearable={false}
- multi={true}
- filterOutSelected={true}
- closeOnSelect={true}
 |
| Multi-summary |
- searchable={true}
- clearable={false}
- multi={true}
- filterOutSelected={false}
- closeOnSelect={false}
- placeholder=&quot;&quot;
- itemBefore={beforeOptions} =\&gt; show/hide a check icon on select
 |

_ **Variations are applicable to mostly every preset.** _

_ **Some incompatibilities may appear** _