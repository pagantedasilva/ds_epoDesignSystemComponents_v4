import '@polymer/polymer/lib/elements/custom-style.js';
import '@polymer/polymer/lib/elements/dom-module.js';
const $_documentContainer = document.createElement('template');

$_documentContainer.innerHTML = `
<custom-style>
    <style>
        html {
            /* Primary */
            --lumo-primary-color-50pct: rgba(5, 106, 230, 0.5);
            --lumo-primary-color-10pct: rgba(5, 106, 230, 0.1);
            --lumo-primary-color: hsl(213, 96%, 46%);
            --lumo-primary-text-color: rgb(6,106,227);

            /* Error */
            --lumo-error-text-color: rgb(190, 15, 5);
            --lumo-error-color-50pct: rgba(189, 14, 5, 0.5);
            --lumo-error-color-10pct: rgba(189, 14, 5, 0.1);
            --lumo-error-color: hsl(3, 95%, 38%);

             /* Shade */
            --lumo-shade-5pct: rgba(11, 13, 13, 0.05);
            --lumo-shade-10pct: rgba(11, 13, 13, 0.1);
            --lumo-shade-20pct: rgba(11, 13, 13, 0.2);
            --lumo-shade-30pct: rgba(11, 13, 13, 0.3);
            --lumo-shade-40pct: rgba(11, 13, 13, 0.4);
            --lumo-shade-50pct: rgba(11, 13, 13, 0.5);
            --lumo-shade-60pct: rgba(11, 13, 13, 0.6);
            --lumo-shade-70pct: rgba(11, 13, 13, 0.7);
            --lumo-shade-80pct: rgba(11, 13, 13, 0.8);
            --lumo-shade-90pct: rgba(11, 13, 13, 0.9);
            --lumo-shade: hsl(203, 21%, 17%);

             /* Success */
            --lumo-success-text-color: rgb(60, 142, 6);
            --lumo-success-color-50pct: rgba(60, 142, 6, 0.5);
            --lumo-success-color-10pct: rgba(60, 142, 6, 0.1);
            --lumo-success-color: hsl(96, 92%, 29%);

            /* Text */
            --lumo-header-text-color: hsl(203, 21%, 17%);
            --lumo-body-text-color: hsl(201, 21%, 17%);
            --lumo-secondary-text-color: #455C69;
            --lumo-tertiary-text-color: #455C69;
            --lumo-disabled-text-color: rgba(33, 43, 50, 0.3);
        }
        
        [theme~="dark"] {
        }

    </style>
</custom-style>`;

document.head.appendChild($_documentContainer.content);

/* Only needed for IE11 when you want to use the dark palette inside the light palette */
/*
  FIXME(polymer-modulizer): the above comments were extracted
  from HTML and may be out of place here. Review them and
  then delete this comment!
*/
;
