# Migration to v4

## Migration guide

One of the highlights of DSv4 is the update of PrimeReact components from v6 to v10. While this change brings new features and a lot of improvements, it also brings some changes for the DataTable component.

The first big change, is the removal of custom props no longer needed. These props were added by the DS to cover some specific features not available on older versions of PrimeReact. With this update, all of these features are already included by default to the DataTable component, thus no longer needed on the DS. See the [Prop updates](#prop-updates) section for more details on prop changes.

## Update highlights

In this section we will highlight some features that come with this update. It is important to note that we slimmed down our interference with the native component. To know all the things the table has to offer, it is highly encouraged to check [PrimeReact's official documentation](https://primereact.org/datatable/). 

### Virtual scroll
The previous version of PrimeReact used (v6), had a big issue with `VirtualScroll`, it was coupled with `LazyLoading` making it not available standalone. This was a blocker for some use cases with big preloaded sets of data. This is no longer the case for latest versions, as seen in [PrimeReact's documentation](https://primereact.org/datatable/#virtualscroll). Now you can use `virtualScrollerOptions` to configure it to your taste.

### Drag selection
When you have `selectionMode` enabled with `multiple`, you can allow the users to select by dragging the mouse as they would on folders by setting `dragSelection` to _true_. You can see an example of this in PrimeReact's [documentation](https://primereact.org/datatable/#multiple_rows_selection).

### Advanced filters
Now the component comes with more filtering options out of the box. Moreover, it also allows for further customization as seen in the [official documentation](https://primereact.org/datatable/#filter)

## Prop updates

|Name|Comment|
|----|-------|
| stripped | Property removed, use `stripedRows` instead |
| bordered | Property removed, use `showGridlines` instead  |
| verticalHeaderAlignment | Property removed, use available styling props and options (e.g. `headerStyle`, `bodyStyle`, ...) |
| verticalCellAligment | Property removed, use available styling props and options (e.g. `headerStyle`, `bodyStyle`, ...) |
| hideColumns | Property removed |
| fixedPaginator | Property removed |

> [!NOTE]
> Did we miss anything?  
> If you find any missing details or discrepancies in this document, we encourage you to reach out. Your feedback helps us keep our documentation accurate and reliable.
> 
> Do you have questions regarding the DataTable, the v4 update, or any other DS component? Join us in our weekly [open doors sessions](https://designsystem.internal.epo.org/resources-and-support/open-door-sessions)