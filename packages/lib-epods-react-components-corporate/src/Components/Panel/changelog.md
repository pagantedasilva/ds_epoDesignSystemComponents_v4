# Changelog

## Added

-   **ShowMorePanel**: A new component to display truncated text with a "Show more" button or link.

    -   **Props**:

        -   `text`: The text content to be displayed in the panel.
        -   `maxChars`: The maximum number of characters to display before the text is truncated.
        -   `extraChars`: The number of additional characters to show when the "More" action is triggered. This is optional and defaults to 0 if not provided.
        -   `textStyles`: Additional styles to be applied to the text. This can include CSS properties as an object. It is optional and defaults to an empty object if not provided.
        -   `isButton`: Indicates whether the "More" / "Less" toggle should be rendered as a button. If true, it renders the toggle as a button element for better accessibility. This is optional and defaults to false if not provided.

    -   **Usage Example**:

        ```jsx
            <ShowMorePanel
                text="This is a very long text that we want to truncate with a ShowMoreButton component. The full text is only revealed when the button is clicked."
                maxChars={30},
                extraChars={30},
                isButton={false}
            />
        ```

-   **PanelAccordion**: A new component to display collapsible panels with an accordion-like behavior.

    -   **Props**: PanelProps & StatefulPanelProps

    -   **Usage Example**:

        ```jsx
        <PanelAccordion {...PanelProps} title="Accordion Title" headerBackground="var(--epods--panel-header-bg)">
            <PlaceholderComponent className="mt-0 mb-0" />
        </PanelAccordion>
        ```

-   **PanelHeadlines**: A new component for panels with a header and subtitle, incorporating a checkbox and expand/collapse functionality.

    -   **Props**: PanelProps & StatefulPanelProps

    -   **Usage Example**:

        ```jsx
        <PanelHeadlines
            {...PanelProps}
            header="Headline 3"
            subtitle="Short description text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
        >
            <PlaceholderComponent className="mt-0 mb-0" />
        </PanelHeadlines>
        ```

## Changed from Neutral

-   **StatefulPanel**: Now hides the shadow by default.
-   **Panel**: Now hides the shadow by default.
