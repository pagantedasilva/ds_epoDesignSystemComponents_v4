import React from "react"
import { useStyletron } from "../../../Themes";

export const PlaceholderComponent = ({ className, number }: any) => {
    const [css] = useStyletron();
    return (
        <div
            className={`w-100 w100 my-m p-m border rounded border-dashed ${className} ${css({
                borderColor: 'var(--epods--color-border) !important',
                backgroundColor: 'var(--epods--color-bg-canvas) !important',
                color: 'var(--epods--color-text-primary)'
            })}`}
        >
            <span className="text-bold">Placeholder{number ? ` ${number}:` : ':'} </span>
            <span className="text-regular">add your custom content here</span>
        </div>
    );
};

export const playgroundStyles = `
.docblock-argstable-body tr[title*="Hide"] td:first-child span {
    color: #333333;
    text-transform: none;
    font-size: var(--epods--font-size-p);
    font-family: var(--epods--font-secondary-semibold);
    font-weight: 100;
    letter-spacing: 0;
}

.docblock-argstable-body tr[title*="Hide"] td {
    background: #f7f7f7 !important;
    border-bottom: 1px solid #d9d9d9;
}

.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span {
    font-weight: 100;
}

tbody.docblock-argstable-body {
    border-radius: 0 !important;
    box-shadow: 0 0 0 1px var(--epods--color-bluegrey-100) !important;
}

.sbdocs.sbdocs-preview {
    border: 1px solid var(--epods--color-bluegrey-100) !important;
    box-shadow: none;
    border-radius: 0;
}

.os-content {
    padding-left: 6px !important;
    background: #f7f7f7;
    border-bottom: 1px solid #d9d9d9;
}

button[title="Reset controls"] {
    border-radius: 4px;
    height: 30px;
    margin-top: -6px;
    background: white;
    color: var(--epods--color-bluegrey-500);
}

thead.docblock-argstable-head tr th {
    color: #333 !important;
}

.os-content pre {
    background: #333 !important;
    margin-left: -6px;
}
.os-content button {

    height: 30px;
    width: 30px;
    border-radius: 0;
    margin-top: 5px;
    margin-left: 0;

    color: #333;
}

.sbdocs.sbdocs-preview {
    margin-top: 0;
}
.sbdocs.sbdocs-content {max-width: none;width: 100%; overflow-x: hidden;} 
.sbdocs.sbdocs-wrapper{padding: 0}  
#anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} 
.docstable table.docblock-argstable tr th:not(:first-child):not(:last-child), 
.docstable table.docblock-argstable tr td:not(:first-child):not(:last-child) { display: none }
`;