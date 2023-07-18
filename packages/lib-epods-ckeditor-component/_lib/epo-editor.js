'use strict';



function ___$insertStyle(css) {
    if (!css || typeof window === 'undefined') {
        return;
    }
    const style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.innerHTML = css;
    document.head.appendChild(style);
    return css;
}

Object.defineProperty(exports, '__esModule', { value: true });

var _tslib = require('./_virtual/_tslib.js');
var React = require('react');
var ckeditor = require('./lib/ckeditor.js');

function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

var React__default = /*#__PURE__*/_interopDefaultLegacy(React);

var EDITOR_ID = 'editor';
var EDITOR_LOCK = 'EPO Lock editor';
var EPOEditor = function (_a) {
    var _b;
    var _c = _a.config, config = _c === void 0 ? {} : _c, _d = _a.data, data = _d === void 0 ? '' : _d, _e = _a.disabled, disabled = _e === void 0 ? false : _e, _f = _a.onReady, onReady = _f === void 0 ? function (editor) { } : _f, _g = _a.onChange, onChange = _g === void 0 ? function (event, editor) { } : _g, _h = _a.onFocus, onFocus = _h === void 0 ? function (event, editor) { } : _h, _j = _a.onBlur, onBlur = _j === void 0 ? function (event, editor) { } : _j, _k = _a.onError, onError = _k === void 0 ? function (error, errorDetails) { } : _k;
    var iframe = React.useRef(null);
    var _l = _tslib.__read(React.useState(null), 2), editor = _l[0], setEditor = _l[1];
    var onEditorReady = function (editorObj) {
        setEditor(editorObj);
        onReady(editorObj);
    };
    React.useEffect(function () {
        var _a;
        var contentWindow = (_a = iframe === null || iframe === void 0 ? void 0 : iframe.current) === null || _a === void 0 ? void 0 : _a.contentWindow;
        if (contentWindow && !contentWindow.document.getElementById(EDITOR_ID)) {
            contentWindow.document.open();
            contentWindow.document.write(ckeditor());
            contentWindow.document.close();
            contentWindow.init(config, data, onEditorReady, onChange, onFocus, onBlur, onError, disabled, EDITOR_LOCK);
            contentWindow.resizeIframe(iframe === null || iframe === void 0 ? void 0 : iframe.current);
        }
    }, [(_b = iframe === null || iframe === void 0 ? void 0 : iframe.current) === null || _b === void 0 ? void 0 : _b.contentWindow]);
    React.useEffect(function () {
        if (!editor) {
            return;
        }
        if (disabled) {
            editor.enableReadOnlyMode(EDITOR_LOCK);
        }
        else {
            editor.disableReadOnlyMode(EDITOR_LOCK);
        }
    }, [disabled]);
    return (React__default['default'].createElement("iframe", { title: "Rich editor CKEditor, EpoEditor", style: { border: 'none' }, width: "100%", ref: iframe }));
};

exports.EPOEditor = EPOEditor;
//# sourceMappingURL=epo-editor.js.map
