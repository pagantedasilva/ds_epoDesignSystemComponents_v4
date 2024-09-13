# Overview

Certain overlay patterns with nested submenus overlays can be problematic to implement. This is an alternative based on a dedicated library only for overlays.

## Why this pattern?

There is at least one customization that the current ContextMenu and DropdownButton can not handle. That is customization on submenus/nested menus.

# Best practices

### When to use

In the existing submenus, when there is a large list of items with nested submenus, those submenus height can be limited with the following css attributes:

```bash
{
	maxHeight: "70vh",
	overflow: "scroll",
}
```

However there are issues with the automatic placement of the overlays on the nested submenus as they only grow down. When having several items in several submenus, it can push the UI down causing [an undesired effect and visual glitches](https://git.epo.org/ansera/modular-ansera-gui/pull/2630#issuecomment-602081).

(TODO: Add image)

![image.jpg](https://.../image.jpg)

## Why floating-ui library?

Appart from Vanilla JS, there are several alternatives to solve overlays on a lower or higher level.

Since the higher level overlays based on BaseWeb have limitations, we decided to implement a lower level library to allow edge cases customizations so we researched about how BaseWeb actually manages overlays.

BaseWeb uses under the hood a lower level library called [popper.js](https://popper.js.org/docs/v1/) v1.x, however this library has been deprecated by a [newer v2.x version](https://popper.js.org/docs/v2/) and then rebranded to [Floating UI](https://floating-ui.com/). So future versions of BaseWeb are likely to use Floating UI.

Floating UI provides a [React toolkit](https://floating-ui.com/docs/react) of several elements and interations that allows high customization and follows React patterns.

## What if there is not the overlay component I need

When is needed to implement an overlay with a high level of customization that current Design System components do not fit. Consider using Floating UI patterns, a good starting point is to check [official React examples](https://floating-ui.com/docs/react-examples)
