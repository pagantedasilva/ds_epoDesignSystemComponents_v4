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

var _tslib = require('../../_virtual/_tslib.js');
var React = require('react');
var epoEditor = require('./epo-editor.js');

function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

var React__default = /*#__PURE__*/_interopDefaultLegacy(React);

var View = function (props) {
    return (React__default['default'].createElement("div", { "data-epo": "epo-editor" },
        React__default['default'].createElement(epoEditor.EPOEditor, _tslib.__assign({}, props))));
};

exports.View = View;
//# sourceMappingURL=view.js.map
