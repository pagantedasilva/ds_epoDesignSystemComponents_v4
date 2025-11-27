# History Component Documentation

## Introduction

The History component is responsible for rendering a timeline of events, displaying actions taken within a certain context or system. This document outlines the available props and their usage to effectively integrate and customize the History component.

## Props

### 1. `historyEvents: HistoryEvents[]`

- Description: An array of history events to be displayed in the timeline.
- Type: `HistoryEvents[]`

### 2. `expanded: boolean`

- Description: Specifies whether the history timeline is expanded or collapsed.
- Type: `boolean`

### 3. `onToggle: () => void`

- Description: Callback function invoked when the expand/collapse toggle is clicked.
- Type: `() => void`

### 4. `accessTime: number`

- Description: Timestamp indicating the time of access for the history.
- Type: `number`

### 5. `historyTitle?: string`

- Description: Optional title for the history timeline.
- Type: `string | undefined`

### 6. `actionStatusDetails?: any`

- Description: Object containing action status details, such as labels and icons.
- Type: `any`
- Note: It receives the `TaskKeys` object for mapping task keys to labels and icons.

### 7. `customActionComponents?: CustomActionComponents`

- Description: Object defining custom action components to be rendered within the history timeline.
- Type: `CustomActionComponents`
- Example:
  ```javascript
  const customActionComponents = {
    ALLOCATE: <DivisionAllocation />,
    PROPOSE: <ProposeAllocation />,
    // Add more custom action components as needed
  };
  ```
- Note: Each key represents an action type, and the corresponding value is the React component to render.

### 8. `enhancedHistoryBody?: EnhancedHistoryBodyType`

- Description: Additional custom component to render inside the history timeline.
- Type: `EnhancedHistoryBodyType`
- Note: This prop allows for rendering a new component inside the 'Previous actions' body.

### 9. `isLoading: boolean`

- Description: Specifies whether the history timeline is currently loading.
- Type: `boolean`

### 10. `onSortOrder: (sortDirection: SortOrder) => void`

- Description: Callback function invoked when the sort order changes.
- Type: `(sortDirection: SortOrder) => void`

### 11. `sortOrderDirection: SortOrder`

- Description: The current sort order direction of the component's history.
- Type: `SortOrder`

### 12. `onExpandCollapseState?: (expand: ExpandCollapseState) => void`

- Description: Callback function invoked when the expand/collapse state changes.
- Type: `(expand: ExpandCollapseState) => void`

### 13. `expandCollapseState?: ExpandCollapseState`

- Description: The current expand/collapse state of the component's history.
- Type: `ExpandCollapseState`

### 14. `customRoleComponents?: CustomRoleComponents`

- Description: Object defining custom role components to be rendered within the previous allocation assignment. If no custom components provided, RoleIndicator and H4 with name information rendered.
- Type: `CustomRoleComponents`
- Example:
  ```javascript
  const customRoleComponents = {
    AUTOMATION: <RoleIndication />,
    CUSTOM: <div>CUSTOM</div>,
    // Add more custom action components as needed
  };
  ```
- Note: Each key represents an allocationRoleKey, and the corresponding value is the React component to render. The data provided to component as props needs to be added as roleAllocationData to entryList in historyEvents

## Integration Guidelines

To integrate the History component into your application effectively, follow these guidelines:

1. Ensure that all required props are provided to the History component for proper rendering.
2. Utilize the `customActionComponents` prop to define custom action components for specific action types.
3. Utilize the `customRoleComponents` prop to define custom components for assignment section in previous allocation for specific roleAllocation types.
4. If necessary, use the `enhancedHistoryBody` prop to render additional custom components inside the history timeline.
5. Handle the `onToggle` callback to manage the expand/collapse functionality of the history timeline.
6. Use the `onSortOrder` callback to manage the sorting functionality of the history timeline.
7. Handle the `onExpandCollapseState` callback to manage the expand/collapse state of the history timeline.
8. Customize the appearance and behavior of the History component according to your application's requirements.

## Conclusion

By following the guidelines outlined in this documentation, you can successfully integrate and customize the History component within your application, providing users with a comprehensive view of past actions and events.
