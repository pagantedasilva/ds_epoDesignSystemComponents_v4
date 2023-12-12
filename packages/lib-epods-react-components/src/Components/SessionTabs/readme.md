# Bugfixing

## Variable width bug trends to deform the tab size when dragging

When dragging an item with different sizes, the drag overlay was not allocating the right space for it. in order this is a bug [reported here](https://github.com/clauderic/dnd-kit/issues/44)

There is a build-in utility to fix the item style, make sure the **transform** value in the **style** object is `CSS.Translate.toString(transform)` and it is using the attribute **transform** from the hook **useSortable**

```

const { transform } = useSortable({
	id: item.id,
});

const style = {
	transform: CSS.Translate.toString(transform),
	transition,
	display: 'inline-flex',
};
```

## Fix jumping bug on drag to the right end of the tabs

When dragging a tab to the end and the layout starts jumping reported [in this ticket](https://git.epo.org/design-system/Components/issues/20)

This bug could be fixed by configuring the **dnd-kit** DndContext component props:

```
import { closestCorners } from '@dnd-kit/core';
import { restrictToParentElement } from '@dnd-kit/modifiers';

<DndContext
    ...otherPropsAndHandlers
    modifiers={[restrictToParentElement]}
    collisionDetection={pointerWithin}
>

```

-   ~~**closestCorners** is [recommended for sortable lists](https://docs.dndkit.com/presets/sortable#collision-detection-algorithm) and it avoids the jumping effect but the item still have a bug when dragged to the end because it is pushing its container~~

-   **pointerWithin** is used instead of **closestCorners** to avoid side effects bugs when dragging over small tabs at beggining or the end of the tabs lists

-   **restrictToParentElement** avoids pushing the item container above its limits on sortable lists

# Code references

https://codesandbox.io/s/test-dnd-kit-forked-rhsq9?file=/src/App.js:1701-1729

Other sandboxes from the author of dnd-kit
https://codesandbox.io/u/clauderic
