import React from "react"
import { useStyletron } from "../../../Themes";
import { Props } from "@storybook/addon-docs/blocks";

export const PlaceholderComponent = ({ className, number, children, info }: any) => {
    const [css] = useStyletron();
    return (
        <div
            className={`w-100 w100 my-m p-m border rounded border-dashed ${className} ${css({
                borderColor: info ? 'var(--epods--color-signal-info-border) !important' :'var(--epods--color-border) !important',
                backgroundColor: info ? 'var(--epods--color-signal-info-bg) !important' : 'var(--epods--color-bg-canvas) !important',
                color: info ? 'var(--epods--color-signal-info-text) !important' :'var(--epods--color-text-primary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxHeight: '100%'
            })}`}
        >
            <span className="text-bold">Placeholder{number ? ` ${number}:` : ':'} </span>
            <span className="text-regular">{children || 'add your custom content here'}</span>
        </div>
    );
};

export const playgroundStyles = `
.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span,
.docblock-argstable-body tr[title*="Hide"] td:first-child span {
    color: var(--epods--color-text-primary);
    text-transform: none;
    font-size: var(--epods--font-size-p);
    font-family: var(--epods--font-secondary-semibold);
    font-weight: 100;
    letter-spacing: 0;
}

.docblock-argstable-body tr[title*="Side"] td,
.docblock-argstable-body tr[title*="Hide"] td {
    background: var(--epods--color-bg-heading) !important;
    border-bottom: 1px solid var(--epods--color-border-light);
}
.docblock-argstable-body tr td {
    background: var(--epods--color-bg) !important;
    border-bottom: 1px solid var(--epods--color-border-light);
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
    background: var(--epods--color-bg-heading);
    border-bottom: 1px solid #d9d9d9;
}

/* button[title="Reset controls"] {
    border-radius: 4px;
    height: 30px;
    margin-top: -6px;
    background: white;
    color: var(--epods--color-bluegrey-500);
} */

thead.docblock-argstable-head tr th {
    color: var(--epods--color-text-primary) !important;
}

.os-content pre {
    margin-left: -6px;
} 
.os-content pre, .os-content pre span, .os-content pre span.token.punctuation {
    background: #3a444a !important;
    color: white;
} 

/* .os-content button {

    height: 30px;
    width: 30px;
    border-radius: 0;
    margin-top: 5px;
    margin-left: 0;

    color: #333;
} */

.docblock-source {
 margin-top: 0;
 margin-bottom: 0;
}

textarea[class*="css-"], 
input[class*="css-"], 
select[class*="css-"], 
select[class*="css-"] option, option {
    background: var(--epods--color-bg-input) !important;
    box-shadow: 0 0 0 1px var(--epods--color-bluegrey-300) inset !important;
    color: var(--epods--color-text-primary) !important;
    font-size: 15px !important;
    font-family: var(--epods--font-secondary) !important;
    padding-top: 4px;
padding-bottom: 6px;
  }

input[type="radio"] {
    width: 18px  !important;
    height: 18px !important;
}

/* label[title="Change to false"] {
    background: var(--epods--color-bg-primary);
}
label[title="Change to false"] , 
label[title="Change to true"] {
    height: 22px;
    width: 46px
  }

  input[type="checkbox"] + span + span:last-child {
    right: 0;
  }


input[type="checkbox"] + span,
input[type="checkbox"] + span + span {
    color: transparent !important;
    height: 20px;
    font-size: 0;
    border-radius: 50%;
    width: 20px;
    padding: 0 !important;
    position: absolute;
} */

table.docblock-argstable tbody *, 
table.docblock-argstable thead *, 
table.docblock-argstable tfooter *  {
    /*color: var(--epods--color-text-primary);*/
    font-size: 15px;
    font-family: var(--epods--font-secondary);
}


table.docblock-argstable thead th,
table.docblock-argstable tbody td {
    padding: 8px 16px !important;
}

.sbdocs #anchor--button--playground-lite .docs-story {
    background: var(--epods--color-bg-first-elevation) !important;
    transition: background-color 0s !important;
  }

.sbdocs.sbdocs-preview {
    margin-top: 0;
    margin-bottom: 21px;
}
.sbdocs.sbdocs-content {max-width: none;width: 100%; overflow-x: hidden;} 
.sbdocs.sbdocs-wrapper{padding: 0}  
#anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} 
.docstable:not(.fullArgs) table.docblock-argstable tr th:not(:first-child):not(:last-child), 
.docstable:not(.fullArgs) table.docblock-argstable tr td:not(:first-child):not(:last-child) { display: none }
`;