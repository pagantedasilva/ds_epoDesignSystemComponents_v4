// globalStyles.tsx
const createGlobalStyle = require('styled-components').createGlobalStyle;
 
export const GlobalStyle = createGlobalStyle`
.p-component,
.p-component * {
	box-sizing: border-box;
	font-family: var(--epods--font-secondary);
	font-size: var(--epods--font-size-p);
	line-height: var(--epods--card-header-font-height);
}

.p-hidden {
	display: none;
}

.p-hidden-accessible {
	border: 0;
	clip: rect(0 0 0 0);
	height: 0.1rem;
	margin: -0.1rem;
	overflow: hidden;
	padding: 0;
	position: absolute;
	width: 0.1rem;
}

.p-hidden-accessible input,
.p-hidden-accessible select {
	transform: scale(0);
}

.p-reset {
	margin: 0;
	padding: 0;
	border: 0;
	outline: 0;
	text-decoration: none;
	font-size: 100%;
	list-style: none;
}

.p-disabled,
.p-disabled * {
	cursor: default !important;
}

.p-component-overlay {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
}

.p-overflow-hidden {
	overflow: hidden;
}

.p-unselectable-text {
	user-select: none;
}

input[type='button'],
input[type='submit'],
input[type='reset'],
input[type='file']::-webkit-file-upload-button,
button {
	border-radius: 0;
}

.p-link {
	text-align: left;
	background-color: transparent;
	margin: 0;
	padding: 0;
	border: none;
	cursor: pointer;
	user-select: none;
}

.p-sr-only {
	border: 0;
	clip: rect(0.1rem, 0.1rem, 0.1rem, 0.1rem);
	clip-path: inset(50%);
	height: 0.1rem;
	margin: -0.1rem;
	overflow: hidden;
	padding: 0;
	position: absolute;
	width: 0.1rem;
	word-wrap: normal !important;
}

.p-fluid .p-autocomplete {
	display: flex;
}

.p-fluid .p-autocomplete-dd .p-autocomplete-input {
	width: 1%;
}

.p-button {
	margin: 0;
	display: inline-flex;
	cursor: pointer;
	user-select: none;
	align-items: center;
	vertical-align: bottom;
	text-align: center;
	overflow: hidden;
	position: relative;
}

.p-button-label {
	flex: 1 1 auto;
}

.p-button-icon-right {
	order: 1;
}

.p-button:disabled {
	cursor: default;
}

.p-button-icon-only {
	justify-content: center;
}

.p-button-icon-only .p-button-label {
	visibility: hidden;
	width: 0;
	flex: 0 0 auto;
}

.p-button-vertical {
	flex-direction: column;
}

.p-button-icon-bottom {
	order: 2;
}

.p-buttonset .p-button {
	margin: 0;
}

.p-buttonset .p-button:not(:last-child) {
	border-right: 0 none;
}

.p-buttonset .p-button:not(:first-of-type):not(:last-of-type) {
	border-radius: 0;
}

.p-buttonset .p-button:first-of-type {
	border-top-right-radius: 0;
	border-bottom-right-radius: 0;
}

.p-buttonset .p-button:last-of-type {
	border-top-left-radius: 0;
	border-bottom-left-radius: 0;
}

.p-buttonset .p-button:focus {
	position: relative;
	z-index: 1;
}

/* Fluid */
.p-fluid .p-calendar {
	display: flex;
}

.p-fluid .p-calendar .p-inputtext {
	width: 1%;
}

.p-checkbox {
	display: inline-flex;
	cursor: pointer;
	user-select: none;
	vertical-align: bottom;
}

.p-checkbox-box {
	display: flex;
	justify-content: center;
	align-items: center;
}

.p-datascroller {
}

.p-datascroller .p-datascroller-header {
	text-align: center;
	padding: 0.5em 0.75em;
	border-bottom: 0 none;
}

.p-datascroller .p-datascroller-footer {
	text-align: center;
	padding: 0.25em 0.625em;
	border-top: 0px none;
}

.p-datascroller .p-datascroller-content {
	padding: 0.25em 0.625em;
}

.p-datascroller-inline .p-datascroller-content {
	overflow: auto;
}

.p-datascroller .p-datascroller-list {
	list-style-type: none;
	margin: 0;
	padding: 0;
}
.p-dataview-loading {
	position: relative;
	min-height: 4rem;
}

.p-dataview .p-dataview-loading-overlay {
	position: absolute;
	z-index: 1;
	display: flex;
	align-items: center;
	justify-content: center;
}

.p-datatable {
	position: relative;
}

.p-datatable table {
	border-collapse: collapse;
	width: 100%;
	table-layout: fixed;
}

.p-datatable .p-sortable-column {
	cursor: pointer;
	user-select: none;
}

.p-datatable .p-sortable-column .p-column-title,
.p-datatable .p-sortable-column .p-sortable-column-icon,
.p-datatable .p-sortable-column .p-sortable-column-badge {
	vertical-align: middle;
}

.p-datatable .p-sortable-column .p-sortable-column-badge {
	display: inline-flex;
	align-items: center;
	justify-content: center;
}

.p-datatable-auto-layout > .p-datatable-wrapper {
	overflow-x: auto;
}

.p-datatable-auto-layout > .p-datatable-wrapper > table {
	table-layout: auto;
}

.p-datatable-hoverable-rows .p-selectable-row {
	cursor: pointer;
}

/* Scrollable */
.p-datatable-scrollable-wrapper {
	position: relative;
}

.p-datatable-scrollable-header,
.p-datatable-scrollable-footer {
	overflow: hidden;
}

.p-datatable-scrollable-body {
	overflow: auto;
	position: relative;
}

.p-datatable-scrollable-body > table > .p-datatable-tbody > tr:first-child > td {
	border-top: 0 none;
}

.p-datatable-virtual-table {
	position: absolute;
}

/* Frozen Columns */
.p-datatable-frozen-view .p-datatable-scrollable-body {
	overflow: hidden;
}

.p-datatable-frozen-view > .p-datatable-scrollable-body > table > .p-datatable-tbody > tr > td:last-child {
	border-right: 0 none;
}

.p-datatable-unfrozen-view {
	position: absolute;
	top: 0;
}

/* Flex Scrollable */
.p-datatable-flex-scrollable {
	display: flex;
	flex-direction: column;
	flex: 1;
	height: 100%;
}

.p-datatable-flex-scrollable .p-datatable-scrollable-wrapper,
.p-datatable-flex-scrollable .p-datatable-scrollable-view {
	display: flex;
	flex-direction: column;
	flex: 1;
	height: 100%;
}

.p-datatable-flex-scrollable .p-datatable-scrollable-body {
	flex: 1;
}

/* Resizable */
.p-datatable-resizable > .p-datatable-wrapper {
	overflow-x: auto;
}

.p-datatable-resizable .p-datatable-thead > tr > th,
.p-datatable-resizable .p-datatable-tfoot > tr > td,
.p-datatable-resizable .p-datatable-tbody > tr > td {
	overflow: hidden;
}

.p-datatable-resizable .p-resizable-column {
	background-clip: padding-box;
	position: relative;
}

.p-datatable-resizable-fit .p-resizable-column:last-child .p-column-resizer {
	display: none;
}

.p-datatable .p-column-resizer {
	display: block;
	position: absolute !important;
	top: 0;
	right: 0;
	margin: 0;
	width: 0.5rem;
	height: 100%;
	padding: 0px;
	cursor: col-resize;
	border: 0.1rem solid transparent;
}

.p-datatable .p-column-resizer-helper {
	width: 0.1rem;
	position: absolute;
	z-index: 10;
	display: none;
}

.p-datatable .p-row-editor-init,
.p-datatable .p-row-editor-save,
.p-datatable .p-row-editor-cancel {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
	position: relative;
}

/* Expand */
.p-datatable .p-row-toggler {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
	position: relative;
}

/* Reorder */
.p-datatable-reorder-indicator-up,
.p-datatable-reorder-indicator-down {
	position: absolute;
	display: none;
}

/* Loader */
.p-datatable .p-datatable-loading-overlay {
	position: absolute;
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 1;
}

.p-dropdown {
	display: inline-flex;
	cursor: pointer;
	position: relative;
	user-select: none;
}

.p-dropdown-clear-icon {
	position: absolute;
	top: 50%;
	margin-top: -0.5rem;
}

.p-dropdown-trigger {
	display: flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
}

.p-dropdown-label {
	display: block;
	white-space: nowrap;
	overflow: hidden;
	flex: 1 1 auto;
	width: 1%;
	text-overflow: ellipsis;
	cursor: pointer;
}

.p-dropdown-label-empty {
	overflow: hidden;
	visibility: hidden;
}

input.p-dropdown-label {
	cursor: default;
}

.p-dropdown .p-dropdown-panel {
	min-width: 100%;
}

.p-dropdown-panel {
	position: absolute;
}

.p-dropdown-items-wrapper {
	overflow: auto;
}

.p-dropdown-item {
	cursor: pointer;
	font-weight: normal;
	white-space: nowrap;
	position: relative;
	overflow: hidden;
}

.p-dropdown-items {
	margin: 0;
	padding: 0;
	list-style-type: none;
}

.p-dropdown-filter {
	width: 100%;
}

.p-dropdown-filter-container {
	position: relative;
}

.p-dropdown-filter-icon {
	position: absolute;
	top: 50%;
	margin-top: -0.5rem;
}

.p-fluid .p-dropdown {
	display: flex;
}

.p-fluid .p-dropdown .p-dropdown-label {
	width: 1%;
}

.p-fileupload-content {
	position: relative;
}

.p-fileupload-row {
	display: flex;
	align-items: center;
}

.p-fileupload-row > div {
	flex: 1 1 auto;
	width: 25%;
}

.p-fileupload-row > div:last-child {
	text-align: right;
}

.p-fileupload-content .p-progressbar {
	width: 100%;
	position: absolute;
	top: 0;
	left: 0;
}

.p-button.p-fileupload-choose {
	position: relative;
	overflow: hidden;
}

.p-button.p-fileupload-choose input[type='file'] {
	display: none;
}

.p-fileupload-choose.p-fileupload-choose-selected input[type='file'] {
	display: none;
}

.p-fluid .p-fileupload .p-button {
	width: auto;
}

/* Keyboard Support */
.p-items-hidden .p-galleria-thumbnail-item {
	visibility: hidden;
}

.p-items-hidden .p-galleria-thumbnail-item.p-galleria-thumbnail-item-active {
	visibility: visible;
}

.p-inplace .p-inplace-display {
	display: inline;
	cursor: pointer;
}

.p-inplace .p-inplace-content {
	display: inline;
}

.p-fluid .p-inplace.p-inplace-closable .p-inplace-content {
	display: flex;
}

.p-fluid .p-inplace.p-inplace-closable .p-inplace-content > .p-inputtext {
	flex: 1 1 auto;
	width: 1%;
}

.p-inputnumber {
	display: inline-flex;
}

.p-inputnumber-button {
	display: flex;
	align-items: center;
	justify-content: center;
	flex: 0 0 auto;
}

.p-inputnumber-buttons-stacked .p-button.p-inputnumber-button .p-button-label,
.p-inputnumber-buttons-horizontal .p-button.p-inputnumber-button .p-button-label {
	display: none;
}

.p-inputnumber-buttons-stacked .p-button.p-inputnumber-button-up {
	border-top-left-radius: 0;
	border-bottom-left-radius: 0;
	border-bottom-right-radius: 0;
	padding: 0;
}

.p-inputnumber-buttons-stacked .p-inputnumber-input {
	border-top-right-radius: 0;
	border-bottom-right-radius: 0;
}

.p-inputnumber-buttons-stacked .p-button.p-inputnumber-button-down {
	border-top-left-radius: 0;
	border-top-right-radius: 0;
	border-bottom-left-radius: 0;
	padding: 0;
}

.p-inputnumber-buttons-stacked .p-inputnumber-button-group {
	display: flex;
	flex-direction: column;
}

.p-inputnumber-buttons-stacked .p-inputnumber-button-group .p-button.p-inputnumber-button {
	flex: 1 1 auto;
}

.p-inputnumber-buttons-horizontal .p-button.p-inputnumber-button-up {
	order: 3;
	border-top-left-radius: 0;
	border-bottom-left-radius: 0;
}

.p-inputnumber-buttons-horizontal .p-inputnumber-input {
	order: 2;
	border-radius: 0;
}

.p-inputnumber-buttons-horizontal .p-button.p-inputnumber-button-down {
	order: 1;
	border-top-right-radius: 0;
	border-bottom-right-radius: 0;
}

.p-inputnumber-buttons-vertical {
	flex-direction: column;
}

.p-inputnumber-buttons-vertical .p-button.p-inputnumber-button-up {
	order: 1;
	border-bottom-left-radius: 0;
	border-bottom-right-radius: 0;
	width: 100%;
}

.p-inputnumber-buttons-vertical .p-inputnumber-input {
	order: 2;
	border-radius: 0;
	text-align: center;
}

.p-inputnumber-buttons-vertical .p-button.p-inputnumber-button-down {
	order: 3;
	border-top-left-radius: 0;
	border-top-right-radius: 0;
	width: 100%;
}

.p-inputnumber-input {
	flex: 1 1 auto;
}

.p-fluid .p-inputnumber {
	width: 100%;
}

.p-fluid .p-inputnumber .p-inputnumber-input {
	width: 1%;
}

.p-fluid .p-inputnumber-buttons-vertical .p-inputnumber-input {
	width: 100%;
}

.p-inputswitch {
	position: relative;
	display: inline-block;
}

.p-inputswitch-slider {
	position: absolute;
	cursor: pointer;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
}

.p-inputswitch-slider:before {
	position: absolute;
	content: '';
	top: 50%;
}

.p-inputtext {
	margin: 0;
}

.p-fluid .p-inputtext {
	width: 100%;
}

/* InputGroup */
.p-inputgroup {
	display: flex;
	align-items: stretch;
	width: 100%;
}

.p-inputgroup-addon {
	display: flex;
	align-items: center;
	justify-content: center;
}

.p-inputgroup .p-float-label {
	display: flex;
	align-items: stretch;
	width: 100%;
}

.p-inputgroup .p-inputtext,
.p-fluid .p-inputgroup .p-inputtext,
.p-inputgroup .p-inputwrapper,
.p-fluid .p-inputgroup .p-input {
	flex: 1 1 auto;
	width: 1%;
}

.p-input-icon-left,
.p-input-icon-right {
	position: relative;
	display: inline-block;
}

.p-input-icon-left > i,
.p-input-icon-right > i {
	position: absolute;
	top: 50%;
	margin-top: -0.5rem;
}

.p-fluid .p-input-icon-left,
.p-fluid .p-input-icon-right {
	display: block;
	width: 100%;
}

.p-inputtextarea-resizable {
	overflow: hidden;
	resize: none;
}

.p-fluid .p-inputtextarea {
	width: 100%;
}

.p-listbox-list-wrapper {
	overflow: auto;
}

.p-listbox-list {
	list-style-type: none;
	margin: 0;
	padding: 0;
}

.p-listbox-item {
	cursor: pointer;
	position: relative;
	overflow: hidden;
}

.p-listbox-filter-container {
	position: relative;
}

.p-listbox-filter-icon {
	position: absolute;
	top: 50%;
	margin-top: -0.5rem;
}

.p-listbox-filter {
	width: 100%;
}

.p-inline-message {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	vertical-align: top;
}

.p-inline-message-icon-only .p-inline-message-text {
	visibility: hidden;
	width: 0;
}

.p-fluid .p-inline-message {
	display: flex;
}

.p-message-wrapper {
	display: flex;
	align-items: center;
}

.p-message-close {
	display: flex;
	align-items: center;
	justify-content: center;
}

.p-message-close.p-link {
	margin-left: auto;
	overflow: hidden;
	position: relative;
}

.p-message-enter {
	opacity: 0;
}

.p-message-enter-active {
	opacity: 1;
	transition: opacity 0.3s;
}

.p-message-exit {
	opacity: 1;
	max-height: 1000px;
}

.p-message-exit-active {
	opacity: 0;
	max-height: 0;
	margin: 0;
	overflow: hidden;
	transition: max-height 0.3s cubic-bezier(0, 1, 0, 1), opacity 0.3s, margin 0.3s;
}

.p-message-exit-active .p-message-close {
	display: none;
}

.p-paginator {
	display: flex;
	align-items: center;
	justify-content: center;
	flex-wrap: wrap;
}

.p-paginator-left-content {
	margin-right: auto;
}

.p-paginator-right-content {
	margin-left: auto;
}

.p-paginator-page,
.p-paginator-next,
.p-paginator-last,
.p-paginator-first,
.p-paginator-prev,
.p-paginator-current {
	cursor: pointer;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	line-height: 1;
	user-select: none;
	overflow: hidden;
	position: relative;
}

.p-paginator-element:focus {
	z-index: 1;
	position: relative;
}

.p-progressbar {
	position: relative;
	overflow: hidden;
}

.p-progressbar-determinate .p-progressbar-value {
	height: 100%;
	width: 0%;
	position: absolute;
	display: none;
	border: 0 none;
}

.p-progressbar-determinate .p-progressbar-value-animate {
	transition: width 1s ease-in-out;
}

.p-progressbar-determinate .p-progressbar-label {
	text-align: center;
	height: 100%;
	width: 100%;
	position: absolute;
	font-weight: bold;
}

.p-progressbar-indeterminate .p-progressbar-value::before {
	content: '';
	position: absolute;
	background-color: inherit;
	top: 0;
	left: 0;
	bottom: 0;
	will-change: left, right;
	-webkit-animation: p-progressbar-indeterminate-anim 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
	animation: p-progressbar-indeterminate-anim 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
}

.p-progressbar-indeterminate .p-progressbar-value::after {
	content: '';
	position: absolute;
	background-color: inherit;
	top: 0;
	left: 0;
	bottom: 0;
	will-change: left, right;
	-webkit-animation: p-progressbar-indeterminate-anim-short 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
	animation: p-progressbar-indeterminate-anim-short 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
	-webkit-animation-delay: 1.15s;
	animation-delay: 1.15s;
}

@-webkit-keyframes p-progressbar-indeterminate-anim {
	0% {
		left: -35%;
		right: 100%;
	}
	60% {
		left: 100%;
		right: -90%;
	}
	100% {
		left: 100%;
		right: -90%;
	}
}
@keyframes p-progressbar-indeterminate-anim {
	0% {
		left: -35%;
		right: 100%;
	}
	60% {
		left: 100%;
		right: -90%;
	}
	100% {
		left: 100%;
		right: -90%;
	}
}

@-webkit-keyframes p-progressbar-indeterminate-anim-short {
	0% {
		left: -200%;
		right: 100%;
	}
	60% {
		left: 107%;
		right: -8%;
	}
	100% {
		left: 107%;
		right: -8%;
	}
}
@keyframes p-progressbar-indeterminate-anim-short {
	0% {
		left: -200%;
		right: 100%;
	}
	60% {
		left: 107%;
		right: -8%;
	}
	100% {
		left: 107%;
		right: -8%;
	}
}

.p-progress-spinner {
	position: relative;
	margin: 0 auto;
	width: 10rem;
	height: 10rem;
	display: inline-block;
}

.p-progress-spinner::before {
	content: '';
	display: block;
	padding-top: 100%;
}

.p-progress-spinner-svg {
	animation: p-progress-spinner-rotate 2s linear infinite;
	height: 100%;
	transform-origin: center center;
	width: 100%;
	position: absolute;
	top: 0;
	bottom: 0;
	left: 0;
	right: 0;
	margin: auto;
}

.p-progress-spinner-circle {
	stroke-dasharray: 89, 200;
	stroke-dashoffset: 0;
	stroke: #d62d20;
	animation: p-progress-spinner-dash 1.5s ease-in-out infinite, p-progress-spinner-color 6s ease-in-out infinite;
	stroke-linecap: round;
}

@keyframes p-progress-spinner-rotate {
	100% {
		transform: rotate(360deg);
	}
}

@keyframes p-progress-spinner-dash {
	0% {
		stroke-dasharray: 1, 200;
		stroke-dashoffset: 0;
	}
	50% {
		stroke-dasharray: 89, 200;
		stroke-dashoffset: -3.5rem;
	}
	100% {
		stroke-dasharray: 89, 200;
		stroke-dashoffset: -124px;
	}
}

@keyframes p-progress-spinner-color {
	100%,
	0% {
		stroke: #d62d20;
	}
	40% {
		stroke: #0057e7;
	}
	66% {
		stroke: #008744;
	}
	80%,
	90% {
		stroke: #ffa700;
	}
}

.p-radiobutton {
	display: inline-flex;
	cursor: pointer;
	user-select: none;
	vertical-align: bottom;
}

.p-radiobutton-box {
	display: flex;
	justify-content: center;
	align-items: center;
}

.p-radiobutton-icon {
	-webkit-backface-visibility: hidden;
	backface-visibility: hidden;
	transform: translateZ(0) scale(0.1);
	border-radius: 50%;
	visibility: hidden;
}

.p-radiobutton-box.p-highlight .p-radiobutton-icon {
	transform: translateZ(0) scale(1, 1);
	visibility: visible;
}

.p-scrollpanel-wrapper {
	overflow: hidden;
	width: 100%;
	height: 100%;
	position: relative;
	z-index: 1;
	float: left;
}

.p-scrollpanel-content {
	height: calc(100% + 1.8rem);
	width: calc(100% + 1.8rem);
	padding: 0 1.8rem 1.8rem 0;
	position: relative;
	overflow: auto;
	box-sizing: border-box;
}

.p-scrollpanel-bar {
	position: relative;
	background: #c1c1c1;
	border-radius: 0.3rem;
	z-index: 2;
	cursor: pointer;
	opacity: 0;
	transition: opacity 0.25s linear;
}

.p-scrollpanel-bar-y {
	width: 0.9rem;
	top: 0;
}

.p-scrollpanel-bar-x {
	height: 0.9rem;
	bottom: 0;
}

.p-scrollpanel-hidden {
	visibility: hidden;
}

.p-scrollpanel:hover .p-scrollpanel-bar,
.p-scrollpanel:active .p-scrollpanel-bar {
	opacity: 1;
}

.p-splitbutton {
	display: inline-flex;
	position: relative;
}

.p-splitbutton .p-splitbutton-defaultbutton {
	flex: 1 1 auto;
	border-top-right-radius: 0;
	border-bottom-right-radius: 0;
	border-right: 0 none;
}

.p-splitbutton-menubutton {
	display: flex;
	align-items: center;
	justify-content: center;
	border-top-left-radius: 0;
	border-bottom-left-radius: 0;
}

.p-splitbutton .p-menu {
	min-width: 100%;
}

.p-fluid .p-splitbutton {
	display: flex;
}

.p-toast {
	position: fixed;
	width: 25rem;
}

.p-toast-message-content {
	display: flex;
	align-items: flex-start;
}

.p-toast-message-text {
	flex: 1 1 auto;
}

.p-toast-top-right {
	top: 2rem;
	right: 2rem;
}

.p-toast-top-left {
	top: 2rem;
	left: 2rem;
}

.p-toast-bottom-left {
	bottom: 2rem;
	left: 2rem;
}

.p-toast-bottom-right {
	bottom: 2rem;
	right: 2rem;
}

.p-toast-top-center {
	top: 2rem;
	left: 50%;
	margin-left: -10em;
}

.p-toast-bottom-center {
	bottom: 2rem;
	left: 50%;
	margin-left: -10em;
}

.p-toast-center {
	left: 50%;
	top: 50%;
	min-width: 20vw;
	transform: translate(-50%, -50%);
}

.p-toast-icon-close {
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
	position: relative;
}

.p-toast-icon-close.p-link {
	cursor: pointer;
}

/* Animations */
.p-toast-message-enter {
	opacity: 0;
	transform: translateY(50%);
}

.p-toast-message-enter-active {
	opacity: 1;
	transform: translateY(0);
	transition: transform 0.3s, opacity 0.3s;
}

.p-toast-message-enter-done {
	transform: none;
}

.p-toast-message-exit {
	opacity: 1;
	max-height: 1000px;
}

.p-toast-message-exit-active {
	opacity: 0;
	max-height: 0;
	margin-bottom: 0;
	overflow: hidden;
	transition: max-height 0.45s cubic-bezier(0, 1, 0, 1), opacity 0.3s, margin-bottom 0.3s;
}

.p-tree-container {
	margin: 0;
	padding: 0;
	list-style-type: none;
	overflow: auto;
}

.p-treenode-children {
	margin: 0;
	padding: 0;
	list-style-type: none;
}

.p-treenode-selectable {
	cursor: pointer;
	user-select: none;
}

.p-tree-toggler {
	cursor: pointer;
	user-select: none;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
	position: relative;
}

.p-treenode-leaf > .p-treenode-content .p-tree-toggler {
	visibility: hidden;
}

.p-treenode-content {
	display: flex;
	align-items: center;
}

.p-tree-filter {
	width: 100%;
}

.p-tree-filter-container {
	position: relative;
	display: block;
	width: 100%;
}

.p-tree-filter-icon {
	position: absolute;
	top: 50%;
	margin-top: -0.5rem;
}

.p-tree-loading {
	position: relative;
	min-height: 4rem;
}

.p-tree .p-tree-loading-overlay {
	position: absolute;
	z-index: 1;
	display: flex;
	align-items: center;
	justify-content: center;
}

.p-treetable {
	position: relative;
}

.p-treetable table {
	border-collapse: collapse;
	width: 100%;
	table-layout: fixed;
}

.p-treetable .p-sortable-column {
	cursor: pointer;
	user-select: none;
}

.p-treetable-auto-layout > .p-treetable-wrapper {
	overflow-x: auto;
}

.p-treetable-auto-layout > .p-treetable-wrapper > table {
	table-layout: auto;
}

.p-treetable-hoverable-rows .p-treetable-tbody > tr {
	cursor: pointer;
}

.p-treetable-toggler {
	cursor: pointer;
	user-select: none;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	vertical-align: middle;
	overflow: hidden;
	position: relative;
}

.p-treetable-toggler + .p-checkbox {
	vertical-align: middle;
}

.p-treetable-toggler + .p-checkbox + span {
	vertical-align: middle;
}

/* Resizable */
.p-treetable-resizable > .p-treetable-wrapper {
	overflow-x: auto;
}

.p-treetable-resizable .p-treetable-thead > tr > th,
.p-treetable-resizable .p-treetable-tfoot > tr > td,
.p-treetable-resizable .p-treetable-tbody > tr > td {
	overflow: hidden;
}

.p-treetable-resizable .p-resizable-column {
	background-clip: padding-box;
	position: relative;
}

.p-treetable-resizable-fit .p-resizable-column:last-child .p-column-resizer {
	display: none;
}

.p-treetable .p-column-resizer {
	display: block;
	position: absolute !important;
	top: 0;
	right: 0;
	margin: 0;
	width: 0.5rem;
	height: 100%;
	padding: 0px;
	cursor: col-resize;
	border: 0.1rem solid transparent;
}

.p-treetable .p-column-resizer-helper {
	width: 0.1rem;
	position: absolute;
	z-index: 10;
	display: none;
}

/* Scrollable */
.p-treetable-scrollable-wrapper {
	position: relative;
}
.p-treetable-scrollable-header,
.p-treetable-scrollable-footer {
	overflow: hidden;
	border: 0 none;
}

.p-treetable-scrollable-body {
	overflow: auto;
	position: relative;
}

.p-treetable-virtual-table {
	position: absolute;
}

/* Frozen Columns */
.p-treetable-frozen-view .p-treetable-scrollable-body {
	overflow: hidden;
}

.p-treetable-unfrozen-view {
	position: absolute;
	top: 0px;
	left: 0px;
}

/* Reorder */
.p-treetable-reorder-indicator-up,
.p-treetable-reorder-indicator-down {
	position: absolute;
	display: none;
}

/* Loader */
.p-treetable .p-treetable-loading-overlay {
	position: absolute;
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 1;
}


























@charset "UTF-8";
:root {
	--surface-a: #ffffff;
	--surface-b: #f8f9fa;
	--surface-c: #e9ecef;
	--surface-d: #dee2e6;
	--surface-e: #ffffff;
	--surface-f: #ffffff;
	--text-color: #495057;
	--text-color-secondary: #6c757d;
	--primary-color: #2196f3;
	--primary-color-text: #ffffff;
	--font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif, Apple Color Emoji,
		Segoe UI Emoji, Segoe UI Symbol;
}

* {
	box-sizing: border-box;
}

.p-component {
	font-family: var(--epods--font-secondary);
	font-size: var(--epods--font-size-p);
	line-height: var(--epods--card-header-font-height);
	font-weight: 100;
}

.p-component-overlay {
	background-color: rgba(0, 0, 0, 0.4);
	transition-duration: 0.2s;
}

.p-disabled,
.p-component:disabled {
	opacity: 0.6;
}

.p-checkbox {
	width: 2rem;
	height: 2rem;
}
.p-checkbox .p-checkbox-box {
	border: 0.2rem solid #ced4da;
	background: #ffffff;
	width: 2rem;
	height: 2rem;
	color: #495057;
	border-radius: 0.3rem;
	transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
}
.p-checkbox .p-checkbox-box .p-checkbox-icon {
	transition-duration: 0.2s;
	color: #ffffff;
	font-size: 1.4rem;
}
.p-checkbox .p-checkbox-box.p-highlight {
	border-color: #2196f3;
	background: #2196f3;
}
.p-checkbox .p-checkbox-box.p-highlight:not(.p-disabled):hover {
	border-color: #0b7ad1;
	background: #0b7ad1;
	color: #ffffff;
}
.p-checkbox:not(.p-checkbox-disabled) .p-checkbox-box:hover {
	border-color: #2196f3;
}
.p-checkbox:not(.p-checkbox-disabled) .p-checkbox-box.p-focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
	border-color: #2196f3;
}
.p-checkbox:not(.p-checkbox-disabled) .p-checkbox-box.p-highlight:hover {
	border-color: #0b7ad1;
	background: #0b7ad1;
	color: #ffffff;
}
.p-checkbox.p-error > .p-checkbox-box,
.p-checkbox.p-invalid > .p-checkbox-box {
	border-color: #f44336;
}

.p-input-filled .p-checkbox .p-checkbox-box {
	background-color: #f8f9fa;
}
.p-input-filled .p-checkbox .p-checkbox-box.p-highlight {
	background: #2196f3;
}
.p-input-filled .p-checkbox:not(.p-checkbox-disabled) .p-checkbox-box:hover {
	background-color: #f8f9fa;
}
.p-input-filled .p-checkbox:not(.p-checkbox-disabled) .p-checkbox-box.p-highlight:hover {
	background: #0b7ad1;
}

.p-dropdown {
	background: #ffffff;
	border: 0.1rem solid #ced4da;
	transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
	border-radius: 0.3rem;
}
.p-dropdown:not(.p-disabled):hover {
	border-color: #2196f3;
}
.p-dropdown:not(.p-disabled).p-focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
	border-color: #2196f3;
}
.p-dropdown.p-dropdown-clearable .p-dropdown-label {
	padding-right: 1.5rem;
}
.p-dropdown .p-dropdown-label {
	background: transparent;
	border: 0 none;
}
.p-dropdown .p-dropdown-label.p-placeholder {
	color: #6c757d;
}
.p-dropdown .p-dropdown-label:enabled:focus {
	outline: 0 none;
	box-shadow: none;
}
.p-dropdown .p-dropdown-trigger {
	background: transparent;
	color: #6c757d;
	width: 2.357rem;
	border-top-right-radius: 0.3rem;
	border-bottom-right-radius: 0.3rem;
}
.p-dropdown .p-dropdown-clear-icon {
	color: #6c757d;
	right: 2.357rem;
}
.p-dropdown.p-error,
.p-dropdown.p-invalid {
	border-color: #f44336;
}

.p-dropdown-panel {
	background: #ffffff;
	color: #495057;
	border: 0 none;
	border-radius: 0.3rem;
	box-shadow: 0 0.2rem 0.4rem -0.1rem rgba(0, 0, 0, 0.2), 0 0.4rem 0.5rem 0 rgba(0, 0, 0, 0.14),
		0 0.1rem 10px 0 rgba(0, 0, 0, 0.12);
}
.p-dropdown-panel .p-dropdown-header {
	padding: 0.5rem 1rem;
	border-bottom: 0 none;
	color: #495057;
	background: #f8f9fa;
	margin: 0;
	border-top-right-radius: 0.3rem;
	border-top-left-radius: 0.3rem;
}
.p-dropdown-panel .p-dropdown-header .p-dropdown-filter {
	padding-right: 1.5rem;
}
.p-dropdown-panel .p-dropdown-header .p-dropdown-filter-icon {
	right: 0.5rem;
	color: #6c757d;
}
.p-dropdown-panel .p-dropdown-items {
	padding: 0.5rem 0;
}
.p-dropdown-panel .p-dropdown-items .p-dropdown-item {
	margin: 0;
	padding: 0.5rem 1rem;
	border: 0 none;
	color: #495057;
	background: transparent;
	transition: box-shadow 0.2s;
	border-radius: 0;
}
.p-dropdown-panel .p-dropdown-items .p-dropdown-item.p-highlight {
	color: #495057;
	background: #e3f2fd;
}
.p-dropdown-panel .p-dropdown-items .p-dropdown-item:not(.p-highlight):not(.p-disabled):hover {
	color: #495057;
	background: #e9ecef;
}
.p-dropdown-panel .p-dropdown-items .p-dropdown-empty-message {
	padding: 0.5rem 1rem;
	color: #495057;
	background: transparent;
}

.p-input-filled .p-dropdown {
	background: #f8f9fa;
}
.p-input-filled .p-dropdown:not(.p-disabled):hover {
	background-color: #f8f9fa;
}
.p-input-filled .p-dropdown:not(.p-disabled).p-focus {
	background-color: #ffffff;
}

.p-inputnumber.p-error > .p-inputtext,
.p-inputnumber.p-invalid > .p-inputtext {
	border-color: #f44336;
}

.p-inputtext {
	font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif,
		'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
	font-size: 1rem;
	color: #495057;
	background: #ffffff;
	padding: 0.5rem 0.5rem;
	border: 0.1rem solid #ced4da;
	transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
	appearance: none;
	border-radius: 0.3rem;
}
.p-inputtext:enabled:hover {
	border-color: #2196f3;
}
.p-inputtext:enabled:focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
	border-color: #2196f3;
}
.p-inputtext.p-error,
.p-inputtext.p-invalid {
	border-color: #f44336;
}
.p-inputtext.p-inputtext-sm {
	font-size: 0.875rem;
	padding: 0.4375rem 0.4375rem;
}
.p-inputtext.p-inputtext-lg {
	font-size: 1.25rem;
	padding: 0.625rem 0.625rem;
}

.p-float-label > label {
	left: 0.5rem;
	color: #6c757d;
	transition-duration: 0.2s;
}

.p-input-icon-left > i:first-of-type {
	left: 0.5rem;
	color: #6c757d;
}

.p-input-icon-left > .p-inputtext {
	padding-left: 2rem;
}

.p-input-icon-right > i:last-of-type {
	right: 0.5rem;
	color: #6c757d;
}

.p-input-icon-right > .p-inputtext {
	padding-right: 2rem;
}

::-webkit-input-placeholder {
	color: #6c757d;
}

:-moz-placeholder {
	color: #6c757d;
}

::-moz-placeholder {
	color: #6c757d;
}

:-ms-input-placeholder {
	color: #6c757d;
}

.p-input-filled .p-inputtext {
	background-color: #f8f9fa;
}
.p-input-filled .p-inputtext:enabled:hover {
	background-color: #f8f9fa;
}
.p-input-filled .p-inputtext:enabled:focus {
	background-color: #ffffff;
}

.p-inputtext-sm .p-inputtext {
	font-size: 0.875rem;
	padding: 0.4375rem 0.4375rem;
}

.p-inputtext-lg .p-inputtext {
	font-size: 1.25rem;
	padding: 0.625rem 0.625rem;
}

.p-input-filled .p-multiselect {
	background: #f8f9fa;
}
.p-input-filled .p-multiselect:not(.p-disabled):hover {
	background-color: #f8f9fa;
}
.p-input-filled .p-multiselect:not(.p-disabled).p-focus {
	background-color: #ffffff;
}

.p-radiobutton {
	width: 2rem;
	height: 2rem;
}
.p-radiobutton .p-radiobutton-box {
	border: 0.2rem solid #ced4da;
	background: #ffffff;
	width: 2rem;
	height: 2rem;
	color: #495057;
	border-radius: 50%;
	transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
}
.p-radiobutton .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover {
	border-color: #2196f3;
}
.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
	border-color: #2196f3;
}
.p-radiobutton .p-radiobutton-box .p-radiobutton-icon {
	width: 1.2rem;
	height: 1.2rem;
	transition-duration: 0.2s;
	background-color: #ffffff;
}
.p-radiobutton .p-radiobutton-box.p-highlight {
	border-color: #2196f3;
	background: #2196f3;
}
.p-radiobutton .p-radiobutton-box.p-highlight:not(.p-disabled):hover {
	border-color: #0b7ad1;
	background: #0b7ad1;
	color: #ffffff;
}
.p-radiobutton.p-error > .p-radiobutton-box,
.p-radiobutton.p-invalid > .p-radiobutton-box {
	border-color: #f44336;
}

.p-input-filled .p-radiobutton .p-radiobutton-box {
	background-color: #f8f9fa;
}
.p-input-filled .p-radiobutton .p-radiobutton-box:not(.p-disabled):hover {
	background-color: #f8f9fa;
}
.p-input-filled .p-radiobutton .p-radiobutton-box.p-highlight {
	background: #2196f3;
}
.p-input-filled .p-radiobutton .p-radiobutton-box.p-highlight:not(.p-disabled):hover {
	background: #0b7ad1;
}

.p-selectbutton .p-button {
	background: #ffffff;
	border: 0.1rem solid #ced4da;
	color: #495057;
	transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
}
.p-selectbutton .p-button .p-button-icon-left,
.p-selectbutton .p-button .p-button-icon-right {
	color: #6c757d;
}
.p-selectbutton .p-button:not(.p-disabled):not(.p-highlight):hover {
	background: #e9ecef;
	border-color: #ced4da;
	color: #495057;
}
.p-selectbutton .p-button:not(.p-disabled):not(.p-highlight):hover .p-button-icon-left,
.p-selectbutton .p-button:not(.p-disabled):not(.p-highlight):hover .p-button-icon-right {
	color: #6c757d;
}
.p-selectbutton .p-button.p-highlight {
	background: #2196f3;
	border-color: #2196f3;
	color: #ffffff;
}
.p-selectbutton .p-button.p-highlight .p-button-icon-left,
.p-selectbutton .p-button.p-highlight .p-button-icon-right {
	color: #ffffff;
}
.p-selectbutton .p-button.p-highlight:hover {
	background: #0d89ec;
	border-color: #0d89ec;
	color: #ffffff;
}
.p-selectbutton .p-button.p-highlight:hover .p-button-icon-left,
.p-selectbutton .p-button.p-highlight:hover .p-button-icon-right {
	color: #ffffff;
}
.p-selectbutton.p-error > .p-button,
.p-selectbutton.p-invalid > .p-button {
	border-color: #f44336;
}

.p-button {
	color: #ffffff;
	background: #2196f3;
	border: 0.1rem solid #2196f3;
	padding: 0.5rem 1rem;
	font-size: 1rem;
	transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
	border-radius: 0.3rem;
}
.p-button:enabled:hover {
	background: #0d89ec;
	color: #ffffff;
	border-color: #0d89ec;
}
.p-button:enabled:active {
	background: #0b7ad1;
	color: #ffffff;
	border-color: #0b7ad1;
}
.p-button.p-button-outlined {
	background-color: transparent;
	color: #2196f3;
	border: 0.1rem solid;
}
.p-button.p-button-outlined:enabled:hover {
	background: rgba(33, 150, 243, 0.04);
	color: #2196f3;
	border: 0.1rem solid;
}
.p-button.p-button-outlined:enabled:active {
	background: rgba(33, 150, 243, 0.16);
	color: #2196f3;
	border: 0.1rem solid;
}
.p-button.p-button-outlined.p-button-plain {
	color: #6c757d;
	border-color: #6c757d;
}
.p-button.p-button-outlined.p-button-plain:enabled:hover {
	background: #e9ecef;
	color: #6c757d;
}
.p-button.p-button-outlined.p-button-plain:enabled:active {
	background: #dee2e6;
	color: #6c757d;
}
.p-button.p-button-text {
	background-color: transparent;
	color: #2196f3;
	border-color: transparent;
}
.p-button.p-button-text:enabled:hover {
	background: rgba(33, 150, 243, 0.04);
	color: #2196f3;
	border-color: transparent;
}
.p-button.p-button-text:enabled:active {
	background: rgba(33, 150, 243, 0.16);
	color: #2196f3;
	border-color: transparent;
}
.p-button.p-button-text.p-button-plain {
	color: #6c757d;
}
.p-button.p-button-text.p-button-plain:enabled:hover {
	background: #e9ecef;
	color: #6c757d;
}
.p-button.p-button-text.p-button-plain:enabled:active {
	background: #dee2e6;
	color: #6c757d;
}
.p-button:focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
}
.p-button .p-button-icon-left {
	margin-right: 0.5rem;
}
.p-button .p-button-icon-right {
	margin-left: 0.5rem;
}
.p-button .p-button-icon-bottom {
	margin-top: 0.5rem;
}
.p-button .p-button-icon-top {
	margin-bottom: 0.5rem;
}
.p-button .p-badge {
	margin-left: 0.5rem;
	min-width: 1rem;
	height: 1rem;
	line-height: 1rem;
	color: #2196f3;
	background-color: #ffffff;
}
.p-button.p-button-raised {
	box-shadow: 0 0.3rem 0.1rem -0.2rem rgba(0, 0, 0, 0.2), 0 0.2rem 0.2rem 0 rgba(0, 0, 0, 0.14),
		0 0.1rem 0.5rem 0 rgba(0, 0, 0, 0.12);
}
.p-button.p-button-rounded {
	border-radius: 2rem;
}
.p-button.p-button-icon-only {
	width: 2.357rem;
	padding: 0.5rem 0;
}
.p-button.p-button-icon-only .p-button-icon-left,
.p-button.p-button-icon-only .p-button-icon-right {
	margin: 0;
}
.p-button.p-button-icon-only.p-button-rounded {
	border-radius: 50%;
	height: 2.357rem;
}
.p-button.p-button-sm {
	font-size: 0.875rem;
	padding: 0.4375rem 0.875rem;
}
.p-button.p-button-sm .p-button-icon {
	font-size: 0.875rem;
}
.p-button.p-button-lg {
	font-size: 1.25rem;
	padding: 0.625rem 1.25rem;
}
.p-button.p-button-lg .p-button-icon {
	font-size: 1.25rem;
}

.p-fluid .p-button {
	width: 100%;
}
.p-fluid .p-button-icon-only {
	width: 2.357rem;
}
.p-fluid .p-buttonset {
	display: flex;
}
.p-fluid .p-buttonset .p-button {
	flex: 1;
}

.p-button.p-button-link {
	color: #0b7ad1;
	background: transparent;
	border: transparent;
}
.p-button.p-button-link:enabled:hover {
	background: transparent;
	color: #0b7ad1;
	border-color: transparent;
}
.p-button.p-button-link:enabled:hover .p-button-label {
	text-decoration: underline;
}
.p-button.p-button-link:enabled:focus {
	background: transparent;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
	border-color: transparent;
}
.p-button.p-button-link:enabled:active {
	background: transparent;
	color: #0b7ad1;
	border-color: transparent;
}

.p-datatable .p-paginator-top {
	border-width: 0 0 0.1rem 0;
	border-radius: 0;
}
.p-datatable .p-paginator-bottom {
	border-width: 0 0 0.1rem 0;
	border-radius: 0;
}
.p-datatable .p-datatable-header {
	background: #f8f9fa;
	color: #495057;
	border: 0.1rem solid #e9ecef;
	border-width: 0.1rem 0 0.1rem 0;
	padding: 1rem 1rem;
	font-weight: 600;
}
.p-datatable .p-datatable-footer {
	background: #f8f9fa;
	color: #495057;
	border: 0.1rem solid #e9ecef;
	border-width: 0 0 0.1rem 0;
	padding: 1rem 1rem;
	font-weight: 600;
}
.p-datatable .p-datatable-thead > tr > th {
	text-align: left;
	padding: 1rem 1rem;
	border: 0.1rem solid #e9ecef;
	border-width: 0 0 0.1rem 0;
	font-weight: 600;
	color: #495057;
	background: #f8f9fa;
	transition: box-shadow 0.2s;
}
.p-datatable .p-datatable-tfoot > tr > td {
	text-align: left;
	padding: 1rem 1rem;
	border: 0.1rem solid #e9ecef;
	border-width: 0 0 0.1rem 0;
	font-weight: 600;
	color: #495057;
	background: #f8f9fa;
}
.p-datatable .p-sortable-column .p-sortable-column-icon {
	color: #6c757d;
	margin-left: 0.5rem;
}
.p-datatable .p-sortable-column .p-sortable-column-badge {
	border-radius: 50%;
	height: 1.143rem;
	min-width: 1.143rem;
	line-height: 1.143rem;
	color: #495057;
	background: #e3f2fd;
	margin-left: 0.5rem;
}
.p-datatable .p-sortable-column:not(.p-highlight):hover {
	background: #e9ecef;
	color: #495057;
}
.p-datatable .p-sortable-column:not(.p-highlight):hover .p-sortable-column-icon {
	color: #6c757d;
}
.p-datatable .p-sortable-column.p-highlight {
	background: #f8f9fa;
	color: #2196f3;
}
.p-datatable .p-sortable-column.p-highlight .p-sortable-column-icon {
	color: #2196f3;
}
.p-datatable .p-sortable-column.p-highlight:hover {
	background: #e9ecef;
	color: #2196f3;
}
.p-datatable .p-sortable-column.p-highlight:hover .p-sortable-column-icon {
	color: #2196f3;
}
.p-datatable .p-sortable-column:focus {
	box-shadow: inset 0 0 0 0.15rem #a6d5fa;
	outline: 0 none;
}
.p-datatable .p-datatable-tbody > tr {
	background: #ffffff;
	color: #495057;
	transition: box-shadow 0.2s;
	outline-color: #a6d5fa;
}
.p-datatable .p-datatable-tbody > tr > td {
	text-align: left;
	border: 0.1rem solid #e9ecef;
	border-width: 0 0 0.1rem 0;
	padding: 1rem 1rem;
}
.p-datatable .p-datatable-tbody > tr > td .p-row-toggler,
.p-datatable .p-datatable-tbody > tr > td .p-row-editor-init,
.p-datatable .p-datatable-tbody > tr > td .p-row-editor-save,
.p-datatable .p-datatable-tbody > tr > td .p-row-editor-cancel {
	width: 2rem;
	height: 2rem;
	color: #6c757d;
	border: 0 none;
	background: transparent;
	border-radius: 50%;
	transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
}
.p-datatable .p-datatable-tbody > tr > td .p-row-toggler:enabled:hover,
.p-datatable .p-datatable-tbody > tr > td .p-row-editor-init:enabled:hover,
.p-datatable .p-datatable-tbody > tr > td .p-row-editor-save:enabled:hover,
.p-datatable .p-datatable-tbody > tr > td .p-row-editor-cancel:enabled:hover {
	color: #495057;
	border-color: transparent;
	background: #e9ecef;
}
.p-datatable .p-datatable-tbody > tr > td .p-row-toggler:focus,
.p-datatable .p-datatable-tbody > tr > td .p-row-editor-init:focus,
.p-datatable .p-datatable-tbody > tr > td .p-row-editor-save:focus,
.p-datatable .p-datatable-tbody > tr > td .p-row-editor-cancel:focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
}
.p-datatable .p-datatable-tbody > tr > td .p-row-editor-save {
	margin-right: 0.5rem;
}
.p-datatable .p-datatable-tbody > tr.p-highlight {
	background: #e3f2fd;
	color: #495057;
}
.p-datatable .p-datatable-tbody > tr.p-datatable-dragpoint-top > td {
	box-shadow: inset 0 0.2rem 0 0 #e3f2fd;
}
.p-datatable .p-datatable-tbody > tr.p-datatable-dragpoint-bottom > td {
	box-shadow: inset 0 -0.2rem 0 0 #e3f2fd;
}
.p-datatable.p-datatable-hoverable-rows .p-datatable-tbody > tr:not(.p-highlight):hover {
	background: #e9ecef;
	color: #495057;
}
.p-datatable .p-column-resizer-helper {
	background: #2196f3;
}
.p-datatable .p-datatable-scrollable-header,
.p-datatable .p-datatable-scrollable-footer {
	background: #f8f9fa;
}
.p-datatable .p-datatable-loading-icon {
	font-size: 2rem;
}
.p-datatable.p-datatable-gridlines .p-datatable-header {
	border-width: 0.1rem 0.1rem 0 0.1rem;
}
.p-datatable.p-datatable-gridlines .p-datatable-footer {
	border-width: 0 0.1rem 0.1rem 0.1rem;
}
.p-datatable.p-datatable-gridlines .p-paginator-top {
	border-width: 0 0.1rem 0 0.1rem;
}
.p-datatable.p-datatable-gridlines .p-paginator-bottom {
	border-width: 0 0.1rem 0.1rem 0.1rem;
}
.p-datatable.p-datatable-gridlines .p-datatable-thead > tr > th {
	border-width: 0.1rem 0.1rem 0.1rem 0.1rem;
}
.p-datatable.p-datatable-gridlines .p-datatable-tbody > tr > td {
	border-width: 0.1rem;
}
.p-datatable.p-datatable-gridlines .p-datatable-tfoot > tr > td {
	border-width: 0.1rem;
}
.p-datatable.p-datatable-striped .p-datatable-tbody > tr:nth-child(even) {
	background: #fcfcfc;
}
.p-datatable.p-datatable-striped .p-datatable-tbody > tr:nth-child(even).p-highlight {
	background: #e3f2fd;
	color: #495057;
}
.p-datatable.p-datatable-striped .p-datatable-tbody > tr:nth-child(even).p-highlight .p-row-toggler {
	color: #495057;
}
.p-datatable.p-datatable-striped .p-datatable-tbody > tr:nth-child(even).p-highlight .p-row-toggler:hover {
	color: #495057;
}
.p-datatable.p-datatable-sm .p-datatable-header {
	padding: 0.5rem 0.5rem;
}
.p-datatable.p-datatable-sm .p-datatable-thead > tr > th {
	padding: 0.5rem 0.5rem;
}
.p-datatable.p-datatable-sm .p-datatable-tbody > tr > td {
	padding: 0.5rem 0.5rem;
}
.p-datatable.p-datatable-sm .p-datatable-tfoot > tr > td {
	padding: 0.5rem 0.5rem;
}
.p-datatable.p-datatable-sm .p-datatable-footer {
	padding: 0.5rem 0.5rem;
}
.p-datatable.p-datatable-lg .p-datatable-header {
	padding: 1.25rem 1.25rem;
}
.p-datatable.p-datatable-lg .p-datatable-thead > tr > th {
	padding: 1.25rem 1.25rem;
}
.p-datatable.p-datatable-lg .p-datatable-tbody > tr > td {
	padding: 1.25rem 1.25rem;
}
.p-datatable.p-datatable-lg .p-datatable-tfoot > tr > td {
	padding: 1.25rem 1.25rem;
}
.p-datatable.p-datatable-lg .p-datatable-footer {
	padding: 1.25rem 1.25rem;
}

.p-dataview .p-paginator-top {
	border-width: 0 0 0.1rem 0;
	border-radius: 0;
}
.p-dataview .p-paginator-bottom {
	border-width: 0 0 0.1rem 0;
	border-radius: 0;
}
.p-dataview .p-dataview-header {
	background: #f8f9fa;
	color: #495057;
	border: 0.1rem solid #e9ecef;
	border-width: 0.1rem 0 0.1rem 0;
	padding: 1rem 1rem;
	font-weight: 600;
}
.p-dataview .p-dataview-content {
	background: #ffffff;
	color: #495057;
	border: 0 none;
	padding: 0;
}
.p-dataview.p-dataview-list .p-dataview-content > .p-grid > div {
	border: solid #e9ecef;
	border-width: 0 0 0.1rem 0;
}
.p-dataview .p-dataview-footer {
	background: #f8f9fa;
	color: #495057;
	border: 0.1rem solid #e9ecef;
	border-width: 0 0 0.1rem 0;
	padding: 1rem 1rem;
	font-weight: 600;
	border-bottom-left-radius: 0.3rem;
	border-bottom-right-radius: 0.3rem;
}
.p-dataview .p-dataview-loading-icon {
	font-size: 2rem;
}

.p-datascroller .p-paginator-top {
	border-width: 0 0 0.1rem 0;
	border-radius: 0;
}
.p-datascroller .p-paginator-bottom {
	border-width: 0 0 0.1rem 0;
	border-radius: 0;
}
.p-datascroller .p-datascroller-header {
	background: #f8f9fa;
	color: #495057;
	border: 0.1rem solid #e9ecef;
	border-width: 0.1rem 0 0.1rem 0;
	padding: 1rem 1rem;
	font-weight: 600;
}
.p-datascroller .p-datascroller-content {
	background: #ffffff;
	color: #495057;
	border: 0 none;
	padding: 0;
}
.p-datascroller.p-datascroller-inline .p-datascroller-list > li {
	border: solid #e9ecef;
	border-width: 0 0 0.1rem 0;
}
.p-datascroller .p-datascroller-footer {
	background: #f8f9fa;
	color: #495057;
	border: 0.1rem solid #e9ecef;
	border-width: 0 0 0.1rem 0;
	padding: 1rem 1rem;
	font-weight: 600;
	border-bottom-left-radius: 0.3rem;
	border-bottom-right-radius: 0.3rem;
}

.p-paginator {
	background: #ffffff;
	color: #6c757d;
	border: solid #e9ecef;
	border-width: 0;
	padding: 0.5rem 1rem;
	border-radius: 0.3rem;
}
.p-paginator .p-paginator-first,
.p-paginator .p-paginator-prev,
.p-paginator .p-paginator-next,
.p-paginator .p-paginator-last {
	background-color: transparent;
	border: 0 none;
	color: #6c757d;
	min-width: 2.357rem;
	height: 2.357rem;
	margin: 0.143rem;
	transition: box-shadow 0.2s;
	border-radius: 0.3rem;
}
.p-paginator .p-paginator-first:not(.p-disabled):not(.p-highlight):hover,
.p-paginator .p-paginator-prev:not(.p-disabled):not(.p-highlight):hover,
.p-paginator .p-paginator-next:not(.p-disabled):not(.p-highlight):hover,
.p-paginator .p-paginator-last:not(.p-disabled):not(.p-highlight):hover {
	background: #e9ecef;
	border-color: transparent;
	color: #495057;
}
.p-paginator .p-paginator-first {
	border-top-left-radius: 0.3rem;
	border-bottom-left-radius: 0.3rem;
}
.p-paginator .p-paginator-last {
	border-top-right-radius: 0.3rem;
	border-bottom-right-radius: 0.3rem;
}
.p-paginator .p-dropdown {
	margin-left: 0.5rem;
	height: 2.357rem;
}
.p-paginator .p-dropdown .p-dropdown-label {
	padding-right: 0;
}
.p-paginator .p-paginator-current {
	background-color: transparent;
	border: 0 none;
	color: #6c757d;
	min-width: 2.357rem;
	height: 2.357rem;
	margin: 0.143rem;
	padding: 0 0.5rem;
}
.p-paginator .p-paginator-pages .p-paginator-page {
	background-color: transparent;
	border: 0 none;
	color: #6c757d;
	min-width: 2.357rem;
	height: 2.357rem;
	margin: 0.143rem;
	transition: box-shadow 0.2s;
	border-radius: 0.3rem;
}
.p-paginator .p-paginator-pages .p-paginator-page.p-highlight {
	background: #e3f2fd;
	border-color: #e3f2fd;
	color: #495057;
}
.p-paginator .p-paginator-pages .p-paginator-page:not(.p-highlight):hover {
	background: #e9ecef;
	border-color: transparent;
	color: #495057;
}

.p-tree {
	border: 0.1rem solid #dee2e6;
	background: #ffffff;
	color: #495057;
	padding: 1rem;
	border-radius: 0.3rem;
}
.p-tree .p-tree-container .p-treenode {
	padding: 0.143rem;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content {
	border-radius: 0.3rem;
	transition: box-shadow 0.2s;
	padding: 0.5rem;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content .p-tree-toggler {
	margin-right: 0.5rem;
	width: 2rem;
	height: 2rem;
	color: #6c757d;
	border: 0 none;
	background: transparent;
	border-radius: 50%;
	transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content .p-tree-toggler:enabled:hover {
	color: #495057;
	border-color: transparent;
	background: #e9ecef;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content .p-tree-toggler:focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content .p-treenode-icon {
	margin-right: 0.5rem;
	color: #6c757d;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content .p-checkbox {
	margin-right: 0.5rem;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content .p-checkbox .p-indeterminate .p-checkbox-icon {
	color: #495057;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content:focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content.p-highlight {
	background: #e3f2fd;
	color: #495057;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content.p-highlight .p-tree-toggler,
.p-tree .p-tree-container .p-treenode .p-treenode-content.p-highlight .p-treenode-icon {
	color: #495057;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content.p-highlight .p-tree-toggler:hover,
.p-tree .p-tree-container .p-treenode .p-treenode-content.p-highlight .p-treenode-icon:hover {
	color: #495057;
}
.p-tree .p-tree-container .p-treenode .p-treenode-content.p-treenode-selectable:not(.p-highlight):hover {
	background: #e9ecef;
	color: #495057;
}
.p-tree .p-tree-filter-container {
	margin-bottom: 0.5rem;
}
.p-tree .p-tree-filter-container .p-tree-filter {
	width: 100%;
	padding-right: 1.5rem;
}
.p-tree .p-tree-filter-container .p-tree-filter-icon {
	right: 0.5rem;
	color: #6c757d;
}
.p-tree .p-treenode-children {
	padding: 0 0 0 1rem;
}
.p-tree .p-tree-loading-icon {
	font-size: 2rem;
}

.p-treetable .p-paginator-top {
	border-width: 0 0 0.1rem 0;
	border-radius: 0;
}
.p-treetable .p-paginator-bottom {
	border-width: 0 0 0.1rem 0;
	border-radius: 0;
}
.p-treetable .p-treetable-header {
	background: #f8f9fa;
	color: #495057;
	border: 0.1rem solid #e9ecef;
	border-width: 0.1rem 0 0.1rem 0;
	padding: 1rem 1rem;
	font-weight: 600;
}
.p-treetable .p-treetable-footer {
	background: #f8f9fa;
	color: #495057;
	border: 0.1rem solid #e9ecef;
	border-width: 0 0 0.1rem 0;
	padding: 1rem 1rem;
	font-weight: 600;
}
.p-treetable .p-treetable-thead > tr > th {
	text-align: left;
	padding: 1rem 1rem;
	border: 0.1rem solid #e9ecef;
	border-width: 0 0 0.1rem 0;
	font-weight: 600;
	color: #495057;
	background: #f8f9fa;
	transition: box-shadow 0.2s;
}
.p-treetable .p-treetable-tfoot > tr > td {
	text-align: left;
	padding: 1rem 1rem;
	border: 0.1rem solid #e9ecef;
	border-width: 0 0 0.1rem 0;
	font-weight: 600;
	color: #495057;
	background: #f8f9fa;
}
.p-treetable .p-sortable-column {
	outline-color: #a6d5fa;
}
.p-treetable .p-sortable-column .p-sortable-column-icon {
	color: #6c757d;
	margin-left: 0.5rem;
}
.p-treetable .p-sortable-column .p-sortable-column-badge {
	border-radius: 50%;
	height: 1.143rem;
	min-width: 1.143rem;
	line-height: 1.143rem;
	color: #495057;
	background: #e3f2fd;
	margin-left: 0.5rem;
}
.p-treetable .p-sortable-column:not(.p-highlight):hover {
	background: #e9ecef;
	color: #495057;
}
.p-treetable .p-sortable-column:not(.p-highlight):hover .p-sortable-column-icon {
	color: #6c757d;
}
.p-treetable .p-sortable-column.p-highlight {
	background: #f8f9fa;
	color: #2196f3;
}
.p-treetable .p-sortable-column.p-highlight .p-sortable-column-icon {
	color: #2196f3;
}
.p-treetable .p-treetable-tbody > tr {
	background: #ffffff;
	color: #495057;
	transition: box-shadow 0.2s;
	outline-color: #a6d5fa;
}
.p-treetable .p-treetable-tbody > tr > td {
	text-align: left;
	border: 0.1rem solid #e9ecef;
	border-width: 0 0 0.1rem 0;
	padding: 1rem 1rem;
}
.p-treetable .p-treetable-tbody > tr > td .p-treetable-toggler {
	width: 2rem;
	height: 2rem;
	color: #6c757d;
	border: 0 none;
	background: transparent;
	border-radius: 50%;
	transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
	margin-right: 0.5rem;
}
.p-treetable .p-treetable-tbody > tr > td .p-treetable-toggler:enabled:hover {
	color: #495057;
	border-color: transparent;
	background: #e9ecef;
}
.p-treetable .p-treetable-tbody > tr > td .p-treetable-toggler:focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
}
.p-treetable .p-treetable-tbody > tr > td .p-treetable-toggler + .p-checkbox {
	margin-right: 0.5rem;
}
.p-treetable .p-treetable-tbody > tr > td .p-treetable-toggler + .p-checkbox .p-indeterminate .p-checkbox-icon {
	color: #495057;
}
.p-treetable .p-treetable-tbody > tr.p-highlight {
	background: #e3f2fd;
	color: #495057;
}
.p-treetable .p-treetable-tbody > tr.p-highlight .p-treetable-toggler {
	color: #495057;
}
.p-treetable .p-treetable-tbody > tr.p-highlight .p-treetable-toggler:hover {
	color: #495057;
}
.p-treetable.p-treetable-hoverable-rows .p-treetable-tbody > tr:not(.p-highlight):hover {
	background: #e9ecef;
	color: #495057;
}
.p-treetable.p-treetable-hoverable-rows .p-treetable-tbody > tr:not(.p-highlight):hover .p-treetable-toggler {
	color: #495057;
}
.p-treetable .p-column-resizer-helper {
	background: #2196f3;
}
.p-treetable .p-treetable-scrollable-header,
.p-treetable .p-treetable-scrollable-footer {
	background: #f8f9fa;
}
.p-treetable .p-treetable-loading-icon {
	font-size: 2rem;
}
.p-treetable.p-treetable-gridlines .p-datatable-header {
	border-width: 0.1rem 0.1rem 0 0.1rem;
}
.p-treetable.p-treetable-gridlines .p-treetable-footer {
	border-width: 0 0.1rem 0.1rem 0.1rem;
}
.p-treetable.p-treetable-gridlines .p-treetable-top {
	border-width: 0 0.1rem 0 0.1rem;
}
.p-treetable.p-treetable-gridlines .p-treetable-bottom {
	border-width: 0 0.1rem 0.1rem 0.1rem;
}
.p-treetable.p-treetable-gridlines .p-treetable-thead > tr > th {
	border-width: 0.1rem;
}
.p-treetable.p-treetable-gridlines .p-treetable-tbody > tr > td {
	border-width: 0.1rem;
}
.p-treetable.p-treetable-gridlines .p-treetable-tfoot > tr > td {
	border-width: 0.1rem;
}
.p-treetable.p-treetable-sm .p-treetable-header {
	padding: 0.875rem 0.875rem;
}
.p-treetable.p-treetable-sm .p-treetable-thead > tr > th {
	padding: 0.5rem 0.5rem;
}
.p-treetable.p-treetable-sm .p-treetable-tbody > tr > td {
	padding: 0.5rem 0.5rem;
}
.p-treetable.p-treetable-sm .p-treetable-tfoot > tr > td {
	padding: 0.5rem 0.5rem;
}
.p-treetable.p-treetable-sm .p-treetable-footer {
	padding: 0.5rem 0.5rem;
}
.p-treetable.p-treetable-lg .p-treetable-header {
	padding: 1.25rem 1.25rem;
}
.p-treetable.p-treetable-lg .p-treetable-thead > tr > th {
	padding: 1.25rem 1.25rem;
}
.p-treetable.p-treetable-lg .p-treetable-tbody > tr > td {
	padding: 1.25rem 1.25rem;
}
.p-treetable.p-treetable-lg .p-treetable-tfoot > tr > td {
	padding: 1.25rem 1.25rem;
}
.p-treetable.p-treetable-lg .p-treetable-footer {
	padding: 1.25rem 1.25rem;
}

.p-fileupload .p-fileupload-buttonbar {
	background: #f8f9fa;
	padding: 1rem;
	border: 0.1rem solid #dee2e6;
	color: #495057;
	border-bottom: 0 none;
	border-top-right-radius: 0.3rem;
	border-top-left-radius: 0.3rem;
}
.p-fileupload .p-fileupload-buttonbar .p-button {
	margin-right: 0.5rem;
}
.p-fileupload .p-fileupload-buttonbar .p-button.p-fileupload-choose.p-focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
}
.p-fileupload .p-fileupload-content {
	background: #ffffff;
	padding: 2rem 1rem;
	border: 0.1rem solid #dee2e6;
	color: #495057;
	border-bottom-right-radius: 0.3rem;
	border-bottom-left-radius: 0.3rem;
}
.p-fileupload .p-progressbar {
	height: 0.25rem;
}
.p-fileupload .p-fileupload-row > div {
	padding: 1rem 1rem;
}
.p-fileupload.p-fileupload-advanced .p-message {
	margin-top: 0;
}

.p-fileupload-choose:not(.p-disabled):hover {
	background: #0d89ec;
	color: #ffffff;
	border-color: #0d89ec;
}
.p-fileupload-choose:not(.p-disabled):active {
	background: #0b7ad1;
	color: #ffffff;
	border-color: #0b7ad1;
}

.p-inline-message {
	padding: 0.5rem 0.5rem;
	margin: 0;
	border-radius: 0.3rem;
}
.p-inline-message.p-inline-message-info {
	background: #b3e5fc;
	border: solid #0891cf;
	border-width: 0px;
	color: #044868;
}
.p-inline-message.p-inline-message-info .p-inline-message-icon {
	color: #044868;
}
.p-inline-message.p-inline-message-success {
	background: #c8e6c9;
	border: solid #439446;
	border-width: 0px;
	color: #224a23;
}
.p-inline-message.p-inline-message-success .p-inline-message-icon {
	color: #224a23;
}
.p-inline-message.p-inline-message-warn {
	background: #ffecb3;
	border: solid #d9a300;
	border-width: 0px;
	color: #6d5100;
}
.p-inline-message.p-inline-message-warn .p-inline-message-icon {
	color: #6d5100;
}
.p-inline-message.p-inline-message-error {
	background: #ffcdd2;
	border: solid #e60017;
	border-width: 0px;
	color: #73000c;
}
.p-inline-message.p-inline-message-error .p-inline-message-icon {
	color: #73000c;
}
.p-inline-message .p-inline-message-icon {
	font-size: 1rem;
	margin-right: 0.5rem;
}
.p-inline-message .p-inline-message-text {
	font-size: 1rem;
}
.p-inline-message.p-inline-message-icon-only .p-inline-message-icon {
	margin-right: 0;
}

.p-message {
	margin: 1rem 0;
	border-radius: 0.3rem;
}
.p-message .p-message-wrapper {
	padding: 1rem 1.5rem;
}
.p-message .p-message-close {
	width: 2rem;
	height: 2rem;
	border-radius: 50%;
	background: transparent;
	transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
}
.p-message .p-message-close:hover {
	background: rgba(255, 255, 255, 0.3);
}
.p-message .p-message-close:focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
}
.p-message.p-message-info {
	background: #b3e5fc;
	border: solid #0891cf;
	border-width: 0 0 0 0.6rem;
	color: #044868;
}
.p-message.p-message-info .p-message-icon {
	color: #044868;
}
.p-message.p-message-info .p-message-close {
	color: #044868;
}
.p-message.p-message-success {
	background: #c8e6c9;
	border: solid #439446;
	border-width: 0 0 0 0.6rem;
	color: #224a23;
}
.p-message.p-message-success .p-message-icon {
	color: #224a23;
}
.p-message.p-message-success .p-message-close {
	color: #224a23;
}
.p-message.p-message-warn {
	background: #ffecb3;
	border: solid #d9a300;
	border-width: 0 0 0 0.6rem;
	color: #6d5100;
}
.p-message.p-message-warn .p-message-icon {
	color: #6d5100;
}
.p-message.p-message-warn .p-message-close {
	color: #6d5100;
}
.p-message.p-message-error {
	background: #ffcdd2;
	border: solid #e60017;
	border-width: 0 0 0 0.6rem;
	color: #73000c;
}
.p-message.p-message-error .p-message-icon {
	color: #73000c;
}
.p-message.p-message-error .p-message-close {
	color: #73000c;
}
.p-message .p-message-text {
	font-size: 1rem;
	font-weight: 500;
}
.p-message .p-message-icon {
	font-size: 1.5rem;
	margin-right: 0.5rem;
}

.p-toast {
	opacity: 0.9;
}
.p-toast .p-toast-message {
	margin: 0 0 1rem 0;
	box-shadow: 0 0.2rem 0.4rem -0.1rem rgba(0, 0, 0, 0.2), 0 0.4rem 0.5rem 0 rgba(0, 0, 0, 0.14),
		0 0.1rem 10px 0 rgba(0, 0, 0, 0.12);
	border-radius: 0.3rem;
}
.p-toast .p-toast-message .p-toast-message-content {
	padding: 1rem;
	border-width: 0 0 0 0.6rem;
}
.p-toast .p-toast-message .p-toast-message-content .p-toast-message-text {
	margin: 0 0 0 1rem;
}
.p-toast .p-toast-message .p-toast-message-content .p-toast-message-icon {
	font-size: 2rem;
}
.p-toast .p-toast-message .p-toast-message-content .p-toast-summary {
	font-weight: 700;
}
.p-toast .p-toast-message .p-toast-message-content .p-toast-detail {
	margin: 0.5rem 0 0 0;
}
.p-toast .p-toast-message .p-toast-icon-close {
	width: 2rem;
	height: 2rem;
	border-radius: 50%;
	background: transparent;
	transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
}
.p-toast .p-toast-message .p-toast-icon-close:hover {
	background: rgba(255, 255, 255, 0.3);
}
.p-toast .p-toast-message .p-toast-icon-close:focus {
	outline: 0 none;
	outline-offset: 0;
	box-shadow: 0 0 0 0.2rem #a6d5fa;
}
.p-toast .p-toast-message.p-toast-message-info {
	background: #b3e5fc;
	border: solid #0891cf;
	border-width: 0 0 0 0.6rem;
	color: #044868;
}
.p-toast .p-toast-message.p-toast-message-info .p-toast-message-icon,
.p-toast .p-toast-message.p-toast-message-info .p-toast-icon-close {
	color: #044868;
}
.p-toast .p-toast-message.p-toast-message-success {
	background: #c8e6c9;
	border: solid #439446;
	border-width: 0 0 0 0.6rem;
	color: #224a23;
}
.p-toast .p-toast-message.p-toast-message-success .p-toast-message-icon,
.p-toast .p-toast-message.p-toast-message-success .p-toast-icon-close {
	color: #224a23;
}
.p-toast .p-toast-message.p-toast-message-warn {
	background: #ffecb3;
	border: solid #d9a300;
	border-width: 0 0 0 0.6rem;
	color: #6d5100;
}
.p-toast .p-toast-message.p-toast-message-warn .p-toast-message-icon,
.p-toast .p-toast-message.p-toast-message-warn .p-toast-icon-close {
	color: #6d5100;
}
.p-toast .p-toast-message.p-toast-message-error {
	background: #ffcdd2;
	border: solid #e60017;
	border-width: 0 0 0 0.6rem;
	color: #73000c;
}
.p-toast .p-toast-message.p-toast-message-error .p-toast-message-icon,
.p-toast .p-toast-message.p-toast-message-error .p-toast-icon-close {
	color: #73000c;
}

.p-progressbar {
	border: 0 none;
	height: 1.5rem;
	background: #dee2e6;
	border-radius: 0.3rem;
}
.p-progressbar .p-progressbar-value {
	border: 0 none;
	margin: 0;
	background: #2196f3;
}
.p-progressbar .p-progressbar-label {
	color: #495057;
	line-height: 1.5rem;
}































.epo-data-table {
	.p-datatable {
		border: 0.1rem solid var(--epods--color-bluegrey-100);
		.p-datatable {
			&-header {
				background: var(--epods--table-header-background);
				color: var(--epods--color-grey-950);
				padding: 0;
				font-weight: normal;
				border: 0;
				border-bottom-width: 0;
			}
			&-divider {
				border-bottom: 0.1rem solid var(--epods--color-bluegrey-100);
				border-width: 0.1rem 0 0.1rem 0;
			}
			&-title {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 0.9rem 3.6rem;
			}
			&-search {
				max-width: 30rem;
			}
			&-buttons {
				display: flex;
				align-items: center;
				padding: 0.9rem 3.6rem 1rem;
			}
			&-thead {
				border-bottom: 0.1rem solid var(--epods--color-bluegrey-100);

				& > tr > th {
					border: none;
					padding: 1rem 3.2rem;
					background: var(--epods--table-header-background);
					color: var(--epods--color-grey-950);
					border-bottom-width: 0;

					@media screen and (min-width: --epods--epo-laptop-xl2-min) {
						padding: 1.2rem 3.4rem;
					}

					@media screen and (min-width: --epods--epo-desktop-2017-xxl-min) {
						padding: 1.3rem 3.6rem;
					}

					&.p-filter-column {
						padding: 0 2.8rem 1.8rem 2.8rem;

						@media screen and (min-width: --epods--epo-laptop-xl2-min) {
							padding: 0 3.2rem 1.8rem 3.2rem;
						}

						@media screen and (min-width: --epods--epo-desktop-2017-xxl-min) {
							padding: 0 3.6rem 1.8rem 3.6rem;
						}
					}
				}
			}
			&-tbody {
				& > tr {
					color: var(--epods--color-grey-950);
					outline-color: var(--epods--color-focus);

					&:hover {
						background: var(--epods--table-hover-highlighted);
					}
				}
				& > tr > td {
					padding: 1rem 3.2rem;

					@media screen and (min-width: --epods--epo-laptop-xl2-min) {
						padding: 1.2rem 3.4rem;
					}

					@media screen and (min-width: --epods--epo-desktop-2017-xxl-min) {
						padding: 1.3rem 3.6rem;
					}

					.p-datatable-reorderablerow-handle {
						margin-left: -2.5em;
					}
					.p-datatable-toggler {
						width: 1.8rem;
						height: 1.8rem;
						border-radius: 0;
						&:enabled:hover {
							background: none;
						}
					}
				}
			}
		}
		p {
			margin: 0;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}
		.p-inputtext {
			font-family: var(--epods--font-secondary);
			font-size: var(--epods--font-size-p);
			color: var(--epods--color-input-text);
			width: 100%;
			padding: var(--epods--padding-topBottom-input) var(--epods--padding-left-input);
			height: var(--epods--height-input);
			border: var(--epods--input-border);

			&::placeholder {
				color: var(--epods--color-input-placeholder);
			}

			&:enabled:focus {
				box-shadow: 0 0 0 var(--epods--focus-width-input) var(--epods--color-focus);
				border-color: var(--epods--color-bluegrey-100);
			}
			&:enabled:hover {
				border: 0.1rem solid var(--epods--color-grey-700);
			}
		}

		.p-sortable-column {
			font-family: var(--epods--font-secondary-bold);
			font-weight: 100;
			&:not(.p-highlight):hover {
				background: var(--epods--table-header-background);
			}

			&.p-highlight {
				color: var(--epods--color-primary);
				background: var(--epods--table-header-background);
			}
		}
		.p-checkbox {
			.p-checkbox-box {
				border: none;
				background: var(--epods--checkbox-tickFill);
				width: 1.8rem;
				height: 1.8rem;
				border-radius: 0.4rem;

				&.p-highlight {
					border-color: var(--epods--checkbox-tickFillSelected);
					background: var(--epods--checkbox-tickFillSelected);
				}
				&.p-indeterminate {
					background: var(--epods--checkbox-tickFillSelected);
				}
			}
		}
	}
}

`;
 