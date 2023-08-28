## Pain points

### SortableContext items maping

The items prop inside SortableContext require a single array of strings, if we inject it complex data, sortable animations won't work. [Here the same issue on GH](https://github.com/clauderic/dnd-kit/issues/183)

This solution will have bugs in animations:

```
<SortableContext items={items}>
```

Instead map the items to pass a **[string]**:

```
<SortableContext items={items[containerId]?.map(item => item.itemId)}>
```

### collisionDetectionStrategy

May be modified if we finally decide to have multiple nested dnd sortable items

## Future action points

-   [x] Implement a custom **children** via data argument
    -   [ ] POC to pass props to that children
-   [-] Refactor SASS to Styletron (Still some minor components left -> /Item/components)
-   [ ] Refactor dnd-kit icons to DS icons
-   [ ] Performance optimization, it can be achieved by two ways:
    -   [ ] Optimize all recursive arrays
    -   [ ] Work inside a flatten array [like this story](https://github.com/clauderic/dnd-kit/tree/master/stories/3%20-%20Examples/Tree)
-   [ ] Refactor data from **useState** to **useContext**
-   [ ] Add multiselect funcionalities [like in this PR](https://statics.teams.cdn.office.net/evergreen-assets/safelinks/1/atp-safelinks.html)

## Legacy data structure

A copy of the original data object reference:

```
{
	"A": [
		"A1",
		"A2",
		"A3",
		"A4",
		"A5"
	],
	"B": [
		"B1",
		"B2",
		"B3",
		"B4",
		"B5"
	],
	"C": [
		"C1",
		"C2",
		"C3",
		"C4",
		"C5"
	],
	"D": [
		"D1",
		"D2",
		"D3",
		"D4",
		"D5"
	]
}
```

## More code references

[Here](https://codesandbox.io/s/dnd-kit-nested-containers-kvdgn) is a simple example with nested dnd items inside rows and columns
