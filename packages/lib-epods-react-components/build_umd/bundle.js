(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined'
    ? factory(
        exports,
        require('react'),
        require('baseui/tooltip'),
        require('baseui'),
        require('baseui/icon'),
        require('baseui/popover'),
        require('baseui/button'),
        require('baseui/button-group'),
        require('baseui/checkbox'),
        require('baseui/menu'),
        require('baseui/radio'),
        require('baseui/textarea'),
        require('baseui/datepicker'),
        require('styletron-react'),
        require('baseui/select'),
        require('baseui/form-control'),
        require('baseui/input'),
        require('baseui/slider'),
        require('primereact/fileupload'),
        require('baseui/accordion'),
        require('element-is-visible'),
        require('baseui/avatar'),
        require('baseui/card'),
        require('primereact/column'),
        require('primereact/columngroup'),
        require('react-contextmenu'),
        require('react-color'),
        require('primereact/row'),
        require('primereact/datatable'),
        require('primereact/paginator'),
        require('primereact/ripple'),
        require('primereact/treetable'),
        require('react-uid'),
        require('baseui/progress-bar'),
        require('baseui/skeleton'),
        require('baseui/drawer'),
        require('baseui/toast'),
        require('baseui/modal'),
        require('baseui/breadcrumbs'),
        require('baseui/tabs-motion'),
        require('baseui/tag'),
        require('baseui/link'),
        require('flexlayout-react/style/light.css'),
        require('flexlayout-react')
      )
    : typeof define === 'function' && define.amd
      ? define(
          [
            'exports',
            'react',
            'baseui/tooltip',
            'baseui',
            'baseui/icon',
            'baseui/popover',
            'baseui/button',
            'baseui/button-group',
            'baseui/checkbox',
            'baseui/menu',
            'baseui/radio',
            'baseui/textarea',
            'baseui/datepicker',
            'styletron-react',
            'baseui/select',
            'baseui/form-control',
            'baseui/input',
            'baseui/slider',
            'primereact/fileupload',
            'baseui/accordion',
            'element-is-visible',
            'baseui/avatar',
            'baseui/card',
            'primereact/column',
            'primereact/columngroup',
            'react-contextmenu',
            'react-color',
            'primereact/row',
            'primereact/datatable',
            'primereact/paginator',
            'primereact/ripple',
            'primereact/treetable',
            'react-uid',
            'baseui/progress-bar',
            'baseui/skeleton',
            'baseui/drawer',
            'baseui/toast',
            'baseui/modal',
            'baseui/breadcrumbs',
            'baseui/tabs-motion',
            'baseui/tag',
            'baseui/link',
            'flexlayout-react/style/light.css',
            'flexlayout-react',
          ],
          factory
        )
      : ((global = typeof globalThis !== 'undefined' ? globalThis : global || self),
        factory(
          (global.MyModuleName = {}),
          global.React,
          global.tooltip,
          global.baseui,
          global.icon,
          global.popover,
          global.button,
          global.buttonGroup,
          global.checkbox,
          global.menu,
          global.radio,
          global.textarea,
          global.datepicker,
          global.styletronReact,
          global.select,
          global.formControl,
          global.input,
          global.slider,
          global.fileupload,
          global.accordion,
          global.elementIsVisible,
          global.avatar,
          global.card,
          global.column,
          global.columngroup,
          global.reactContextmenu,
          null,
          global.row,
          global.datatable,
          global.paginator,
          global.ripple,
          global.treetable,
          global.reactUid,
          global.progressBar,
          global.skeleton,
          global.drawer,
          global.toast,
          global.modal,
          global.breadcrumbs,
          global.tabsMotion,
          global.tag,
          global.link,
          null,
          global.flexlayoutReact
        ));
})(
  this,
  function (
    exports,
    React,
    tooltip,
    baseui,
    icon,
    popover,
    button,
    buttonGroup,
    checkbox,
    menu,
    radio,
    textarea,
    datepicker,
    styletronReact,
    select,
    formControl,
    input,
    slider,
    fileupload,
    accordion,
    elementIsVisible,
    avatar,
    card,
    column,
    columngroup,
    reactContextmenu,
    reactColor,
    row,
    datatable,
    paginator,
    ripple,
    treetable,
    reactUid,
    progressBar,
    skeleton,
    drawer,
    toast,
    modal,
    breadcrumbs,
    tabsMotion,
    tag,
    link,
    light_css,
    flexlayoutReact
  ) {
    'use strict';

    function ___$insertStyle(css) {
      if (!css) {
        return;
      }
      if (typeof window === 'undefined') {
        return;
      }

      var style = document.createElement('style');

      style.setAttribute('type', 'text/css');
      style.innerHTML = css;
      document.head.appendChild(style);
      return css;
    }

    function _interopDefaultLegacy(e) {
      return e && typeof e === 'object' && 'default' in e ? e : { default: e };
    }

    var React__default = /*#__PURE__*/ _interopDefaultLegacy(React);

    /*! *****************************************************************************
    Copyright (c) Microsoft Corporation. All rights reserved.
    Licensed under the Apache License, Version 2.0 (the "License"); you may not use
    this file except in compliance with the License. You may obtain a copy of the
    License at http://www.apache.org/licenses/LICENSE-2.0

    THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
    KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
    WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
    MERCHANTABLITY OR NON-INFRINGEMENT.

    See the Apache Version 2.0 License for specific language governing permissions
    and limitations under the License.
    ***************************************************************************** */
    /* global Reflect, Promise */

    var extendStatics = function (d, b) {
      extendStatics =
        Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array &&
          function (d, b) {
            d.__proto__ = b;
          }) ||
        function (d, b) {
          for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
        };
      return extendStatics(d, b);
    };

    function __extends(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : ((__.prototype = b.prototype), new __());
    }

    var __assign = function () {
      __assign =
        Object.assign ||
        function __assign(t) {
          for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
          }
          return t;
        };
      return __assign.apply(this, arguments);
    };

    function __rest(s, e) {
      var t = {};
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
      if (s != null && typeof Object.getOwnPropertySymbols === 'function')
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
          if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
        }
      return t;
    }

    function __values(o) {
      var s = typeof Symbol === 'function' && Symbol.iterator,
        m = s && o[s],
        i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === 'number')
        return {
          next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
          },
        };
      throw new TypeError(s ? 'Object is not iterable.' : 'Symbol.iterator is not defined.');
    }

    function __read(o, n) {
      var m = typeof Symbol === 'function' && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o),
        r,
        ar = [],
        e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error: error };
      } finally {
        try {
          if (r && !r.done && (m = i['return'])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    }

    function __spread() {
      for (var ar = [], i = 0; i < arguments.length; i++) ar = ar.concat(__read(arguments[i]));
      return ar;
    }

    var sizes = {
      'x-small': 'var(--epods--icon-x-small)',
      small: 'var(--epods--icon-small)',
      medium: 'var(--epods--icon-medium)',
      large: 'var(--epods--icon-large)',
      'x-large': 'var(--epods--icon-x-large)',
    };
    var colors = {
      validated: 'var(--epods--color-signal-success-icon)',
      error: 'var(--epods--color-signal-error-icon)',
      warning: 'var(--epods--color-signal-warning-icon)',
      information: 'var(--epods--color-signal-info-icon)',
    };

    var ColorPalette = {
      // Blue
      blue: 'var(--epods--color-blue-a-700)',
      blue50: 'var(--epods--color-blue-50)',
      blue100: 'var(--epods--color-blue-100)',
      blue200: 'var(--epods--color-blue-200)',
      blue300: 'var(--epods--color-blue-300)',
      blue400: 'var(--epods--color-blue-400)',
      blue500: 'var(--epods--color-blue-500)',
      blue600: 'var(--epods--color-blue-600)',
      blue700: 'var(--epods--color-blue-700)',
      blue800: 'var(--epods--color-blue-800)',
      blue900: 'var(--epods--color-blue-900)',
      blueA100: 'var(--epods--color-blue-a-100)',
      blueA200: 'var(--epods--color-blue-a-200)',
      blueA400: 'var(--epods--color-blue-a-400)',
      blueA700: 'var(--epods--color-blue-a-700)',
      // Blue Grey
      blueGrey: 'var(--epods--color-bluegrey-500)',
      blueGrey50: 'var(--epods--color-bluegrey-50)',
      blueGrey100: 'var(--epods--color-bluegrey-100)',
      blueGrey200: 'var(--epods--color-bluegrey-200)',
      blueGrey300: 'var(--epods--color-bluegrey-300)',
      blueGrey400: 'var(--epods--color-bluegrey-400)',
      blueGrey500: 'var(--epods--color-bluegrey-500)',
      blueGrey600: 'var(--epods--color-bluegrey-600)',
      blueGrey700: 'var(--epods--color-bluegrey-700)',
      blueGrey800: 'var(--epods--color-bluegrey-800)',
      blueGrey900: 'var(--epods--color-bluegrey-900)',
      blueGreyA100: 'var(--epods--color-bluegrey-a-100)',
      blueGreyA200: 'var(--epods--color-bluegrey-a-200)',
      blueGreyA400: 'var(--epods--color-bluegrey-a-400)',
      blueGreyA700: 'var(--epods--color-bluegrey-a-700)',
      // Deep Orange
      deepOrange: 'var(--epods--color-deeporange)',
      deepOrange50: 'var(--epods--color-deeporange-50)',
      deepOrange100: 'var(--epods--color-deeporange-100)',
      deepOrange200: 'var(--epods--color-deeporange-200)',
      deepOrange300: 'var(--epods--color-deeporange-300)',
      deepOrange400: 'var(--epods--color-deeporange-400)',
      deepOrange500: 'var(--epods--color-deeporange-500)',
      deepOrange600: 'var(--epods--color-deeporange-600)',
      deepOrange700: 'var(--epods--color-deeporange-700)',
      deepOrange800: 'var(--epods--color-deeporange-800)',
      deepOrange900: 'var(--epods--color-deeporange-900)',
      deepOrangeA100: 'var(--epods--color-deeporange-a-100)',
      deepOrangeA200: 'var(--epods--color-deeporange-a-200)',
      deepOrangeA400: 'var(--epods--color-deeporange-a-400)',
      deepOrangeA700: 'var(--epods--color-deeporange-a-700)',
      // Amber
      amber: 'var(--epods--color-amber)',
      amber50: 'var(--epods--color-amber-50)',
      amber100: 'var(--epods--color-amber-100)',
      amber200: 'var(--epods--color-amber-200)',
      amber300: 'var(--epods--color-amber-300)',
      amber400: 'var(--epods--color-amber-400)',
      amber500: 'var(--epods--color-amber-500)',
      amber600: 'var(--epods--color-amber-600)',
      amber700: 'var(--epods--color-amber-700)',
      amber800: 'var(--epods--color-amber-800)',
      amber900: 'var(--epods--color-amber-900)',
      amberA100: 'var(--epods--color-amber-a-100)',
      amberA200: 'var(--epods--color-amber-a-200)',
      amberA400: 'var(--epods--color-amber-a-400)',
      amberA700: 'var(--epods--color-amber-a-700)',
      // Light Green
      lightGreen: 'var(--epods--color-lightgreen)',
      lightGreen50: 'var(--epods--color-lightgreen-50)',
      lightGreen100: 'var(--epods--color-lightgreen-100)',
      lightGreen200: 'var(--epods--color-lightgreen-200)',
      lightGreen300: 'var(--epods--color-lightgreen-300)',
      lightGreen400: 'var(--epods--color-lightgreen-400)',
      lightGreen500: 'var(--epods--color-lightgreen-500)',
      lightGreen600: 'var(--epods--color-lightgreen-600)',
      lightGreen700: 'var(--epods--color-lightgreen-700)',
      lightGreen800: 'var(--epods--color-lightgreen-800)',
      lightGreen900: 'var(--epods--color-lightgreen-900)',
      lightGreenA100: 'var(--epods--color-lightgreen-a-100)',
      lightGreenA200: 'var(--epods--color-lightgreen-a-200)',
      lightGreenA400: 'var(--epods--color-lightgreen-a-400)',
      lightGreenA700: 'var(--epods--color-lightgreen-a-700)',
      // greychrome Palette
      white: 'var(--epods--color-grey-0)',
      grey50: 'var(--epods--color-grey-50)',
      grey100: 'var(--epods--color-grey-100)',
      grey200: 'var(--epods--color-grey-200)',
      grey300: 'var(--epods--color-grey-300)',
      grey400: 'var(--epods--color-grey-400)',
      grey500: 'var(--epods--color-grey-500)',
      grey600: 'var(--epods--color-grey-600)',
      grey700: 'var(--epods--color-grey-700)',
      grey800: 'var(--epods--color-grey-800)',
      grey900: 'var(--epods--color-grey-900)',
      grey950: 'var(--epods--color-grey-950)',
      grey1000: 'var(--epods--color-grey-1000)',
      black: 'var(--epods--color-grey-1000)',
      //Red
      red50: 'var(--epods--color-red-50)',
      red100: 'var(--epods--color-red-100)',
      red200: 'var(--epods--color-red-200)',
      red300: 'var(--epods--color-red-300)',
      red400: 'var(--epods--color-red-400)',
      red500: 'var(--epods--color-red-500)',
      red600: 'var(--epods--color-red-600)',
      red700: 'var(--epods--color-red-700)',
      red800: 'var(--epods--color-red-800)',
      red900: 'var(--epods--color-red-900)',
      redA100: 'var(--epods--color-red-a-100)',
      redA200: 'var(--epods--color-red-a-200)',
      redA400: 'var(--epods--color-red-a-400)',
      redA700: 'var(--epods--color-red-a-700)',
      //Pink
      pink50: 'var(--epods--color-pink-50)',
      pink100: 'var(--epods--color-pink-100)',
      pink200: 'var(--epods--color-pink-200)',
      pink300: 'var(--epods--color-pink-300)',
      pink400: 'var(--epods--color-pink-400)',
      pink500: 'var(--epods--color-pink-500)',
      pink600: 'var(--epods--color-pink-600)',
      pink700: 'var(--epods--color-pink-700)',
      pink800: 'var(--epods--color-pink-800)',
      pink900: 'var(--epods--color-pink-900)',
      pinkA100: 'var(--epods--color-pink-a-100)',
      pinkA200: 'var(--epods--color-pink-a-200)',
      pinkA400: 'var(--epods--color-pink-a-400)',
      pinkA700: 'var(--epods--color-pink-a-700)',
      //Purple
      purple50: 'var(--epods--color-purple-50)',
      purple100: 'var(--epods--color-purple-100)',
      purple200: 'var(--epods--color-purple-200)',
      purple300: 'var(--epods--color-purple-300)',
      purple400: 'var(--epods--color-purple-400)',
      purple500: 'var(--epods--color-purple-500)',
      purple600: 'var(--epods--color-purple-600)',
      purple700: 'var(--epods--color-purple-700)',
      purple800: 'var(--epods--color-purple-800)',
      purple900: 'var(--epods--color-purple-900)',
      purpleA100: 'var(--epods--color-purple-a-100)',
      purpleA200: 'var(--epods--color-purple-a-200)',
      purpleA400: 'var(--epods--color-purple-a-400)',
      purpleA700: 'var(--epods--color-purple-a-700)',
      //DeepPurple
      deeppurple50: 'var(--epods--color-deeppurple-50)',
      deeppurple100: 'var(--epods--color-deeppurple-100)',
      deeppurple200: 'var(--epods--color-deeppurple-200)',
      deeppurple300: 'var(--epods--color-deeppurple-300)',
      deeppurple400: 'var(--epods--color-deeppurple-400)',
      deeppurple500: 'var(--epods--color-deeppurple-500)',
      deeppurple600: 'var(--epods--color-deeppurple-600)',
      deeppurple700: 'var(--epods--color-deeppurple-700)',
      deeppurple800: 'var(--epods--color-deeppurple-800)',
      deeppurple900: 'var(--epods--color-deeppurple-900)',
      deeppurpleA100: 'var(--epods--color-deeppurple-a-100)',
      deeppurpleA200: 'var(--epods--color-deeppurple-a-200)',
      deeppurpleA400: 'var(--epods--color-deeppurple-a-400)',
      deeppurpleA700: 'var(--epods--color-deeppurple-a-700)',
      //Indigo
      indigo50: 'var(--epods--color-indigo-50)',
      indigo100: 'var(--epods--color-indigo-100)',
      indigo200: 'var(--epods--color-indigo-200)',
      indigo300: 'var(--epods--color-indigo-300)',
      indigo400: 'var(--epods--color-indigo-400)',
      indigo500: 'var(--epods--color-indigo-500)',
      indigo600: 'var(--epods--color-indigo-600)',
      indigo700: 'var(--epods--color-indigo-700)',
      indigo800: 'var(--epods--color-indigo-800)',
      indigo900: 'var(--epods--color-indigo-900)',
      indigoA100: 'var(--epods--color-indigo-a-100)',
      indigoA200: 'var(--epods--color-indigo-a-200)',
      indigoA400: 'var(--epods--color-indigo-a-400)',
      indigoA700: 'var(--epods--color-indigo-a-700)',
      //Lightblue
      lightblue50: 'var(--epods--color-lightblue-50)',
      lightblue100: 'var(--epods--color-lightblue-100)',
      lightblue200: 'var(--epods--color-lightblue-200)',
      lightblue300: 'var(--epods--color-lightblue-300)',
      lightblue400: 'var(--epods--color-lightblue-400)',
      lightblue500: 'var(--epods--color-lightblue-500)',
      lightblue600: 'var(--epods--color-lightblue-600)',
      lightblue700: 'var(--epods--color-lightblue-700)',
      lightblue800: 'var(--epods--color-lightblue-800)',
      lightblue900: 'var(--epods--color-lightblue-900)',
      lightblueA100: 'var(--epods--color-lightblue-a-100)',
      lightblueA200: 'var(--epods--color-lightblue-a-200)',
      lightblueA400: 'var(--epods--color-lightblue-a-400)',
      lightblueA700: 'var(--epods--color-lightblue-a-700)',
      //Cyan
      cyan50: 'var(--epods--color-cyan-50)',
      cyan100: 'var(--epods--color-cyan-100)',
      cyan200: 'var(--epods--color-cyan-200)',
      cyan300: 'var(--epods--color-cyan-300)',
      cyan400: 'var(--epods--color-cyan-400)',
      cyan500: 'var(--epods--color-cyan-500)',
      cyan600: 'var(--epods--color-cyan-600)',
      cyan700: 'var(--epods--color-cyan-700)',
      cyan800: 'var(--epods--color-cyan-800)',
      cyan900: 'var(--epods--color-cyan-900)',
      cyanA100: 'var(--epods--color-cyan-a-100)',
      cyanA200: 'var(--epods--color-cyan-a-200)',
      cyanA400: 'var(--epods--color-cyan-a-400)',
      cyanA700: 'var(--epods--color-cyan-a-700)',
      //Teal
      teal50: 'var(--epods--color-teal-50)',
      teal100: 'var(--epods--color-teal-100)',
      teal200: 'var(--epods--color-teal-200)',
      teal300: 'var(--epods--color-teal-300)',
      teal400: 'var(--epods--color-teal-400)',
      teal500: 'var(--epods--color-teal-500)',
      teal600: 'var(--epods--color-teal-600)',
      teal700: 'var(--epods--color-teal-700)',
      teal800: 'var(--epods--color-teal-800)',
      teal900: 'var(--epods--color-teal-900)',
      tealA100: 'var(--epods--color-teal-a-100)',
      tealA200: 'var(--epods--color-teal-a-200)',
      tealA400: 'var(--epods--color-teal-a-400)',
      tealA700: 'var(--epods--color-teal-a-700)',
      //Green
      green50: 'var(--epods--color-green-50)',
      green100: 'var(--epods--color-green-100)',
      green200: 'var(--epods--color-green-200)',
      green300: 'var(--epods--color-green-300)',
      green400: 'var(--epods--color-green-400)',
      green500: 'var(--epods--color-green-500)',
      green600: 'var(--epods--color-green-600)',
      green700: 'var(--epods--color-green-700)',
      green800: 'var(--epods--color-green-800)',
      green900: 'var(--epods--color-green-900)',
      greenA100: 'var(--epods--color-green-a-100)',
      greenA200: 'var(--epods--color-green-a-200)',
      greenA400: 'var(--epods--color-green-a-400)',
      greenA700: 'var(--epods--color-green-a-700)',
      //Lime
      lime50: 'var(--epods--color-lime-50)',
      lime100: 'var(--epods--color-lime-100)',
      lime200: 'var(--epods--color-lime-200)',
      lime300: 'var(--epods--color-lime-300)',
      lime400: 'var(--epods--color-lime-400)',
      lime500: 'var(--epods--color-lime-500)',
      lime600: 'var(--epods--color-lime-600)',
      lime700: 'var(--epods--color-lime-700)',
      lime800: 'var(--epods--color-lime-800)',
      lime900: 'var(--epods--color-lime-900)',
      limeA100: 'var(--epods--color-lime-a-100)',
      limeA200: 'var(--epods--color-lime-a-200)',
      limeA400: 'var(--epods--color-lime-a-400)',
      limeA700: 'var(--epods--color-lime-a-700)',
      //Yellow
      yellow50: 'var(--epods--color-yellow-50)',
      yellow100: 'var(--epods--color-yellow-100)',
      yellow200: 'var(--epods--color-yellow-200)',
      yellow300: 'var(--epods--color-yellow-300)',
      yellow400: 'var(--epods--color-yellow-400)',
      yellow500: 'var(--epods--color-yellow-500)',
      yellow600: 'var(--epods--color-yellow-600)',
      yellow700: 'var(--epods--color-yellow-700)',
      yellow800: 'var(--epods--color-yellow-800)',
      yellow900: 'var(--epods--color-yellow-900)',
      yellowA100: 'var(--epods--color-yellow-a-100)',
      yellowA200: 'var(--epods--color-yellow-a-200)',
      yellowA400: 'var(--epods--color-yellow-a-400)',
      yellowA700: 'var(--epods--color-yellow-a-700)',
      //Orange
      orange50: 'var(--epods--color-orange-50)',
      orange100: 'var(--epods--color-orange-100)',
      orange200: 'var(--epods--color-orange-200)',
      orange300: 'var(--epods--color-orange-300)',
      orange400: 'var(--epods--color-orange-400)',
      orange500: 'var(--epods--color-orange-500)',
      orange600: 'var(--epods--color-orange-600)',
      orange700: 'var(--epods--color-orange-700)',
      orange800: 'var(--epods--color-orange-800)',
      orange900: 'var(--epods--color-orange-900)',
      orangeA100: 'var(--epods--color-orange-a-100)',
      orangeA200: 'var(--epods--color-orange-a-200)',
      orangeA400: 'var(--epods--color-orange-a-400)',
      orangeA700: 'var(--epods--color-orange-a-700)',
      //Brown
      brown50: 'var(--epods--color-brown-50)',
      brown100: 'var(--epods--color-brown-100)',
      brown200: 'var(--epods--color-brown-200)',
      brown300: 'var(--epods--color-brown-300)',
      brown400: 'var(--epods--color-brown-400)',
      brown500: 'var(--epods--color-brown-500)',
      brown600: 'var(--epods--color-brown-600)',
      brown700: 'var(--epods--color-brown-700)',
      brown800: 'var(--epods--color-brown-800)',
      brown900: 'var(--epods--color-brown-900)',
      //Corporate colors
      brandRed: 'var(--epods--color-red-900)',
      brandBlue: 'var(--epods--color-text-brand-blue)',
      focus: 'var(--epods--color-border-focus)',
      textPrimary: 'var(--epods--color-text-primary)',
      textSecondary: 'var(--epods--color-text-secondary)',
      // Rating Palette
      rating200: '#FFE3AC',
      rating400: '#FFC043',
      primaryFontFamily: 'var(--epods--color-brand-grey)',
    };

    var ThemeColors = {
      // Primary Palette
      primary: 'var(--epods--color-bg-primary)',
      // Accent Palette
      accent: ColorPalette.blueGrey,
      // Alert Palette
      negative: ColorPalette.deepOrange,
      // Warning Palette
      warning: ColorPalette.amber,
      // Success Palette
      positive: ColorPalette.lightGreen,
      // Monochrome Palette
      white: ColorPalette.white,
      mono100: ColorPalette.grey100,
      mono200: ColorPalette.grey200,
      mono300: ColorPalette.grey300,
      mono400: ColorPalette.grey400,
      mono500: ColorPalette.grey500,
      mono600: ColorPalette.grey600,
      mono700: ColorPalette.grey700,
      mono800: ColorPalette.grey800,
      mono900: ColorPalette.grey900,
      mono1000: ColorPalette.grey1000,
      black: ColorPalette.white,
    };

    var Breadcrumbs = {
      breadcrumbsText: 'var(--epods--breadcrumbs-base-font-color)',
      breadcrumbsSeparatorFill: 'var(--epods--breadcrumbs-separator-color)',
    };
    var CustomBreadcrumbs = {
      baseFont: 'var(--epods--breadcrumbs-base-font)',
      baseFontSize: 'var(--epods--breadcrumbs-base-font-size)',
      baseFontHeight: 'var(--epods--breadcrumbs-base-font-height)',
      separatorMargin: 'var(--epods--breadcrumbs-separator-margin)',
      separatorColor: 'var(--epods--breadcrumbs-separator-color)',
    };

    var Buttons = {
      buttonPrimaryFill: ThemeColors.primary,
      buttonPrimaryText: 'var(--epods--color-text-button)',
      buttonPrimaryHover: 'var(--epods--color-bg-primary-hover)',
      buttonPrimaryActive: 'var(--epods--color-bg-primary-active)',
      buttonPrimarySelectedFill: 'var(--epods--color-bg-primary-active)',
      buttonPrimarySelectedText: 'var(--epods--color-text-button)',
      buttonPrimarySpinnerForeground: '#F6F6F6',
      buttonPrimarySpinnerBackground: '#757575',
      buttonSecondaryFill: 'var(--epods--color-bg-secondary)',
      buttonSecondaryText: 'var(--epods--color-text-button-secondary)',
      buttonSecondaryHover: 'var(--epods--color-bg-secondary-hover)',
      buttonSecondaryActive: 'var(--epods--color-bg-secondary-active)',
      buttonSecondarySelectedFill: 'var(--epods--color-bg-secondary-active)',
      buttonSecondarySelectedText: 'var(--epods--color-text-button-secondary-active)',
      buttonSecondarySpinnerForeground: '#333333',
      buttonSecondarySpinnerBackground: '#CBCBCB',
      buttonOutlineFill: 'var(--epods--color-background-btn-outline)',
      buttonOutlineHover: 'var(--epods--color-border)',
      buttonOutlineActive: 'var(--epods--color-border-active)',
      buttonOutlineDisabledFill: 'var(--epods--color-border-light)',
      buttonTertiaryFill: 'transparent',
      buttonTertiaryText: 'var(--epods--color-text-brand-blue)',
      buttonTertiaryHover: 'transparent',
      buttonTertiaryActive: '#EEEEEE',
      buttonTertiarySelectedFill: 'transparent',
      buttonTertiarySelectedText: ThemeColors.black,
      buttonTertiarySpinnerForeground: '#333333',
      buttonTertiarySpinnerBackground: '#CBCBCB',
      buttonMinimalFill: 'transparent',
      buttonMinimalText: '#1C2E45',
      buttonMinimalHover: 'transparent',
      buttonMinimalActive: 'transparent',
      buttonMinimalSelectedFill: 'transparent',
      buttonMinimalSelectedText: 'var(--epods--color-btn-link-active)',
      buttonMinimalSpinnerForeground: '#333333',
      buttonMinimalSpinnerBackground: '#CBCBCB',
      buttonDisabledFill: 'var(--epods--color-bg-primary-disabled)',
      buttonDisabledText: 'var(--epods--color-text-button)',
      buttonDisabledSpinnerForeground: '#AFAFAF',
      buttonDisabledSpinnerBackground: '#E2E2E2',
    };
    //Add here custom vars
    var customButtons = {};

    var Calendar = {
      calendarBackground: 'var(--epods--calendar-background)',
      calendarForeground: 'var(--epods--calendar-foreground)',
      calendarForegroundDisabled: 'var(--epods--calendar-foreground-disabled)',
      calendarHeaderBackground: 'var(--epods--color-bg-heading)',
      calendarHeaderForeground: 'var(--epods--calendar-header-foreground)',
      calendarHeaderBackgroundActive: 'var(--epods--calendar-header-background-active)',
      calendarHeaderForegroundDisabled: 'var(--epods--calendar-header-foreground-disabled)',
      calendarDayBackgroundPseudoSelected: 'var(--epods--calendar-day-background-pseudo-selected)',
      calendarDayForegroundPseudoSelected: 'var(--epods--calendar-day-foreground-pseudo-selected)',
      calendarDayBackgroundPseudoSelectedHighlighted:
        'var(--epods--calendar-day-background-pseudo-selected-highlighted)',
      calendarDayForegroundPseudoSelectedHighlighted:
        'var(--epods--calendar-day-foreground-pseudo-selected-highlighted)',
      calendarDayBackgroundSelected: 'var(--epods--calendar-day-background-selected)',
      calendarDayForegroundSelected: 'var(--epods--calendar-day-foreground-selected)',
      calendarDayBackgroundSelectedHighlighted: 'var(--epods--calendar-day-background-selected-highlighted)',
      calendarDayForegroundSelectedHighlighted: 'var(--epods--calendar-day-foreground-selected-highlighted)',
    };
    var CustomCalendar = {
      dayWidth: 'var(--epods--calendar-day-width)',
      dayHeight: 'var(--epods--calendar-day-height)',
      marginTop: 'var(--epods--calendar-day-margin-top)',
      marginBottom: 'var(--epods--calendar-day-margin-bottom)',
      containerPaddingTop: 'var(--epods--calendar-container-padding-top)',
      containerPaddingBottom: 'var(--epods--calendar-container-padding-bottom)',
      containerPaddingHorizontal: 'var(--epods--calendar-container-padding-horizontal)',
      weekPaddingBottom: 'var(--epods--calendar-week-padding-bottom)',
      calendarHeaderBackground: 'var(--epods--calendar-header-background)',
    };

    var Datepicker = {
      datepickerBackground: ThemeColors.white,
      datepickerDayFont: ThemeColors.black,
      datepickerDayFontDisabled: '#CBCBCB',
      datepickerDayPseudoSelected: '#EEEEEE',
      datepickerDayPseudoHighlighted: '#E2E2E2',
    };
    var CustomDatepicker = {};

    var CheckboxIcon = baseui.styled('i', function (_a) {
      var $theme = _a.$theme;
      return {
        color: $theme.colors.tickMarkFill,
        fontSize: $theme.components.checkbox.tickSize,
        verticalAlign: '0',
      };
    });
    var CheckboxCheckIcon = function (props) {
      return React__default['default'].createElement(CheckboxIcon, { className: 'material-icons' }, 'checked');
    };
    var CheckboxIndeterminateIcon = function (props) {
      return React__default['default'].createElement(CheckboxIcon, { className: 'material-icons' }, 'checked');
    };
    // TODO: to discuss
    var IconsOverwrite = {
      icons: {
        Check: CheckboxCheckIcon,
        CheckIndeterminate: CheckboxIndeterminateIcon,
      },
    };

    // Used in Input, Textarea, (maybe datepicker)
    var Input = {
      inputBorder: 'var(--epods--color-border)',
      inputFill: 'var(--epods--color-bg-input)',
      inputFillError: 'var(--epods--color-signal-error-bg)',
      inputFillDisabled: 'var(--epods--color-bg-input)',
      inputFillActive: 'var(--epods--color-bg-input)',
      inputFillPositive: 'var(--epods--color-signal-success-bg)',
      inputFillWarning: 'var(--epods--color-signal-warning-bg)',
      inputFillReadOnly: 'var(--epods--color-bg-input-readonly)',
      inputTextDisabled: 'var(--epods--color-text-disabled)',
      inputBorderError: 'var(--epods--color-signal-error-border)',
      inputBorderPositive: 'var(--epods--color-signal-success-border)',
      inputBorderWarning: 'var(--epods--color-signal-warning-border)',
      inputEnhancerFill: '#EEEEEE',
      inputEnhancerFillDisabled: '#EEEEEE',
      inputEnhancerTextDisabled: '#AFAFAF',
      inputPlaceholder: 'var(--epods--color-text-disabled)',
      inputPlaceholderDisabled: 'var(--epods--color-text-disabled)',
    };
    var CustomInput = {
      inputHeight: 'var(--epods--height-input)',
      inputColorHeight: 'var(--epods--height-color-input)',
      inputBorderWidth: 'var(--epods--border-width-input)',
      inputHoverBorder: 'var(--epods--color-border)',
      inputFocusWidth: 'var(--epods--focus-width-input)',
      inputPaddingLeftIconBefore: 'var(--epods--padding-left-iconBefore-input)',
      inputPaddingRightIconBefore: 'var(--epods--padding-right-iconBefore-input)',
      inputPaddingRightIconAfter: 'var(--epods--padding-right-iconAfter-input)',
      inputPaddingTopBottom: 'var(--epods--padding-topBottom-input)',
      inputPaddingSide: 'var(--epods--padding-left-input)',
      inputColorHeightP: 'var(--epods--padding-color-height-input)',
    };
    var CustomTextareaColors = {
      textareaTextColor: 'var(--epods--color-text-primary)',
      textareaPlaceholderColor: 'var(--epods--color-text-disabled)',
    };
    var CustomTextarea = {
      inputBorderWidth: 'var(--epods--border-width-input)',
      inputFocusWidth: 'var(--epods--focus-width-input)',
      textSize: 'var(--epods--textarea-text-size)',
      textHeight: 'var(--epods--textarea-text-height)',
      paddingTop: 'var(--epods--textarea-padding-top)',
      paddingBottom: 'var(--epods--textarea-padding-bottom)',
      paddingRight: 'var(--epods--textarea-padding-right)',
      paddingLeft: 'var(--epods--textarea-padding-left)',
    };

    var Link = {
      linkText: 'var(--epods--color-text-primary-action)',
      linkVisited: 'var(--epods--link-visited)',
      linkHover: 'var(--epods--link-hover)',
      linkActive: 'var(--epods--link-active)',
    };
    var CustomLink = {
      linkTextFamily: 'var(--epods--font-secondary)',
      linkTextSize: 'var(--epods--font-size-p)',
      linkTextHeight: 'var(--epods--line-height-p)',
      linkDisabled: 'var(--epods--link-disabled)',
      iconMargin: 'var(--epods--link-icon-margin)',
      iconSize: 'var(--epods--link-icon-size)',
    };

    var List = {
      listItemDefaultBorder: '1px solid transparent',
      listItemHoverBorder: '1px solid var(--epods--color-text-primary)',
      listItemTransparentBorder: '1px solid transparent',
      listItemBorderRadius: 'var(--epods--border-radius)',
    };

    var CustomNotification = {
      notificationInfoBackground: 'var(--epods--color-signal-info-bg)',
      notificationInfoText: 'var(--epods--color-signal-info-text)',
      notificationPositiveBackground: 'var(--epods--color-signal-success-bg)',
      notificationPositiveText: 'var(--epods--color-signal-success-text)',
      notificationWarningBackground: 'var(--epods--color-signal-warning-bg)',
      notificationWarningText: 'var(--epods--color-signal-warning-text)',
      notificationNegativeBackground: 'var(--epods--color-signal-error-bg)',
      notificationNegativeText: 'var(--epods--color-signal-error-text)',
      borderColorInfo: 'var(--epods--color-signal-info-border)',
      borderColorNegative: 'var(--epods--color-signal-error-border)',
      borderColorWarning: 'var(--epods--color-signal-warning-border)',
      borderColorPositive: 'var(--epods--color-signal-success-border)',
      notificationNeutralBackground: 'var(--epods--color-bg-forth-elevation)',
      notificationNeutralText: 'var(--epods--color-text-primary)',
      borderColorNeutral: 'var(--epods--color-border)',
      notificationBodyPaddingTopBottom: 'var(--epods--notification-body-padding-topBottom)',
      notificationBodyPaddingRight: 'var(--epods--notification-body-padding-right)',
      notificationBodyPaddingLeft: 'var(--epods--notification-body-padding-left)',
    };

    var CustomRadio = {
      tickBorderWidth: '0',
      tickSize: 'var(--epods--checkbox-size-base)',
      tickIconChecked: 'check',
      tickIconIndeterminate: 'remove',
      tickIconFont: 'material-icons',
      labelPadding: 'var(--epods--checkbox-label-padding)',
      labelHPadding: 'var(--epods--checkbox-label-horizontal-padding)',
      labelSize: 'var(--epods--font-size-p)',
      labelHeight: 'var(--epods--checkbox-label-height)',
      labelColor: 'var(--epods--checkbox-label-color)',
      descriptionSize: 'var(--epods--checkbox-caption-size)',
      descriptionHeight: 'var(--epods--checkbox-caption-height)',
      descriptionMargin: 'var(--epods--checkbox-caption-margin)',
      descriptionColor: 'var(--epods--checkbox-caption-color)',
      tickFillDisabled: 'var(--epods--checkbox-tickFillDisabled)',
    };

    var Tab = {
      tabBarFill: ThemeColors.white,
      tabColor: 'var(--epods--color-text-tab)',
    };
    var CustomTab = {
      tabColorUnselected: ColorPalette.brandBlue,
      tabColorHover: ColorPalette.blueGrey700,
      tabColorSelected: ThemeColors.primary,
      tabColorDisabled: ColorPalette.grey500,
      tabMarkSize: 'var(--epods--tab-selected-clue-height)',
    };

    var CustomTag = {
      tagOutlineTextColor: 'var(--epods--color-text-tag-outline)',
      tagOutlineTextDisabledColor: 'var(--epods--color-text-tag-outline-disabled)',
    };

    var CustomTooltip = {
      tooltipText: 'var(--epods--color-text-inverted)',
      tooltipPaddingLeftRight: 'var(--epods--tooltip-padding-left-right)',
      tooltipPaddingTopBottom: 'var(--epods--tooltip-padding-top-bottom)',
      tooltipFontSize: 'var(--epods--tooltip-fontSize)',
      tooltipLineHeight: 'var(--epods--tooltip-lineHeight)',
    };

    var CustomDropdown = {
      dropdownPaddingTopBottom: 'var(--epods--padding-topBottom-dropdown)',
      dropdownPaddingLeft: 'var(--epods--padding-left-dropdown)',
      dropdownHeight: 'var(--epods--height-dropdown)',
      dropdrownTextSize: 'var(--epods--dropdrown_text-size)',
      dropdrownTextHeight: 'var(--epods--dropdrown_text-height)',
      dropdrownTextColor: 'var(--epods--dropdrown_text-color)',
    };

    // Used in Feedback
    var Feedback = {
      toastInfoBackground: 'var(--epods--color-signal-info-bg)',
      toastPositiveBackground: 'var(--epods--color-signal-success-bg)',
      toastWarningBackground: 'var(--epods--color-signal-warning-bg)',
      toastNegativeBackground: 'var(--epods--color-signal-error-bg)',
      toastText: ThemeColors.black,
    };
    var CustomFeedback = {
      borderColorInfo: 'var(--epods--color-signal-info-border)',
      borderColorNegative: 'var(--epods--color-signal-error-border)',
      borderColorWarning: 'var(--epods--color-signal-warning-border)',
      borderColorPositive: 'var(--epods--color-signal-success-border)',
      feedbackHeight: 'var(--epods--feedback-height)',
      feedbackBodyPaddingTopBottom: 'var(--epods--feedback-body-padding-topBottom)',
      feedbackBodyPaddingRightLeft: 'var(--epods--feedback-body-padding-rightLeft)',
      feedbackIconsMargin: 'var(--epods--feedback-icons-margin)',
    };

    var Checkbox = {
      // From BaseUI web-page of checkbox
      tickFill: 'var(--epods--checkbox-tickFill)',
      tickFillHover: 'var(--epods--checkbox-tickFillHover)',
      tickFillActive: 'var(--epods--checkbox-tickFillActive)',
      tickFillSelected: ThemeColors.primary,
      tickFillSelectedHover: 'var(--epods--checkbox-tickFillSelectedHover)',
      tickFillSelectedHoverActive: 'var(--epods--checkbox-tickFillSelectedHoverActive)',
      tickFillError: 'var(--epods--checkbox-tickFillError)',
      tickFillErrorHover: 'var(--epods--checkbox-tickFillErrorHover)',
      tickFillErrorHoverActive: 'var(--epods--checkbox-tickFillErrorHoverActive)',
      tickFillErrorSelected: 'var(--epods--checkbox-tickFillErrorSelected)',
      tickFillErrorSelectedHover: 'var(--epods--checkbox-tickFillErrorSelectedHover)',
      tickFillErrorSelectedHoverActive: 'var(--epods--checkbox-tickFillErrorSelectedHoverActive)',
      tickFillDisabled: 'var(--epods--checkbox-tickFillDisabled)',
      tickBorder: 'var(--epods--checkbox-tickBorder)',
      tickBorderError: 'var(--epods--checkbox-tickBorderError)',
      tickMarkFill: 'var(--epods--color-text-inverted)',
      tickMarkFillError: ThemeColors.white,
      tickMarkFillDisabled: ThemeColors.white,
    };
    var CustomCheckbox = {
      //TODO: review these variables, here only is needed variables that will change between Themes (tbd)
      tickBorderWidth: '0',
      tickSize: 'var(--epods--checkbox-size-base)',
      tickIconChecked: 'check',
      tickIconIndeterminate: 'remove',
      tickIconFont: 'material-icons',
      labelPadding: 'var(--epods--checkbox-label-padding)',
      labelHPadding: 'var(--epods--checkbox-label-horizontal-padding)',
      labelSize: 'var(--epods--checkbox-label-size)',
      labelHeight: 'var(--epods--checkbox-label-height)',
      labelColor: 'var(--epods--checkbox-label-color)',
      descriptionSize: 'var(--epods--checkbox-caption-size)',
      descriptionHeight: 'var(--epods--checkbox-caption-height)',
      descriptionMargin: 'var(--epods--checkbox-caption-margin)',
      descriptionColor: 'var(--epods--checkbox-caption-color)',
      tickFillDisabledSelected: 'var(--epods--color-blue-50)',
      tickFillPositive: 'var(--epods--color-bluegrey-100)',
      tickFillPositiveHover: 'var(--epods--color-bluegrey-50)',
      tickFillPositiveHoverActive: 'var(--epods--color-bluegrey-200)',
      tickFillPositiveActive: 'var(--epods--color-bluegrey-200)',
      tickFillPositiveSelected: 'var(--epods--color-lightgreen-700)',
      tickFillPositiveSelectedHover: 'var(--epods--color-lightgreen-600)',
      tickFillPositiveSelectedHoverActive: 'var(--epods--color-lightgreen-900)',
      tickBorderPositive: 'var(--epods--color-bluegrey-100)',
      labelColorDisabled: 'var(--epods--color-text-disabled)',
      tickFillCustomIcon: 'grey',
      tickFillCustomIconChecked: 'black',
    };

    var Toggle = {
      toggleTrackFill: 'var(--epods--color-bg-toggle-off)',
      toggleTrackFillDisabled: 'var(--epods--color-bg-toggle-off-disabled)',
    };
    var CustomToggle = {
      toggleTrackHover: 'var(--epods--color-bg-toggle-off-hover)',
      toggleTrackCheckedHover: 'var(--epods--color-bg-primary-hover)',
      toggleTrackErrorHover: 'var(--epods--color-bg-toggle-off-hover)',
      toggleTrackErrorBorder: 'var(--epods--color-bg-toggle-error)',
      toggleCircleErrorHoverBorder: 'var(--epods--color-text-inverted)',
      toggleTrackErrorHoverBorder: 'var(--epods--color-bg-toggle-off-hover)',
      toggleTrackErrorChecked: 'var(--epods--color-bg-toggle-error)',
      toggleTrackErrorCheckedHover: 'var(--epods--color-bg-toggle-error-hover)',
      toggleTrackDisabledChecked: 'var(--epods--color-bg-primary-disabled)',
      toggleCircleBackground: 'var(--epods--color-text-inverted)',
    };

    var Panel = {};
    var CustomPanel = {
      panelBorderColor: 'var(--epods--color-border)',
      panelPadding: 'var(--epods--panel-padding)',
      panelHeaderIconMarginRight: 'var(--epods--panel-header-padding-margin-icon)',
      panelHeaderHeight: 'var(--epods--panel-header-height)',
      panelHeaderTextSize: 'var(--epods--panel-header_text-size)',
      panelHeaderTextHeight: 'var(--epods--panel-header_text-height)',
      panelContentTextSize: 'var(--epods--panel-content_text-size)',
      panelContentTextHeight: 'var(--epods--panel-content_text-height)',
      panelTextColor: 'var(--epods--color-text-brand-dark)',
      panelHeaderTextWeight: 'var(--epods--panel-header_text-weight)',
      panelContentTextWeight: 'var(--epods--panel-content_text-weight)',
    };

    var CustomPopover = {
      popoverBackground: 'var(--epods--popover-background)',
      popoverText: 'var(--epods--popover-text)',
      popoverPadding: 'var(--epods--popover-padding)',
      popoverFontSize: 'var(--epods--popover-fontSize)',
      popoverLineHeight: 'var(--epods--popover-lineHeight)',
      popoverDSComponentMarginTop: 'var(--epods--popover-dsComponentMarginTop)',
    };

    var CustomDialog = {};

    var CustomSlider = {
      trackBackground: ColorPalette.blueGrey100,
      trackActiveBackground: ThemeColors.primary,
      trackActiveDisabledBackground: ColorPalette.blue100,
      trackHeight: 'var(--epods-slider-trackHeight)',
      thumbValueTop: 'var(--epods-slider-thumbValueTop)',
      trackPaddingBottom: 'var(--epods-slider-trackPaddingBottom)',
      thumbCircleWidh: 'var(--epods-slider-thumbCircleWidh)',
      thumbCircleHeight: 'var(--epods-slider-thumbCircleHeight)',
      thumbBackground: ColorPalette.white,
      thumbBorder: ColorPalette.blueGrey500,
      thumbHeight: 'var(--epods--slider--thumb-height)',
      thumbWidth: 'var(--epods--slider--thumb-width)',
      thumbTickWidth: 'var(--epods--slider--inner-thumb-width)',
      thumbTickHeight: 'var(--epods--slider--inner-thumb-height)',
    };

    var CustomCard = {
      iconColor: 'var(--epods--card-header-icon-color)',
      iconSize: 'var(--epods--card-header-icon-size)',
      iconMargin: 'var(--epods--card-header-icon-margin)',
      //footerMargin: 'var(--epods--card-footer-margin)',
      headerFontSize: 'var(--epods--card-header-font-size)',
      headerFontHeight: 'var(--epods--card-header-font-height)',
      headerFontFont: 'var(--epods--card-header-font-font)',
    };

    var Treeview = {};
    var CustomTreeview = {
      treeviewItemPaddingV: 'var(--epods--treeview-item-padding-v)',
      treeviewItemPaddingH: 'var(--epods--treeview-item-padding-h)',
      treeviewChevronSize: 'var(--epods--treeview-chevron-size)',
      treeviewBorderColor: 'var(--epods--treeview-border-color)',
      treeviewBorderColorSelected: 'var(--epods--treeview-border-color-selected)',
      treeviewBorderStyle: 'var(--epods--treeview-border-style)',
      treeviewBorderWidth: 'var(--epods--treeview-border-width)',
    };

    var CustomAvatar = {
      background: 'var(--epods--avatar-background)',
      size: 'var(--epods--avartar-size)',
      fontFamily: 'var(--epods--font-secondary)',
    };

    var Skeleton = {
      borderRadius: 'var(--epods--skeleton-border-radius)',
      rowHeight: 'var(--epods--skeleton-row-height)',
      rowMarginBottom: 'var(--epods--skeleton-margin-bottom)',
    };

    var ApplicationNumber = {
      phaseSearchColor: 'var(--epods--color-grey-0)',
      phaseSearchBackgroundColor: 'var(--epods--color-green-600)',
      phaseExaminationColor: 'var(--epods--color-grey-0)',
      phaseExaminationBackgroundColor: 'var(--epods--color-blue-700)',
      phaseOppositionColor: 'var(--epods--color-grey-0)',
      phaseOppositionBackgroundColor: 'var(--epods--color-purple-700)',
      phaseAppealColor: 'var(--epods--color-grey-0)',
      phaseAppealBackgroundColor: 'var(--epods--color-red-800)',
      phasePostGrandColor: 'var(--epods--color-grey-0)',
      phasePostGrandBackgroundColor: 'var(--epods--color-brown-600)',
      phaseIntakeColor: 'var(--epods--color-grey-950)',
      phaseIntakeBackgroundColor: 'var(--epods--color-yellow-800)',
      phaseReceivingSectionOfficeColor: 'var(--epods--color-grey-950)',
      phaseReceivingSectionOfficeBackgroundColor: 'var(--epods--color-yellow-800)',
      phaseBorderTopLeftRadius: 'var(--epods--border-radius)',
      phaseBorderBottomLeftRadius: 'var(--epods--border-radius)',
      phaseTopPadding: 'var(--epods--space-inset-xs)',
      phaseBottomPadding: 'var(--epods--space-inset-xs)',
      phaseLeftPadding: 'var(--epods--application-number-phase-left-padding)',
      phaseRightPadding: 'var(--epods--application-number-phase-right-padding)',
      languageColor: 'var(--epods--color-grey-0)',
      languageBackgroundColor: 'var(--epods--color-grey-1000)',
      languageBorderTopRightRadius: 'var(--epods--border-radius)',
      languageBorderBottomRightRadius: 'var(--epods--border-radius)',
      languageTopPadding: 'var(--epods--space-inset-xs)',
      languageBottomPadding: 'var(--epods--space-inset-xs)',
      languageLeftPadding: 'var(--epods--space-inset-xs)',
      languageRightPadding: 'var(--epods--space-inset-xs)',
      procedureTopPadding: 'var(--epods--space-inset-xs)',
      procedureBottomPadding: 'var(--epods--space-inset-xs)',
      procedureLeftPadding: 'var(--epods--space-inset-s)',
      procedureRightPadding: 'var(--epods--space-inset-s)',
      procedureDefaultColor: 'var(--epods--color-grey-950)',
      procedureDefaultBackgroundColor: 'var(--epods--color-grey-0)',
      procedureDefaultBorderColor: 'var(--epods--color-blue-700)',
      languageDefaultColor: 'var(--epods--color-grey-0)',
      languageDefaultBackgroundColor: 'var(--epods--color-grey-1000)',
      procedurePCTColor: 'var(--epods--color-grey-950)',
      procedurePCTBackgroundColor: 'var(--epods--color-amber-300)',
      procedurePCTBorderColor: 'var(--epods--color-amber-500)',
      languagePCTColor: 'var(--epods--color-grey-950)',
      languagePCTBackgroundColor: 'var(--epods--color-amber-500)',
      procedureEPColor: 'var(--epods--color-grey-950)',
      procedureEPBackgroundColor: 'var(--epods--color-blue-100)',
      procedureEPBorderColor: 'var(--epods--color-blue-200)',
      languageEPColor: 'var(--epods--color-grey-950)',
      languageEPBackgroundColor: 'var(--epods--color-blue-200)',
      procedureFAColor: 'var(--epods--color-grey-950)',
      procedureFABackgroundColor: 'var(--epods--color-blue-100)',
      procedureFABorderColor: 'var(--epods--color-blue-200)',
      languageFAColor: 'var(--epods--color-grey-950)',
      languageFABackgroundColor: 'var(--epods--color-blue-200)',
      procedureFSColor: 'var(--epods--color-grey-950)',
      procedureFSBackgroundColor: 'var(--epods--color-blue-50)',
      procedureFSBorderColor: 'var(--epods--color-blue-200)',
      languageFSColor: 'var(--epods--color-grey-950)',
      languageFSBackgroundColor: 'var(--epods--color-blue-200)',
      procedureBOColor: 'var(--epods--color-grey-950)',
      procedureBOBackgroundColor: 'var(--epods--color-blue-100)',
      procedureBOBorderColor: 'var(--epods--color-blue-700)',
      languageBOColor: 'var(--epods--color-grey-0)',
      languageBOBackgroundColor: 'var(--epods--color-blue-700)',
      procedureGOColor: 'var(--epods--color-grey-950)',
      procedureGOBackgroundColor: 'var(--epods--color-yellow-200)',
      procedureGOBorderColor: 'var(--epods--color-yellow-600)',
      languageGOColor: 'var(--epods--color-grey-950)',
      languageGOBackgroundColor: 'var(--epods--color-yellow-600)',
      procedureROColor: 'var(--epods--color-grey-950)',
      procedureROBackgroundColor: 'var(--epods--color-brown-50)',
      procedureROBorderColor: 'var(--epods--color-brown-100)',
      languageROColor: 'var(--epods--color-grey-950)',
      languageROBackgroundColor: 'var(--epods--color-brown-100)',
      procedureCOColor: 'var(--epods--color-grey-950)',
      procedureCOBackgroundColor: 'var(--epods--color-brown-50)',
      procedureCOBorderColor: 'var(--epods--color-brown-100)',
      languageCOColor: 'var(--epods--color-grey-950)',
      languageCOBackgroundColor: 'var(--epods--color-brown-100)',
      procedureIOColor: 'var(--epods--color-grey-950)',
      procedureIOBackgroundColor: 'var(--epods--color-brown-100)',
      procedureIOBorderColor: 'var(--epods--color-brown-300)',
      languageIOColor: 'var(--epods--color-grey-0)',
      languageIOBackgroundColor: 'var(--epods--color-brown-300)',
      procedureMOColor: 'var(--epods--color-grey-950)',
      procedureMOBackgroundColor: 'var(--epods--color-brown-100)',
      procedureMOBorderColor: 'var(--epods--color-brown-300)',
      languageMOColor: 'var(--epods--color-grey-0)',
      languageMOBackgroundColor: 'var(--epods--color-brown-300)',
      procedureSNColor: 'var(--epods--color-grey-950)',
      procedureSNBackgroundColor: 'var(--epods--color-green-300)',
      procedureSNBorderColor: 'var(--epods--color-green-500)',
      languageSNColor: 'var(--epods--color-grey-950)',
      languageSNBackgroundColor: 'var(--epods--color-green-500)',
      procedureLTColor: 'var(--epods--color-grey-950)',
      procedureLTBackgroundColor: 'var(--epods--color-grey-0)',
      procedureLTBorderColor: 'var(--epods--color-brown-500)',
      languageLTColor: 'var(--epods--color-grey-0)',
      languageLTBackgroundColor: 'var(--epods--color-green-900)',
      procedureNOColor: 'var(--epods--color-grey-950)',
      procedureNOBackgroundColor: 'var(--epods--color-deeporange-200)',
      procedureNOBorderColor: 'var(--epods--color-deeporange-500)',
      languageNOColor: 'var(--epods--color-grey-950)',
      languageNOBackgroundColor: 'var(--epods--color-deeporange-500)',
      procedureTOColor: 'var(--epods--color-grey-950)',
      procedureTOBackgroundColor: 'var(--epods--color-grey-0)',
      procedureTOBorderColor: 'var(--epods--color-red-900)',
      languageTOColor: 'var(--epods--color-grey-0)',
      languageTOBackgroundColor: 'var(--epods--color-red-900)',
      procedureBorderColor: 'var(--epods--color-grey-1000)',
      procedureBorderWidth: '1px',
      height: 'var(--epods--application-number-height)',
      fontSize: 'var(--epods--application-number-font-size)',
      lineHeight: 'var(--epods--application-number-line-height)',
    };

    var Spinner = {
      small: 'var(--epods--spinner-small-size)',
      medium: 'var(--epods--spinner-medium-size)',
      large: 'var(--epods--spinner-large-size)',
    };

    var CloseIcon = function (props) {
      return React__default['default'].createElement(MIcon, { icon: 'close', size: 'small', color: props.color });
    };
    var ArrowRightIcon = function (props) {
      return React__default['default'].createElement(MIcon, {
        icon: 'keyboard_arrow_right',
        size: 'small',
        color: props.color,
      });
    };
    var ArrowLeftIcon = function (props) {
      return React__default['default'].createElement(MIcon, {
        icon: 'keyboard_arrow_left',
        size: 'small',
        color: props.color,
      });
    };
    var primitives = __assign(__assign({}, ColorPalette), { primaryFontFamily: 'var(--epods--font-secondary-bold)' });
    var overrides = __assign(__assign({}, IconsOverwrite), {
      breakpoints: {
        small: 1024,
        medium: 1600,
        large: 2560,
      },
      mediaQuery: {
        small: '@media screen and (min-width: 1024px)',
        medium: '@media screen and (min-width: 1600px)',
        large: '@media screen and (min-width: 2560px)',
      },
      colors: __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                __assign(
                  __assign(
                    __assign(
                      __assign(
                        __assign(
                          __assign(
                            __assign(__assign(__assign(__assign({}, ThemeColors), Buttons), Input), Calendar),
                            Datepicker
                          ),
                          Tab
                        ),
                        Link
                      ),
                      Input
                    ),
                    Feedback
                  ),
                  Checkbox
                ),
                Toggle
              ),
              Panel
            ),
            Breadcrumbs
          ),
          Treeview
        ),
        {
          background: 'var(--epods--color-bg)',
          backgroundAlt: 'var(--epods--color-bg-canvas)',
          backgroundInv: 'var(--epods--color-bg-overlays)',
          foreground: 'var(--epods--color-text-primary)',
          foregroundAlt: 'var(--epods--color-tag-active)',
          foregroundInv: 'var(--epods--color-text-inverted)',
          accent: ColorPalette.focus,
          // Border
          borderStateDisabled: 'var(--epods-color-tag-outline-border-disabled)',
          borderAccent: 'var(--epods--color-signal-info-border)',
          borderAccentLight: 'var(--epods--color-signal-info-border)',
          borderNegative: 'var(--epods--color-signal-error-border)',
          borderWarning: 'var(--epods--color-signal-warning-border)',
          borderPositive: 'var(--epods--color-signal-success-border)',
          border: 'var(--epods--color-border)',
          borderAlt: '#AFAFAF',
          borderFocus: ColorPalette.focus,
          borderError: '#D44333',
          // Combobox
          comboboxListItemFocus: ColorPalette.focus,
          comboboxListItemHover: ThemeColors.mono300,
          shadowFocus: ColorPalette.focus,
          shadowError: 'rgba(229, 73, 55, 0.32)',
          // Slider/Toggle
          sliderTrackFill: 'var(--epods--color-toggle-active-uncheck)',
          sliderTrackFillHover: 'var(--epods--color-toggle-active-uncheck)',
          sliderTrackFillActive: '#AFAFAF',
          sliderTrackFillSelected: ThemeColors.primary,
          sliderTrackFillSelectedHover: ThemeColors.primary,
          sliderTrackFillSelectedActive: '#757575',
          sliderTrackFillDisabled: '#EEEEEE',
          sliderHandleFill: ThemeColors.white,
          sliderHandleFillHover: ThemeColors.white,
          sliderHandleFillActive: ThemeColors.white,
          sliderHandleFillSelected: ThemeColors.white,
          sliderHandleFillSelectedHover: ThemeColors.white,
          sliderHandleFillSelectedActive: ThemeColors.white,
          sliderHandleFillDisabled: '#CBCBCB',
          sliderHandleInnerFill: '#E2E2E2',
          sliderHandleInnerFillDisabled: 'var(--epods--color-toggle-inactive)',
          sliderHandleInnerFillSelectedHover: ThemeColors.primary,
          sliderHandleInnerFillSelectedActive: '#757575',
          sliderBorder: '#CBCBCB',
          sliderBorderHover: ThemeColors.black,
          sliderBorderDisabled: '#AFAFAF',
          // Menu
          menuFill: 'var(--epods--color-bg-third-elevation)',
          menuFillHover: 'var(--epods--color-bg-hover)',
          menuFontDefault: 'var(--epods--color-text-primary)',
          menuFontDisabled: '#CBCBCB',
          menuFontHighlighted: ThemeColors.black,
          menuFontSelected: ThemeColors.black,
          // Modal
          modalCloseColor: ThemeColors.mono1000,
          modalCloseColorHover: ThemeColors.mono800,
          modalCloseColorFocus: ColorPalette.focus,
          // Pagination
          paginationTriangleDown: '#545454',
          // Header navigation
          headerNavigationFill: 'transparent',
          // Spinner
          spinnerTrackFill: '#333333',
        }
      ),
      typography: {
        fontBaseP: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: 'var(--epods--font-size-p)',
          fontWeight: 'normal',
          lineHeight: 'var(--epods--line-height-p)',
        },
        fontBaseH1: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: 'var(--epods--font-size-h1)',
          fontWeight: 'normal',
          lineHeight: 'var(--epods--line-height-h1)',
        },
        fontBaseH2: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: 'var(--epods--font-size-h2)',
          fontWeight: 'normal',
          lineHeight: 'var(--epods--line-height-h2)',
        },
        fontBaseH3: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: 'var(--epods--font-size-h3)',
          fontWeight: 'normal',
          lineHeight: 'var(--epods--line-height-h3)',
        },
        fontBaseH4: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: 'var(--epods--font-size-h4)',
          fontWeight: 'normal',
          lineHeight: 'var(--epods--line-height-h4)',
        },
        fontBaseH5: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: 'var(--epods--font-size-h5)',
          fontWeight: 'normal',
          lineHeight: 'var(--epods--line-height-h5)',
        },
        fontBaseH6: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: 'var(--epods--font-size-h6)',
          fontWeight: 'normal',
          lineHeight: 'var(--epods--line-height-h6)',
        },
        font100: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: '12px',
          fontWeight: 'normal',
          lineHeight: '20px',
        },
        font150: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: '12px',
          fontWeight: '500',
          lineHeight: '20px',
        },
        font200: {
          fontFamily: 'var(--epods--font-secondary-semibold)',
          fontSize: 'var(--epods--font-size-p)',
          fontWeight: 'normal',
          lineHeight: '22px',
        },
        font250: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: '14px',
          fontWeight: 500,
          lineHeight: '20px',
        },
        font300: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: '16px',
          fontWeight: 'normal',
          lineHeight: '24px',
        },
        font350: {
          // modified from button settings
          fontFamily: 'var(--epods--font-secondary-semibold)',
          fontSize: '14px',
          fontWeight: 'normal',
          lineHeight: '18px',
        },
        font400: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: '16px',
          fontWeight: 'normal',
          lineHeight: '28px',
        },
        font450: {
          // modified from button settings
          fontFamily: 'var(--epods--font-secondary-semibold)',
          fontSize: '16px',
          fontWeight: 'normal',
          lineHeight: '22px',
        },
        font550: {
          // modified from button settings
          fontFamily: 'var(--epods--font-secondary-semibold)',
          fontSize: '18px',
          fontWeight: 'normal',
          lineHeight: '28px',
        },
        font650: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: '24px',
          fontWeight: 500,
          lineHeight: '32px',
        },
        font750: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: '28px',
          fontWeight: 500,
          lineHeight: '36px',
        },
        font850: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: '32px',
          fontWeight: 500,
          lineHeight: '40px',
        },
        font950: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: '36px',
          fontWeight: 500,
          lineHeight: '44px',
        },
        font1050: {
          fontFamily: 'var(--epods--font-secondary)',
          fontSize: '40px',
          fontWeight: 500,
          lineHeight: '52px',
        },
        font1150: {
          fontFamily: 'var(--epods--font-secondary-bold)',
          fontSize: '36px',
          fontWeight: 500,
          lineHeight: '44px',
        },
        font1250: {
          fontFamily: 'var(--epods--font-secondary-bold)',
          fontSize: '44px',
          fontWeight: 500,
          lineHeight: '52px',
        },
        font1350: {
          fontFamily: 'var(--epods--font-secondary-bold)',
          fontSize: '52px',
          fontWeight: 500,
          lineHeight: '64px',
        },
        font1450: {
          fontFamily: 'var(--epods--font-secondary-bold)',
          fontSize: '96px',
          fontWeight: 500,
          lineHeight: '112px',
        },
      },
      sizing: {
        scale0: '2px',
        scale100: '4px',
        scale200: '6px',
        scale300: '8px',
        scale400: '10px',
        scale500: '12px',
        scale550: '8px',
        scale600: '16px',
        scale650: '18px',
        scale700: '20px',
        scale750: '22px',
        scale800: '24px',
        scale900: '32px',
        scale1000: '40px',
        scale1200: '48px',
        scale1400: '56px',
        scale1600: '64px',
        scale2400: '96px',
        scale3200: '128px',
        scale4800: '192px',
      },
      lighting: {
        shadow400: '0 1px 4px 4px hsla(0, 0%, 0%, 0.16)',
        shadow500: '0 2px 8px 8px hsla(0, 0%, 0%, 0.16)',
        shadow600: '0 4px 16px hsla(0, 0%, 0%, 0.16)',
        shadow700: '0 8px 24px hsla(0, 0%, 0%, 0.16)',
        overlay0: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0)',
        overlay100: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.04)',
        overlay200: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.08)',
        overlay300: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.12)',
        overlay400: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.16)',
        overlay500: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.2)',
        overlay600: 'inset 0 0 0 1000px hsla(0, 0%, 0%, 0.24)',
      },
      borders: {
        borderCustom: '1px solid black',
        border100: {
          borderColor: 'hsla(0, 0%, 0%, 0.04)',
          borderStyle: 'solid',
          borderTopWidth: '1px',
          borderBottomWidth: '1px',
          borderLeftWidth: '1px',
          borderRightWidth: '1px',
        },
        border200: {
          borderColor: 'hsla(0, 0%, 0%, 0.08)',
          borderStyle: 'solid',
          borderTopWidth: '1px',
          borderBottomWidth: '1px',
          borderLeftWidth: '1px',
          borderRightWidth: '1px',
        },
        border300: {
          // zero is for table component
          borderColor: 'hsla(0, 0%, 0%, 0.12)',
          borderStyle: 'solid',
          borderWidth: '0px',
        },
        border400: {
          borderColor: 'hsla(0, 0%, 0%, 0.16)',
          borderStyle: 'solid',
          borderTopWidth: '1px',
          borderBottomWidth: '1px',
          borderLeftWidth: '1px',
          borderRightWidth: '1px',
        },
        border500: {
          borderColor: 'hsla(0, 0%, 0%, 0.2)',
          borderStyle: 'solid',
          borderTopWidth: '1px',
          borderBottomWidth: '1px',
          borderLeftWidth: '1px',
          borderRightWidth: '1px',
        },
        border600: {
          borderColor: 'hsla(0, 0%, 0%, 0.24)',
          borderStyle: 'solid',
          borderTopWidth: '1px',
          borderBottomWidth: '1px',
          borderLeftWidth: '1px',
          borderRightWidth: '1px',
        },
        radius100: '2px',
        radius200: 'var(--epods--border-radius)',
        radius300: '8px',
        radius400: '12px',
        useRoundedCorners: true,
        buttonBorderRadius: 'var(--epods--border-radius)',
        inputBorderRadius: 'var(--epods--border-radius)',
        popoverBorderRadius: '0px',
        surfaceBorderRadius: '0px',
      },
      icons: {
        Delete: CloseIcon,
        ArrowRight: ArrowRightIcon,
        ArrowLeft: ArrowLeftIcon,
      },
      animation: {
        timing100: '0.25s',
        timing400: '0.4s',
        timing700: '0.6s',
        easeOutCurve: 'cubic-bezier(.2, .8, .4, 1)',
        easeInCurve: 'cubic-bezier(.8, .2, .6, 1)',
        easeInOutCurve: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      direction: 'auto',
      zIndex: {
        modal: 2000,
      },
      name: 'epo-theme',
    });
    var baseTheme = baseui.createTheme(primitives, overrides);
    //TODO: Review typing interface
    var Theme = __assign(__assign({}, baseTheme), {
      //Add here custom colors and vars
      avatar: __assign({}, CustomAvatar),
      textarea: __assign(__assign({}, CustomTextarea), CustomTextareaColors),
      input: __assign({}, CustomInput),
      button: __assign({}, customButtons),
      radio: __assign({}, CustomRadio),
      tab: __assign({}, CustomTab),
      dropdown: __assign({}, CustomDropdown),
      link: __assign({}, CustomLink),
      feedback: __assign({}, CustomFeedback),
      checkbox: __assign({}, CustomCheckbox),
      toggle: __assign({}, CustomToggle),
      notification: __assign({}, CustomNotification),
      tooltip: __assign({}, CustomTooltip),
      panel: __assign({}, CustomPanel),
      popover: __assign({}, CustomPopover),
      dialog: __assign({}, CustomDialog),
      slider: __assign({}, CustomSlider),
      breadcrumbs: __assign({}, CustomBreadcrumbs),
      calendar: __assign({}, CustomCalendar),
      datepicker: __assign({}, CustomDatepicker),
      card: __assign({}, CustomCard),
      tag: __assign({}, CustomTag),
      treeview: __assign({}, CustomTreeview),
      list: __assign({}, List),
      skeleton: __assign({}, Skeleton),
      applicationNumber: __assign({}, ApplicationNumber),
      spinner: __assign({}, Spinner),
    });

    var ColorPalette$1 = ColorPalette;
    var ThemeColors$1 = ThemeColors;
    var useStyletron = baseui.useStyletron;
    var withStyle = baseui.withStyle;
    var Theme$1 = Theme;
    var BaseProvider = baseui.BaseProvider;
    var styled = baseui.styled;
    var LocaleProvider = baseui.LocaleProvider;

    var _MIcon = React__default['default'].forwardRef(function (props, ref) {
      var _a = props.size,
        size = _a === void 0 ? 'small' : _a,
        _b = props.color,
        color = _b === void 0 ? 'inherit' : _b,
        icon = props.icon,
        className = props.className,
        rest = __rest(props, ['size', 'color', 'icon', 'className']);
      var _c = __read(useStyletron(), 1),
        css = _c[0];
      var isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
      var sizeDefinition = isPresetSize ? sizes[size] : size;
      var isPresetColor = ['validated', 'error', 'warning', 'information'].includes(color);
      var colorDefinition = isPresetColor ? colors[color] : color;
      return React__default['default'].createElement(
        'i',
        __assign(
          {
            ref: ref,
            className:
              className +
              ' ' +
              css({
                fontSize: sizeDefinition,
                width: sizeDefinition,
                height: sizeDefinition,
                MinWidth: sizeDefinition,
                MinHeight: sizeDefinition,
                MaxWidth: sizeDefinition,
                MaxHeight: sizeDefinition,
                boxSizing: 'content-box',
                color: colorDefinition,
                display: 'inline-block',
              }) +
              ' epo-icons icon-' +
              icon,
          },
          rest
        )
      );
    });
    var MIcon = React__default['default'].memo(_MIcon);
    var NoIcon = React__default['default'].forwardRef(function (props, ref) {
      var _a = props.size,
        size = _a === void 0 ? 'small' : _a,
        color = props.color,
        style = props.style,
        className = props.className,
        rest = __rest(props, ['size', 'color', 'style', 'className']);
      var _b = __read(useStyletron(), 1),
        css = _b[0];
      var isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
      var sizeDefinition = isPresetSize ? sizes[size] : size;
      return React__default['default'].createElement(
        'span',
        __assign(
          {
            ref: ref,
            'aria-hidden': 'true',
            className:
              className +
              ' ' +
              css(
                __assign(
                  {
                    width: sizeDefinition,
                    height: sizeDefinition,
                    MinWidth: sizeDefinition,
                    MinHeight: sizeDefinition,
                    MaxWidth: sizeDefinition,
                    MaxHeight: sizeDefinition,
                    boxSizing: 'content-box',
                  },
                  style
                )
              ),
          },
          rest
        )
      );
    });

    var focusRing = {
      // using boxShadow instead of outline makes "focus-ring" follow
      // the button's border radius.
      boxShadow: '0 0 0 2px var(--epods--color-bg), 0 0 0 4px var(--epods--color-bg-primary) !important',
      // boxShadow: 'inset 0 0 0 2px rgba(255, 255, 255, 1.00), inset 0 0 0 4px var(--epods--color-bg-primary)',
      // keep transparent outline so it is visible on Windows High-Contrast Mode.
      // https://sarahmhigley.com/writing/whcm-quick-tips/
      outline: '2px solid transparent !important',
      outlineOffset: 0,
      zIndex: 1,
    };
    var focusRingOutline = {
      outlineWidth: '2px !important',
      outlineStyle: 'solid  !important',
      outlineColor: 'var(--epods--color-border-focus)  !important',
      outlineOffset: 0,
    };
    var focusRingNoGap = {
      // using boxShadow instead of outline makes "focus-ring" follow
      // the button's border radius.
      boxShadow: '0 0 0 2px var(--epods--color-bg-primary) !important',
      // boxShadow: 'inset 0 0 0 2px rgba(255, 255, 255, 1.00), inset 0 0 0 4px var(--epods--color-bg-primary)',
      // keep transparent outline so it is visible on Windows High-Contrast Mode.
      // https://sarahmhigley.com/writing/whcm-quick-tips/
      outline: '2px solid transparent !important',
      outlineOffset: 0,
      zIndex: 1,
    };

    var CloseIcon$1 = function (_a) {
      var _b = _a.style,
        style = _b === void 0 ? {} : _b,
        _c = _a.role,
        _d = _a.tabIndex,
        args = __rest(_a, ['style', 'role', 'tabIndex']);
      var _e = __read(useStyletron(), 1),
        css = _e[0];
      return React__default['default'].createElement(
        MIcon,
        __assign({}, args, {
          icon: 'close',
          size: '18px',
          color: 'var(--epods--color-text-primary)',
          className: css(__assign({}, style)),
        })
      );
    };
    var CloseIconComponent = function (_a) {
      var onClick = _a.onClick,
        onKeyPress = _a.onKeyPress,
        _b = _a.style,
        style = _b === void 0 ? {} : _b,
        _c = _a.role,
        _d = _a.placement,
        placement = _d === void 0 ? 'bottom' : _d,
        _e = _a.tabIndex,
        $clearable = _a.$clearable,
        $creatable = _a.$creatable,
        $isLoading = _a.$isLoading,
        $isOpen = _a.$isOpen,
        $isPseudoFocused = _a.$isPseudoFocused,
        $multi = _a.$multi,
        $searchable = _a.$searchable,
        $isEmpty = _a.$isEmpty,
        $type = _a.$type,
        clearable = _a.clearable,
        creatable = _a.creatable,
        isLoading = _a.isLoading,
        isOpen = _a.isOpen,
        isPseudoFocused = _a.isPseudoFocused,
        multi = _a.multi,
        searchable = _a.searchable,
        isEmpty = _a.isEmpty,
        type = _a.type,
        args = __rest(_a, [
          'onClick',
          'onKeyPress',
          'style',
          'role',
          'placement',
          'tabIndex',
          '$clearable',
          '$creatable',
          '$isLoading',
          '$isOpen',
          '$isPseudoFocused',
          '$multi',
          '$searchable',
          '$isEmpty',
          '$type',
          'clearable',
          'creatable',
          'isLoading',
          'isOpen',
          'isPseudoFocused',
          'multi',
          'searchable',
          'isEmpty',
          'type',
        ]);
      var onKeyPressLocal = function (e) {
        var enterOrSpace =
          e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
        if (enterOrSpace) {
          e.preventDefault();
          onClick(e);
        }
        if (onKeyPress) {
          onKeyPress(e);
        }
      };
      // TODO: move the Hook React.useRef to a real functional component
      var mountNode = React__default['default'].useRef(null);
      var _f = __read(useStyletron(), 1),
        css = _f[0];
      return React__default['default'].createElement(
        'div',
        { ref: mountNode, className: css(style) },
        React__default['default'].createElement(
          StatefulTooltip$1,
          {
            content: 'Close',
            // @ts-ignore
            mountNode: mountNode.current,
            placement: placement,
            ignoreBoundary: true,
          },
          React__default['default'].createElement(
            'span',
            {
              role: 'button',
              tabIndex: 0,
              onClick: onClick,
              onKeyPress: onKeyPressLocal,
              'aria-label': 'Close',
              className: css({
                display: 'flex',
                cursor: 'pointer',
                borderRadius: '2px',
                ':focus': focusRing,
              }),
            },
            React__default['default'].createElement(CloseIcon$1, __assign({}, args))
          )
        )
      );
    };
    /**
     * Used in Feedback and Notification components
     */
    var CloseButtonComponent = function (_a) {
      var onClick = _a.onClick,
        color = _a.color;
      var onKeyPress = function (e) {
        var enterOrSpace =
          e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
        if (enterOrSpace) {
          e.preventDefault();
          onClick(e);
        }
      };
      return React__default['default'].createElement(
        Tooltip,
        { content: 'Close' },
        React__default['default'].createElement(
          Button,
          {
            onKeyPress: onKeyPress,
            onClick: onClick,
            theme: 'minimal',
            'aria-label': 'Close',
            overrides: {
              BaseButton: {
                style: __assign(__assign({}, paddingSize('0', '0', '0', '0')), {
                  ':hover': { backgroundColor: 'transparent' },
                  color: color || 'var(--epods--color-text-primary)',
                }),
              },
            },
          },
          React__default['default'].createElement(icon.Delete, { 'aria-hidden': 'true' })
        )
      );
    };
    var borderWidth = function (value) {
      return {
        borderTopWidth: value,
        borderBottomWidth: value,
        borderRightWidth: value,
        borderLeftWidth: value,
      };
    };
    var borderColor = function (value) {
      return {
        borderTopColor: value,
        borderBottomColor: value,
        borderRightColor: value,
        borderLeftColor: value,
      };
    };
    var borderStyle = function (value) {
      return {
        borderTopStyle: value,
        borderBottomStyle: value,
        borderRightStyle: value,
        borderLeftStyle: value,
      };
    };
    var borderRadius = function (value) {
      return {
        borderTopLeftRadius: value,
        borderTopRightRadius: value,
        borderBottomRightRadius: value,
        borderBottomLeftRadius: value,
      };
    };
    var marginSize = function (top, right, bottom, left) {
      return {
        marginTop: top,
        marginBottom: bottom,
        marginRight: right,
        marginLeft: left,
      };
    };
    var paddingSize = function (top, right, bottom, left) {
      return {
        paddingTop: top,
        paddingBottom: bottom,
        paddingRight: right,
        paddingLeft: left,
      };
    };

    var tooltipBaseStyle = function ($theme) {
      return __assign(
        __assign(
          {
            backgroundColor: 'var(--epods--color-bg-overlays)',
            fontFamily: 'var(--epods--font-base)',
            color: 'var(--epods--color-text-inverted)',
            border: 'none',
          },
          paddingSize(
            'var(--epods--space-inset-xs)', //$theme.tooltip.tooltipPaddingTopBottom,
            'var(--epods--space-inset-s)', //$theme.tooltip.tooltipPaddingLeftRight,
            'var(--epods--space-inset-xs)', //$theme.tooltip.tooltipPaddingTopBottom,
            'var(--epods--space-inset-s)'
          )
        ),
        {
          fontSize: 'var(--epods--font-size-p)',
          lineHeight: 'var(--epods--line-height-p)',
          zIndex: 'var(--epods--zindex-tooltip)',
          ':hover': {
            cursor: 'pointer',
          },
        }
      );
    };
    var tooltipArrow = function ($theme) {
      return {
        backgroundColor: 'var(--epods--color-bg-overlays)',
      };
    };
    var tooltipBody = function ($theme) {
      return {
        boxShadow: '0 1px 2px rgba(94, 124, 143, 0.4)',
        '@media print': {
          visibility: 'hidden',
        },
      };
    };

    var getHTMLAttributes = function (props) {
      var dataProps = __assign({}, props);
      var dataAria = __assign({}, props);
      var rest = __assign({}, props);
      Object.keys(dataProps).forEach(function (key, _index) {
        if (!key.startsWith('data-')) {
          delete dataProps[key];
        } else {
          delete rest[key];
        }
      });
      Object.keys(dataAria).forEach(function (key, _index) {
        if (!key.startsWith('aria-')) {
          delete dataAria[key];
        } else {
          delete rest[key];
        }
      });
      return {
        dataProps: dataProps,
        ariaProps: dataAria,
        rest: rest,
      };
    };

    /**
     * Base and Form custom props
     */
    // id will be placed manually depending the component has an input override
    // className may be cusom on each component
    // aria-attr will be placed manually depending the component has an input override
    var getBaseCustomProps = function (props) {
      return __assign(
        {
          //key: props['root-key'],
          //ref: props['root-ref'],
          //title: props['root-title'],
          role: props['root-role'],
          tabIndex: props['root-tabindex'],
        },
        props['root-props']
      );
    };
    var getFormCustomProps = function (props) {
      return __assign({}, props['input-props']);
    };

    var version = '30x';

    var overrides$1 = function (props) {
      var HTMLAttrs = getHTMLAttributes(props);
      return {
        Inner: {
          props: __assign(
            __assign(
              __assign(
                __assign(
                  { 'data-epo': 'epo-tooltip-' + version, part: 'epo-tooltip-' + version, className: props.className },
                  HTMLAttrs.dataProps
                ),
                HTMLAttrs.ariaProps
              ),
              getBaseCustomProps(props)
            ),
            { id: props.id }
          ),
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, tooltipBaseStyle());
          },
        },
        Body: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, tooltipBody());
          },
        },
        Arrow: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, tooltipArrow());
          },
        },
      };
    };

    var StatefulTooltip = function (props) {
      var content = props.content,
        _a = props.anchor,
        anchor = _a === void 0 ? {} : _a,
        rest = __rest(props, ['content', 'anchor']);
      var pos = props.placement ? props.placement : 'auto';
      var newContent = function () {
        return props.content
          ? React__default['default'].createElement(
              'div',
              { style: { display: 'flex' } },
              React__default['default'].createElement(
                'span',
                null,
                props.iconBefore &&
                  React__default['default'].createElement(MIcon, {
                    icon: props.iconBefore,
                    color: 'var(--epods--color-text-inverted)',
                  })
              ),
              React__default['default'].createElement(
                'span',
                { style: { display: 'flex', color: 'var(--epods--color-text-inverted)' } },
                props.content
              ),
              React__default['default'].createElement(
                'span',
                null,
                props.iconAfter &&
                  React__default['default'].createElement(MIcon, {
                    icon: props.iconAfter,
                    color: 'var(--epods--color-text-inverted)',
                  })
              )
            )
          : null;
      };
      var Anchor = anchor.Anchor,
        anchorProps = anchor.anchorProps;
      return React__default['default'].createElement(
        tooltip.StatefulTooltip,
        __assign({ showArrow: true, placement: pos, content: newContent }, rest, { overrides: overrides$1(props) }),
        Anchor
          ? React__default['default'].createElement(Anchor, __assign({}, anchorProps), props.children)
          : props.children
      );
    };

    var PopoverSizes = {
      large: 'var(--epods--popover-large-size)',
      default: 'var(--epods--popover-default-size)',
      compact: 'var(--epods--popover-compact-size)',
      mini: 'var(--epods--popover-mini-size)',
    };
    var PopoverPadding = {
      large: 'var(--epods--popover-large-padding)',
      default: 'var(--epods--popover-default-padding)',
      compact: 'var(--epods--popover-compact-padding)',
      mini: 'var(--epods--popover-mini-padding)',
    };
    var popoverBaseStyle = function (props) {
      var _a = props.size,
        size = _a === void 0 ? 'default' : _a;
      var isPresetPopoverSize = ['large', 'default', 'compact', 'mini'].includes(size);
      var width = isPresetPopoverSize ? PopoverSizes[size] : size;
      var isPresetPopoverPaddingSize = ['large', 'default', 'compact', 'mini'].includes(size);
      var paddingValueSize = isPresetPopoverPaddingSize ? PopoverPadding[size] : size;
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                {
                  backgroundColor: props.inverted
                    ? 'var(--epods--color-bg-third-elevation)'
                    : ' var(--epods--color-bg-overlays)',
                  color: props.inverted ? 'var(--epods--color-text-primary)' : 'var(--epods--color-text-inverted)',
                  fontFamily: 'var(--epods--font-base)',
                  border: 'none',
                },
                marginSize('0px', '0px', '0px', '0px')
              ),
              paddingSize('' + paddingValueSize, '' + paddingValueSize, '' + paddingValueSize, '' + paddingValueSize)
            ),
            { fontSize: 'var(--epods--font-size-p)', lineHeight: 'var(--epods--line-height-p)' }
          ),
          borderRadius('0px')
        ),
        {
          ':hover': {
            cursor: 'pointer',
          },
          maxWidth: width,
        }
      );
    };
    var popoverArrow = function (props) {
      return {
        backgroundColor: props.inverted ? 'var(--epods--color-bg-third-elevation)' : ' var(--epods--color-bg-overlays)', //$theme.popover.popoverBackground,
      };
    };

    var overrides$2 = function (props) {
      var accessibilityType = props.accessibilityType,
        focusLock = props.focusLock,
        autoFocus = props.autoFocus,
        returnFocus = props.returnFocus,
        ignoreBoundary = props.ignoreBoundary,
        onMouseEnterDelay = props.onMouseEnterDelay,
        onMouseLeaveDelay = props.onMouseLeaveDelay,
        placement = props.placement,
        showArrow = props.showArrow,
        triggerType = props.triggerType,
        mountNode = props.mountNode,
        animateOutTime = props.animateOutTime,
        popperOptions = props.popperOptions,
        renderAll = props.renderAll,
        children = props.children,
        content = props.content,
        _a = props.overrides,
        isOpen = props.isOpen,
        onClickOutside = props.onClickOutside,
        initialState = props.initialState,
        dismissOnEsc = props.dismissOnEsc,
        dismissOnClickOutside = props.dismissOnClickOutside,
        onEsc = props.onEsc,
        onClick = props.onClick,
        inverted = props.inverted,
        rest = __rest(props, [
          'accessibilityType',
          'focusLock',
          'autoFocus',
          'returnFocus',
          'ignoreBoundary',
          'onMouseEnterDelay',
          'onMouseLeaveDelay',
          'placement',
          'showArrow',
          'triggerType',
          'mountNode',
          'animateOutTime',
          'popperOptions',
          'renderAll',
          'children',
          'content',
          'overrides',
          'isOpen',
          'onClickOutside',
          'initialState',
          'dismissOnEsc',
          'dismissOnClickOutside',
          'onEsc',
          'onClick',
          'inverted',
        ]);
      return {
        Body: {
          style: __assign(
            __assign(
              __assign(
                { boxShadow: 'none' },
                borderColor(props.inverted ? 'var(--epods--color-border-light)' : 'none')
              ),
              borderWidth(props.inverted ? 'var(--epods--border-width)' : '0px')
            ),
            { borderStyle: 'solid' }
          ),
          props: __assign({ 'data-epo': 'epo-popover-' + version, part: 'epo-popover-' + version }, rest),
        },
        Inner: {
          props: __assign(__assign({}, getBaseCustomProps(props)), { $as: 'div' }),
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, popoverBaseStyle(props));
          },
        },
        Arrow: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(
              __assign(
                __assign(
                  __assign({}, popoverArrow(props)),
                  borderColor(props.inverted ? 'var(--epods--color-border-light)' : 'none')
                ),
                borderWidth(props.inverted ? 'var(--epods--border-width)' : '0px')
              ),
              { borderStyle: 'solid' }
            );
          },
        },
      };
    };

    var StatefulPopover = function (props, ref) {
      var _a = props.showArrow,
        showArrow = _a === void 0 ? true : _a,
        anchorProps = props.anchorProps,
        overrides = props.overrides,
        rest = __rest(props, ['showArrow', 'anchorProps', 'overrides']);
      return React__default['default'].createElement(
        popover.StatefulPopover,
        __assign({ showArrow: showArrow }, rest, {
          overrides: overrides ? baseui.mergeOverrides(overrides$2(props), overrides) : overrides$2(props),
        }),
        anchorProps &&
          React__default['default'].createElement(
            'div',
            __assign({ style: { display: 'inline-flex' } }, anchorProps),
            props.children
          ),
        !anchorProps && props.children
      );
    };

    var StatelessPopover = function (props, ref) {
      var _a = props.showArrow,
        showArrow = _a === void 0 ? true : _a,
        anchorProps = props.anchorProps,
        overrides = props.overrides,
        rest = __rest(props, ['showArrow', 'anchorProps', 'overrides']);
      return React__default['default'].createElement(
        popover.Popover,
        __assign(
          {
            ref: ref,
            showArrow: showArrow,
            overrides: overrides ? baseui.mergeOverrides(overrides$2(props), overrides) : overrides$2(props),
          },
          rest
        ),
        anchorProps &&
          React__default['default'].createElement(
            'div',
            __assign({ style: { display: 'inline-flex' } }, anchorProps),
            props.children
          ),
        !anchorProps && props.children
      );
    };

    var StatefulPopover$1 = React__default['default'].forwardRef(StatefulPopover);
    var Popover = React__default['default'].forwardRef(StatelessPopover);

    var StatefulTooltip$1 = StatefulTooltip;
    var Tooltip = React__default['default'].forwardRef(function (_a, ref) {
      var _b = _a.triggerType,
        triggerType = _b === void 0 ? 'hover' : _b,
        _c = _a.ignoreBoundary,
        ignoreBoundary = _c === void 0 ? true : _c,
        _d = _a.accessibilityType,
        accessibilityType = _d === void 0 ? 'tooltip' : _d,
        _e = _a.onMouseEnterDelay,
        onMouseEnterDelay = _e === void 0 ? 500 : _e,
        props = __rest(_a, ['triggerType', 'ignoreBoundary', 'accessibilityType', 'onMouseEnterDelay']);
      return React__default['default'].createElement(
        StatefulPopover$1,
        __assign(
          {
            ref: ref,
            triggerType: triggerType,
            accessibilityType: accessibilityType,
            ignoreBoundary: ignoreBoundary,
            onMouseEnterDelay: onMouseEnterDelay,
            dismissOnEsc: true,
            overrides: {
              Inner: {
                style: function () {
                  return {
                    width: 'unset',
                  };
                },
              },
            },
          },
          props
        )
      );
    });
    var StatelessTooltip = React__default['default'].forwardRef(function (_a, ref) {
      var _b = _a.triggerType,
        triggerType = _b === void 0 ? 'hover' : _b,
        _c = _a.ignoreBoundary,
        ignoreBoundary = _c === void 0 ? true : _c,
        _d = _a.accessibilityType,
        accessibilityType = _d === void 0 ? 'tooltip' : _d,
        isOpen = _a.isOpen,
        _e = _a.onMouseEnterDelay,
        onMouseEnterDelay = _e === void 0 ? 500 : _e,
        props = __rest(_a, ['triggerType', 'ignoreBoundary', 'accessibilityType', 'isOpen', 'onMouseEnterDelay']);
      return React__default['default'].createElement(
        Popover,
        __assign(
          {
            isOpen: isOpen,
            ref: ref,
            triggerType: triggerType,
            accessibilityType: accessibilityType,
            ignoreBoundary: ignoreBoundary,
            onMouseEnterDelay: onMouseEnterDelay,
          },
          props
        )
      );
    });

    var addTooltip = function (tooltipProps) {
      if (tooltipProps === void 0) {
        tooltipProps = {};
      }
      return function (Component) {
        var result = /** @class */ (function (_super) {
          __extends(YourComponentName, _super);
          function YourComponentName(props) {
            return _super.call(this, props) || this;
          }
          YourComponentName.prototype.render = function () {
            return tooltipProps.content
              ? React.createElement(
                  StatefulTooltip$1,
                  __assign({}, tooltipProps),
                  React.createElement(Component, __assign({}, this.props, this.state))
                )
              : React.createElement(Component, __assign({}, this.props, this.state));
          };
          return YourComponentName;
        })(React.Component);
        return result;
      };
    };
    var withTooltip = function (WrapperComponent) {
      return /** @class */ (function (_super) {
        __extends(WithAuth, _super);
        function WithAuth() {
          return (_super !== null && _super.apply(this, arguments)) || this;
        }
        WithAuth.prototype.render = function () {
          var _a, _b, _c, _d, _e, _f, _g;
          var _h = this.props,
            tooltip = _h.tooltip,
            _j = _h.anchor,
            anchor = _j === void 0 ? {} : _j,
            rest = __rest(_h, ['tooltip', 'anchor']);
          var pos = ((_a = tooltip) === null || _a === void 0 ? void 0 : _a.placement) ? tooltip.placement : 'auto';
          var ignoreBoundary = ((_b = tooltip) === null || _b === void 0 ? void 0 : _b.ignoreBoundary)
            ? tooltip.ignoreBoundary
            : false;
          var Anchor = anchor.Anchor,
            anchorProps = anchor.anchorProps;
          if ((_c = tooltip) === null || _c === void 0 ? void 0 : _c.content) {
            return React.createElement(
              Tooltip,
              {
                showArrow: true,
                placement: pos,
                content: (_d = tooltip) === null || _d === void 0 ? void 0 : _d.content,
                accessibilityType: 'tooltip',
                returnFocus: true,
                ignoreBoundary: ignoreBoundary,
                onMouseEnterDelay: (_e = tooltip) === null || _e === void 0 ? void 0 : _e.onMouseEnterDelay,
                onMouseLeaveDelay: (_f = tooltip) === null || _f === void 0 ? void 0 : _f.onMouseLeaveDelay,
                overrides: {
                  Body: {
                    style: __assign({ zIndex: 9 }, (_g = tooltip) === null || _g === void 0 ? void 0 : _g.BodyStyle),
                  },
                },
              },
              Anchor
                ? React.createElement(
                    Anchor,
                    __assign({}, anchorProps),
                    React.createElement(WrapperComponent, __assign({}, rest, { ref: rest.RootRef }))
                  )
                : React.createElement(WrapperComponent, __assign({}, rest, { ref: rest.RootRef }))
            );
          }
          return React.createElement(WrapperComponent, __assign({}, rest));
        };
        return WithAuth;
      })(React.Component);
    };

    var getshapeComplex = function (scaleA, scaleB, scaleC, scaleD) {
      return {
        borderBottomLeftRadius: scaleA,
        borderBottomRightRadius: scaleB,
        borderTopRightRadius: scaleC,
        borderTopLeftRadius: scaleD,
      };
    };
    var onlyIcon = function (childrenText, initProps) {
      var enhancers = 0;
      initProps.iconBefore && enhancers++;
      initProps.iconAfter && enhancers++;
      initProps.startEnhancer && enhancers++;
      initProps.endEnhancer && enhancers++;
      return (!childrenText || childrenText === '') && enhancers == 1;
    };
    var buttonBaseStyle = function (_props) {
      return __assign(
        __assign(
          __assign(__assign({}, marginSize('0', '0', '0', '0')), {
            fontFamily: 'var(--epods--font-base-semibold)',
            width: 'auto',
            verticalAlign: 'middle',
          }),
          borderWidth('0')
        ),
        {
          position: 'relative',
          transitionDuration: '0 !important',
          textDecoration: 'none',
          boxShadow: 'none',
          ':hover': {
            cursor: 'pointer',
          },
        }
      );
    };
    var buttonSizes = function (props, initProps, childrenText) {
      return props.size === 'compact'
        ? {
            fontFamily: 'var(--epods--font-secondary-semibold)',
            fontSize: 'var(--epods--button-compact-font-size)',
            fontWeight: 100,
            paddingTop: 'var(--epods--button-compact-vertical-padding)',
            paddingBottom: 'var(--epods--button-compact-vertical-padding)',
            paddingLeft: 'var(--epods--button-compact-horizontal-padding)',
            paddingRight: 'var(--epods--button-compact-horizontal-padding)',
            height: 'var(--epods--button-compact-height)',
            maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-compact-width)' : 'unset',
            minWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-compact-width)' : 'unset',
          }
        : props.size === 'mini'
          ? {
              fontFamily: 'var(--epods--font-secondary-semibold)',
              fontSize: 'var(--epods--button-mini-font-size)',
              fontWeight: 100,
              paddingTop: 'var(--epods--button-mini-vertical-padding)',
              paddingBottom: 'var(--epods--button-mini-vertical-padding)',
              paddingLeft: 'var(--epods--button-mini-horizontal-padding)',
              paddingRight: 'var(--epods--button-mini-horizontal-padding)',
              height: 'var(--epods--button-mini-height)',
              maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-mini-width)' : 'unset',
              minWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-mini-width)' : 'unset',
            }
          : props.size === 'large'
            ? {
                fontFamily: 'var(--epods--font-secondary-semibold)',
                fontSize: 'var(--epods--button-large-font-size)',
                fontWeight: 100,
                paddingTop: 'var(--epods--button-large-vertical-padding)',
                paddingBottom: 'var(--epods--button-large-vertical-padding)',
                paddingLeft: 'var(--epods--button-large-horizontal-padding)',
                paddingRight: 'var(--epods--button-large-horizontal-padding)',
                height: 'var(--epods--button-large-height)',
                maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-large-width)' : 'unset',
                minWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-large-width)' : 'unset',
              }
            : {
                fontFamily: 'var(--epods--font-secondary-semibold)',
                fontSize: 'var(--epods--button-default-font-size)',
                fontWeight: 100,
                paddingTop: 'var(--epods--button-default-vertical-padding)',
                paddingBottom: 'var(--epods--button-default-vertical-padding)',
                paddingLeft: 'var(--epods--button-default-horizontal-padding)',
                paddingRight: 'var(--epods--button-default-horizontal-padding)',
                height: 'var(--epods--button-default-height)',
                maxWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-default-width)' : 'unset',
                minWidth: onlyIcon(childrenText, initProps) ? 'var(--epods--button-onlyicon-default-width)' : 'unset',
              };
    };
    var shapes = function (props) {
      var _shape = props.buttongroupShape || props.shape;
      return _shape === 'default'
        ? __assign({}, borderRadius('0'))
        : _shape === 'pill'
          ? __assign({}, borderRadius('18px'))
          : _shape === 'round'
            ? __assign({}, borderRadius('var(--epods--border-radius)'))
            : _shape === 'square'
              ? __assign({}, borderRadius('0px'))
              : _shape === 'last'
                ? __assign(
                    {},
                    getshapeComplex('0px', 'var(--epods--border-radius)', 'var(--epods--border-radius)', '0px')
                  )
                : _shape === 'first'
                  ? __assign(
                      {},
                      getshapeComplex('var(--epods--border-radius)', '0px', '0px', 'var(--epods--border-radius)')
                    )
                  : __assign({}, borderRadius('var(--epods--border-radius)'));
    };
    var buttonKinds = function (props, isSelected, navigationStyle, parentTheme) {
      var _theme = parentTheme || props.theme;
      return navigationStyle
        ? buttonThemeNavigation(props, isSelected)
        : _theme === 'primary'
          ? buttonThemePrimary(props, isSelected)
          : _theme === 'secondary'
            ? buttonThemeSecondary(props, isSelected)
            : _theme === 'tertiary'
              ? buttonThemeTertiary(props, isSelected)
              : _theme === 'tertiary-phantom'
                ? buttonThemePhantomTertiary(props, isSelected)
                : _theme === 'toggle'
                  ? buttonThemeToggle(props, isSelected)
                  : _theme === 'toggle-phantom'
                    ? buttonThemePhantomToggle(props, isSelected)
                    : _theme === 'minimal'
                      ? buttonThemeMinimal(props, isSelected)
                      : _theme === 'outline'
                        ? buttonThemeOutline(props, isSelected)
                        : _theme === 'tab'
                          ? buttonThemeTab(props, isSelected)
                          : buttonThemePrimary(props, isSelected);
    };
    var buttonThemePrimary = function (props, isSelected) {
      return {
        backgroundColor:
          props.isSelected || isSelected ? 'var(--epods--color-bg-primary-active)' : 'var(--epods--color-bg-primary)',
        color: 'var(--epods--color-text-button)',
        fill: 'var(--epods--color-text-button)',
        ':hover': {
          color: 'var(--epods--color-text-button)',
          fill: 'var(--epods--color-text-button)',
          backgroundColor: props.disabled
            ? 'var(--epods--color-bg-primary-disabled)'
            : props.isSelected || isSelected
              ? 'var(--epods--color-bg-primary-active)'
              : 'var(--epods--color-bg-primary-hover)',
          // Note: we need to override the styles on the css framework
          textDecoration: 'none !important',
        },
        ':active': {
          backgroundColor: 'var(--epods--color-bg-primary-active)',
          color: 'var(--epods--color-text-button)',
          fill: 'var(--epods--color-text-button)',
        },
        ':disabled, [aria-disabled="true"]': {
          // Note: we need to use !important here, otherwise when the button
          // has aria-disabled, it will be overriden by button:hover styles
          // as it has more specificity
          // :hover:not([aria-disabled="true"]) doesn't seem to work either
          backgroundColor: 'var(--epods--color-bg-primary-disabled) !important',
          //backgroundColor: 'var(--epods--color-bg-primary-disabled)',
          color: 'var(--epods--color-text-button)',
          fill: 'var(--epods--color-text-button)',
          cursor: 'default',
        },
        ':focus': focusRing,
        ':visited': {
          color: 'var(--epods--color-text-button)',
        },
      };
    };
    var buttonThemeSecondary = function (props, isSelected) {
      return __assign(
        __assign(
          __assign(
            __assign(
              {
                backgroundColor:
                  props.isSelected || isSelected
                    ? 'var(--epods--color-bg-secondary-active)'
                    : 'var(--epods--color-bg-secondary)',
                color:
                  props.isSelected || isSelected
                    ? 'var(--epods--color-text-button-secondary-active)'
                    : 'var(--epods--color-text-button-secondary)',
                fill:
                  props.isSelected || isSelected
                    ? 'var(--epods--color-text-button-secondary-active)'
                    : 'var(--epods--color-text-button-secondary)',
              },
              borderColor('var(--epods--color-bluegrey-500)')
            ),
            borderWidth('1px')
          ),
          borderStyle('solid')
        ),
        {
          ':hover': {
            backgroundColor: props.disabled
              ? 'var(--epods--color-bg-secondary-disabled)'
              : props.isSelected || isSelected
                ? /* 	? 'var(--epods--color-grey-400)'
                        : 'var(--epods--color-grey-200)', */
                  'var(--epods--color-bg-secondary-active)'
                : 'var(--epods--color-bg-secondary-hover)',
            // Note: we need to override the styles on the css framework
            textDecoration: 'none !important',
          },
          ':active': {
            backgroundColor: 'var(--epods--color-bg-secondary-active)',
            color: props.disabled
              ? 'var(--epods--color-text-button-secondary-active)'
              : 'var(--epods--color-text-button-secondary-active)',
            fill: props.disabled
              ? 'var(--epods--color-text-button-secondary-active)'
              : 'var(--epods--color-text-button-secondary-active)',
          },
          ':disabled': {
            backgroundColor: 'var(--epods--color-bg-secondary-disabled)',
            color: 'var(--epods--color-text-button-secondary-disabled)',
            fill: 'var(--epods--color-text-button-secondary-disabled)',
            cursor: 'default',
          },
          ':focus': focusRing,
          ':visited': {
            color:
              props.isSelected || isSelected
                ? 'var(--epods--color-text-button-secondary-active)'
                : 'var(--epods--color-text-button-secondary)',
          },
        }
      );
    };
    var buttonThemeTertiary = function (props, isSelected) {
      return __assign(
        __assign(
          __assign(__assign({}, borderColor('var(--epods--color-border)')), borderWidth('1px')),
          borderStyle('solid')
        ),
        {
          backgroundColor:
            props.isSelected || isSelected
              ? 'var(--epods--color-bg-tertiary-active)'
              : 'var(--epods--color-bg-tertiary)',
          color:
            props.isSelected || isSelected
              ? 'var(--epods--color-text-button-tertiary-active)'
              : 'var(--epods--color-text-button-tertiary)',
          fill:
            props.isSelected || isSelected
              ? 'var(--epods--color-text-button-tertiary-active)'
              : 'var(--epods--color-text-button-tertiary)',
          'button:first-child': {
            borderLeft: '1px',
          },
          ':hover': {
            color: props.disabled
              ? 'var(--epods--color-text-button-tertiary-disabled)'
              : 'var(--epods--color-text-button-tertiary-hover)',
            fill: props.disabled
              ? 'var(--epods--color-text-button-tertiary-disabled)'
              : 'var(--epods--color-text-button-tertiary-hover)',
            backgroundColor: props.disabled
              ? 'var(--epods--color-bg-tertiary-disabled)'
              : props.isSelected
                ? /* ? 'var(--epods--color-bluegrey-100)'
                        : 'var(--epods--color-bluegrey-50)', */
                  'var(--epods--color-bg-tertiary-active)'
                : 'var(--epods--color-bg-tertiary-hover)',
            // Note: we need to override the styles on the css framework
            textDecoration: 'none !important',
          },
          ':active': {
            color: 'var(--epods--color-text-button-tertiary-active)',
            fill: 'var(--epods--color-text-button-tertiary-active)',
            backgroundColor: 'var(--epods--color-bg-tertiary-active)',
          },
          ':disabled': {
            backgroundColor: 'var(--epods--color-bg-tertiary-disabled)',
            color: 'var(--epods--color-text-button-tertiary-disabled)',
            fill: 'var(--epods--color-text-button-tertiary-disabled)',
            cursor: 'default',
          },
          ':focus': __assign(__assign({}, focusRingNoGap), borderColor('transparent !important')),
          ':visited': {
            color:
              props.isSelected || isSelected
                ? /* ? 'var(--epods--color-bluegrey-700)'
                    : 'var(--epods--color-bluegrey-600)', */
                  'var(--epods--color-text-button-tertiary-active)'
                : 'var(--epods--color-text-button-tertiary)',
          },
        }
      );
    };
    var buttonThemePhantomTertiary = function (props, isSelected) {
      return __assign(
        __assign(__assign(__assign({}, borderColor('transparent')), borderWidth('1px')), borderStyle('solid')),
        {
          /* backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-bluegrey-100)' : 'transparent',
            color: props.isSelected || isSelected ? 'var(--epods--color-bluegrey-700)' : 'var(--epods--color-bluegrey-600)', */
          backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-bg-tertiary-active)' : 'transparent',
          color:
            props.isSelected || isSelected
              ? 'var(--epods--color-text-button-tertiary-active)'
              : 'var(--epods--color-text-button-tertiary)',
          fill:
            props.isSelected || isSelected
              ? 'var(--epods--color-text-button-tertiary-active)'
              : 'var(--epods--color-text-button-tertiary)',
          'button:first-child': {
            borderLeft: '1px',
          },
          ':hover': {
            color: props.disabled
              ? 'var(--epods--color-text-button-tertiary-disabled)'
              : 'var(--epods--color-text-button-tertiary-hover)',
            fill: props.disabled
              ? 'var(--epods--color-text-button-tertiary-disabled)'
              : 'var(--epods--color-text-button-tertiary-hover)',
            backgroundColor: props.disabled
              ? 'var(--epods--color-bg-tertiary-disabled)'
              : props.isSelected
                ? /* ? 'var(--epods--color-bluegrey-100)'
                        : 'var(--epods--color-bluegrey-50)', */
                  'var(--epods--color-bg-tertiary-active)'
                : 'var(--epods--color-bg-tertiary-hover)',
            // Note: we need to override the styles on the css framework
            textDecoration: 'none !important',
          },
          ':active': {
            color: 'var(--epods--color-text-button-tertiary-active)',
            fill: 'var(--epods--color-text-button-tertiary-active)',
            backgroundColor: 'var(--epods--color-bg-tertiary-active)',
          },
          ':disabled': {
            backgroundColor: 'var(--epods--color-bg-tertiary-disabled)',
            color: 'var(--epods--color-text-button-tertiary-disabled)',
            fill: 'var(--epods--color-text-button-tertiary-disabled)',
            cursor: 'default',
          },
          ':focus': focusRing,
          ':visited': {
            color:
              props.isSelected || isSelected
                ? 'var(--epods--color-text-button-tertiary-active)'
                : 'var(--epods--color-text-button-tertiary)',
          },
        }
      );
    };
    var buttonThemeToggle = function (props, isSelected) {
      return __assign(
        __assign(
          __assign(
            __assign(
              {
                backgroundColor:
                  props.isSelected || isSelected
                    ? 'var(--epods--color-bg-toggle-active)'
                    : 'var(--epods--color-bg-toggle)',
                color:
                  props.isSelected || isSelected
                    ? 'var(--epods--color-text-button-toggle-active)'
                    : 'var(--epods--color-text-button-tertiary)',
                fill:
                  props.isSelected || isSelected
                    ? 'var(--epods--color-text-button-toggle-active)'
                    : 'var(--epods--color-text-button-tertiary)',
              },
              borderColor('var(--epods--color-border)')
            ),
            borderWidth('1px')
          ),
          borderStyle('solid')
        ),
        {
          ':hover': {
            color: props.disabled
              ? 'var(--epods--color-text-button-tertiary-disabled)'
              : props.isSelected
                ? 'var(--epods--color-text-button-toggle-active)'
                : 'var(--epods--color-text-button-toggle-hover)',
            fill: props.disabled
              ? 'var(--epods--color-text-button-tertiary-disabled)'
              : props.isSelected
                ? /* ? 'var(--epods--color-blue-a-700)'
                        : 'var(--epods--color-bluegrey-700)', */
                  'var(--epods--color-text-button-toggle-active)'
                : 'var(--epods--color-text-button-toggle-hover)',
            backgroundColor: props.disabled
              ? 'var(--epods--color-bg-toggle-disabled)'
              : props.isSelected
                ? /* ? 'var(--epods--color-blue-50)'
                        : 'var(--epods--color-bluegrey-100)', */
                  'var(--epods--color-bg-toggle-active)'
                : 'var(--epods--color-bg-toggle-hover)',
          },
          ':active': {
            color: 'var(--epods--color-text-button-toggle-active)',
            fill: 'var(--epods--color-text-button-toggle-active)',
            backgroundColor: 'var(--epods--color-bg-toggle-active)',
          },
          ':disabled': {
            cursor: 'default',
            color: 'var(--epods--color-text-button-tertiary-disabled)',
            fill: 'var(--epods--color-text-button-tertiary-disabled)',
            backgroundColor: 'var(--epods--color-bg-toggle-disabled)',
          },
          ':focus': focusRing,
        }
      );
    };
    var buttonThemePhantomToggle = function (props, isSelected) {
      return __assign(
        __assign(
          __assign(
            __assign(
              {
                /* backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-blue-50)' : 'transparent',
            color: props.isSelected || isSelected ? 'var(--epods--color-blue-a-700)' : 'var(--epods--color-bluegrey-500)',
            //fontSize: 'max(var(--epods--font-size-p), 16px)', */
                backgroundColor:
                  props.isSelected || isSelected ? 'var(--epods--color-bg-toggle-active)' : 'transparent',
                color:
                  props.isSelected || isSelected
                    ? 'var(--epods--color-text-button-toggle-active)'
                    : 'var(--epods--color-text-button-tertiary)',
                fill:
                  props.isSelected || isSelected
                    ? 'var(--epods--color-text-button-toggle-active)'
                    : 'var(--epods--color-text-button-tertiary)',
              },
              borderColor('transparent')
            ),
            borderWidth('1px')
          ),
          borderStyle('solid')
        ),
        {
          ':hover': {
            color: props.disabled
              ? 'var(--epods--color-text-button-tertiary-disabled)'
              : props.isSelected
                ? /* ? 'var(--epods--color-blue-a-700)'
                        : 'var(--epods--color-bluegrey-700)', */
                  'var(--epods--color-text-button-toggle-active)'
                : 'var(--epods--color-text-button-toggle-hover)',
            fill: props.disabled
              ? 'var(--epods--color-text-button-tertiary-disabled)'
              : props.isSelected
                ? 'var(--epods--color-text-button-toggle-active)'
                : 'var(--epods--color-text-button-toggle-hover)',
            backgroundColor: props.disabled
              ? 'var(--epods--color-bg-toggle-disabled)'
              : props.isSelected
                ? /* ? 'var(--epods--color-blue-50)'
                        : 'var(--epods--color-bluegrey-100)', */
                  'var(--epods--color-bg-toggle-active)'
                : 'var(--epods--color-bg-toggle-hover)',
          },
          ':active': {
            color: 'var(--epods--color-text-button-toggle-active)',
            fill: 'var(--epods--color-text-button-toggle-active)',
            backgroundColor: 'var(--epods--color-bg-toggle-active)',
          },
          ':disabled': {
            cursor: 'default',
            color: 'var(--epods--color-text-button-tertiary-disabled)',
            fill: 'var(--epods--color-text-button-tertiary-disabled)',
            backgroundColor: 'var(--epods--color-bg-toggle-disabled)',
          },
          ':focus': focusRing,
        }
      );
    };
    var buttonThemeMinimal = function (props, isSelected) {
      return {
        backgroundColor: 'transparent',
        color:
          props.isSelected || isSelected
            ? 'var(--epods--color-text-button-tertiary-active)'
            : 'var(--epods--color-text-button-tertiary)',
        fill:
          props.isSelected || isSelected
            ? 'var(--epods--color-text-button-tertiary-active)'
            : 'var(--epods--color-text-button-tertiary)',
        ':hover': {
          color: props.disabled
            ? 'var(--epods--color-text-button-tertiary-disabled)'
            : 'var(--epods--color-text-button-tertiary-hover)',
          fill: props.disabled
            ? 'var(--epods--color-text-button-tertiary-disabled)'
            : 'var(--epods--color-text-button-tertiary-hover)',
          backgroundColor: props.disabled
            ? 'var(--epods--color-bg-tertiary-disabled)'
            : props.isSelected
              ? 'var(--epods--color-bg-tertiary-active)'
              : 'var(--epods--color-bg-tertiary-hover)',
          textDecoration: 'none !important',
        },
        ':active': {
          color: 'var(--epods--color-progress-steps)',
          fill: 'var(--epods--color-progress-steps)',
          backgroundColor: 'transparent',
        },
        ':disabled': {
          cursor: 'default',
          color: 'var(--epods--color-btn-link-disabled)',
          fill: 'var(--epods--color-btn-link-disabled)',
          backgroundColor: 'transparent',
        },
        ':focus': focusRing,
      };
    };
    var buttonThemeOutline = function (props, isSelected) {
      return __assign(
        __assign(
          __assign(
            __assign(__assign({}, borderWidth('1px')), borderStyle('solid')),
            borderColor('var(--epods--color-border)')
          ),
          borderRadius('0')
        ),
        {
          marginRight: '0px',
          backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-border-active)' : 'white',
          zIndex: props.isSelected || isSelected ? 1 : 0,
          ':hover': {
            backgroundColor: 'var(--epods--color-border)',
          },
          ':active': {
            backgroundColor: 'var(--epods--color-border-active)',
          },
          ':disabled': {
            cursor: 'default',
            backgroundColor: 'white',
            ':hover': {
              backgroundColor: 'white',
            },
          },
          ':focus': focusRing,
        }
      );
    };
    var buttonThemeTab = function (props, isSelected) {
      return {
        backgroundColor: 'transparent',
        color: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--color-text-tab)',
        fill: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--color-text-tab)',
        ':hover': {
          color: 'var(--epods--color-text-tab-hover)',
          fill: 'var(--epods--color-text-tab-hover)',
          backgroundColor: 'transparent',
        },
        ':active': {
          color: 'var(--epods--color-text-primary-action)',
          fill: 'var(--epods--color-text-primary-action)',
          backgroundColor: 'transparent',
        },
        ':disabled': {
          cursor: 'default',
          color: 'var(--epods--color-text-tab-disabled)',
          fill: 'var(--epods--color-text-tab-disabled)',
          backgroundColor: 'transparent',
        },
        ':focus': focusRing,
      };
    };
    var buttonThemeNavigation = function (props, isSelected) {
      return {
        backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-header-navigation-focus)' : 'transparent',
        color:
          props.isSelected || isSelected ? 'var(--epods--color-text-primary-action)' : 'var(--epods--color-outline)',
        fill:
          props.isSelected || isSelected ? 'var(--epods--color-text-primary-action)' : 'var(--epods--color-outline)',
        flexGrow: '0',
        flexShrink: '0',
        flexBasis: 'var(--epods-button-theme-navigation-width)',
        width: 'var(--epods-button-theme-navigation-width)',
        height: 'var(--epods-button-theme-navigation-height)',
        ':hover': {
          backgroundColor: 'var(--epods--color-header-navigation-focus)',
        },
        ':active': {
          backgroundColor: 'var(--epods--color-header-navigation-focus)',
          color: 'var(--epods--tab-color-active)',
          fill: 'var(--epods--tab-color-active)',
        },
        ':disabled': {
          backgroundColor: 'transparent',
          cursor: 'default',
          color: 'var(--epods--tab-color-disabled)',
          fill: 'var(--epods--tab-color-disabled)',
        },
        ':focus': {
          outlineColor: 'var(--epods--color-header-navigation-focus)',
          outlineStyle: 'solid',
          outlineWidth: '2px',
        },
      };
    };

    var overrides$3 = function (props, newProps, childrenText, ariaChecked) {
      var iconBefore = props.iconBefore,
        iconAfter = props.iconAfter,
        isLoading = props.isLoading,
        isSelected = props.isSelected,
        startEnhancer = props.startEnhancer,
        endEnhancer = props.endEnhancer,
        groupPosition = props.groupPosition,
        parentTheme = props.parentTheme,
        buttongroupShape = props.buttongroupShape,
        rest = __rest(props, [
          'iconBefore',
          'iconAfter',
          'isLoading',
          'isSelected',
          'startEnhancer',
          'endEnhancer',
          'groupPosition',
          'parentTheme',
          'buttongroupShape',
        ]);
      var _iconMargin =
        props.size == 'large'
          ? 'var(--epods--button-large-icon-margin)'
          : props.size == 'compact'
            ? 'var(--epods--button-compact-icon-margin)'
            : props.size == 'mini'
              ? 'var(--epods--button-mini-icon-margin)'
              : 'var(--epods--button-default-icon-margin)';
      return {
        BaseButton: {
          style: function (_a) {
            var isSelected = _a.isSelected,
              $theme = _a.$theme;
            return __assign(
              __assign(
                __assign(
                  __assign(__assign({}, buttonBaseStyle()), buttonSizes(props, props, childrenText)),
                  buttonKinds(newProps, isSelected, props.navigationStyle)
                ),
                shapes(props)
              ),
              {
                position: 'relative',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                maxWidth: '100%',
              }
            );
          },
          props: __assign(
            __assign(__assign(__assign({}, getBaseCustomProps(props)), rest), {
              'data-epo': 'epo-button-' + version,
              part: 'epo-button-' + version,
            }),
            ariaChecked
          ),
        },
        StartEnhancer: {
          style: function () {
            return !props.iconAfter && !props.children && !props.text
              ? { marginRight: '0' }
              : { marginRight: _iconMargin };
          },
        },
        EndEnhancer: {
          style: function () {
            return !props.iconBefore && !props.children && !props.text
              ? { marginLeft: '0' }
              : { marginLeft: _iconMargin };
          },
        },
        LoadingSpinner: {
          style: function () {
            return {
              width: 'var(--epods--font-size-p)',
              height: 'var(--epods--font-size-p)',
              borderRightColor: 'var(--epods--color-btn-link-disabled)',
              borderBottomColor: 'var(--epods--color-btn-link-disabled)',
              borderLeftColor: 'var(--epods--color-btn-link-disabled)',
              borderTopColor: 'white',
            };
          },
        },
      };
    };

    var View = React__default['default'].forwardRef(function (props, ref) {
      var newProps = __rest(__assign(__assign({}, props), { kind: props.theme }), []);
      var _a = props.shape,
        _b = props.size,
        _c = props.iconAfter,
        _d = props.iconBefore,
        overrides = props.overrides,
        groupPosition = props.groupPosition,
        parentTheme = props.parentTheme,
        buttongroupShape = props.buttongroupShape,
        rest = __rest(props, [
          'shape',
          'size',
          'iconAfter',
          'iconBefore',
          'overrides',
          'groupPosition',
          'parentTheme',
          'buttongroupShape',
        ]);
      var ariaChecked = props.isSelected
        ? props.mode === 'radio' || props.mode === 'checkbox'
          ? { 'aria-checked': 'true' }
          : {}
        : props.mode === 'radio' || props.mode === 'checkbox'
          ? { 'aria-checked': 'false' }
          : {};
      var _iconSize =
        props.size == 'large' ? 'var(--epods--button-large-icon-size)' : 'var(--epods--button-default-icon-size)';
      return React__default['default'].createElement(
        button.Button,
        __assign({}, rest, {
          startEnhancer: props.iconBefore
            ? React__default['default'].createElement(MIcon, { icon: props.iconBefore, size: _iconSize })
            : props.startEnhancer,
          endEnhancer: props.iconAfter
            ? React__default['default'].createElement(MIcon, { icon: props.iconAfter, size: _iconSize })
            : props.endEnhancer,
          overrides: overrides
            ? baseui.mergeOverrides(
                overrides$3(props, newProps, !!props.children || !!props.text, ariaChecked),
                overrides
              )
            : overrides$3(props, newProps, !!props.children || !!props.text, ariaChecked),
          ref: ref,
        }),
        props.children,
        ' ',
        props.text
      );
    });

    var Button = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View, __assign({}, props, { ref: ref }));
    });
    var TButton = withTooltip(Button);

    var groupStyles = function (props) {
      return {
        columnGap: props.columnGap || '0px',
        height: props.labeled ? '85px' : 'auto',
      };
    };
    var firstButtonStyles = function (theme) {
      return {
        marginRight: '0px !important',
        marginLeft: '0px !important',
      };
    };
    var buttonBaseStyles = function (theme) {
      if (theme === void 0) {
        theme = '';
      }
      return theme === 'secondary' || theme === 'tertiary' || theme === 'toggle'
        ? {
            marginLeft: '-1px !important',
            marginRight: '0px !important',
          }
        : {
            marginLeft: '1px !important',
            marginRight: '0px !important',
          };
    };

    var overrides$4 = function (props) {
      var ariaLabel = props.ariaLabel,
        viewref = props.viewref,
        columnGap = props.columnGap,
        disableKeyboardSupport = props.disableKeyboardSupport,
        initialState = props.initialState,
        rest = __rest(props, ['ariaLabel', 'viewref', 'columnGap', 'disableKeyboardSupport', 'initialState']);
      return {
        Root: {
          style: function () {
            return __assign({}, groupStyles(props));
          },
          props: __assign(__assign(__assign({}, getBaseCustomProps(props)), rest), {
            className: props.className + ' buttongroup',
            role: props.mode,
            'data-epo': 'epo-buttongroup-' + version,
            part: 'epo-buttongroup-' + version,
            'aria-hidden': !props.children ? true : null,
          }),
        },
      };
    };

    var ToolbarButton = function (props) {
      var _a, _b;
      var item = props.item,
        childrenProps = props.childrenProps,
        _c = props.disableKeyboardSupport,
        disableKeyboardSupport = _c === void 0 ? false : _c,
        dataKey = props.dataKey,
        rest = __rest(props, ['item', 'childrenProps', 'disableKeyboardSupport', 'dataKey']);
      var focusNextElement = function (e, dataKey) {
        var findButtonGroup = function (target, loop) {
          var limitParents = 2;
          if (loop <= limitParents) {
            if (target.parentElement.getAttribute('data-epo') == 'epo-buttongroup-' + version) {
              return target.parentElement;
            } else {
              return findButtonGroup(target.parentElement, loop++);
            }
          }
          return null;
        };
        var _buttongroupTarget = findButtonGroup(e.target, 0);
        if (_buttongroupTarget) {
          var newPosition = 0;
          var focussableElements = void 0;
          switch (e.key) {
            case 'ArrowRight':
              newPosition = (+dataKey + 1) % _buttongroupTarget.childNodes.length;
              focussableElements = '[data-key="' + newPosition + '"]';
              _buttongroupTarget.querySelector(focussableElements).focus();
              break;
            case 'ArrowLeft':
              newPosition = dataKey == 0 ? _buttongroupTarget.childNodes.length - 1 : +dataKey - 1;
              focussableElements = '[data-key="' + newPosition + '"]';
              _buttongroupTarget.querySelector(focussableElements).focus();
              break;
            case 'Tab':
              newPosition = _buttongroupTarget.childNodes.length - 1;
              focussableElements = '[data-key="' + newPosition + '"]';
              _buttongroupTarget.querySelector(focussableElements).focus();
              break;
          }
          if (e.shiftKey && e.key === 'Tab') {
            newPosition = 0;
            focussableElements = '[data-key="' + newPosition + '"]';
            _buttongroupTarget.querySelector(focussableElements).focus();
          }
        }
      };
      var propsElement = disableKeyboardSupport
        ? __assign(
            __assign(__assign(__assign({}, childrenProps), (_a = item) === null || _a === void 0 ? void 0 : _a.props), {
              'data-key': dataKey,
            }),
            rest
          )
        : __assign(
            __assign(__assign(__assign({}, childrenProps), (_b = item) === null || _b === void 0 ? void 0 : _b.props), {
              'data-key': dataKey,
              onKeyDownCapture: function (e) {
                return focusNextElement(e, dataKey);
              },
            }),
            rest
          );
      return React__default['default'].cloneElement(item, propsElement);
    };
    var View$1 = function (props) {
      var children = props.children,
        overrides = props.overrides,
        disableKeyboardSupport = props.disableKeyboardSupport,
        rest = __rest(props, ['children', 'overrides', 'disableKeyboardSupport']);
      var _a = __read(useStyletron(), 1),
        css = _a[0];
      var shape;
      var buttonClassName;
      return React__default['default'].createElement(
        buttonGroup.ButtonGroup,
        __assign({}, rest, {
          //ref={ref} //TODO: check with future versions
          overrides: overrides ? baseui.mergeOverrides(overrides$4(props), overrides) : overrides$4(props),
        }),
        React__default['default'].Children.map(children, function (item, index) {
          var _a, _b;
          shape = item.props.shape || props.shape || 'square';
          buttonClassName = buttonBaseStyles(props.theme);
          if (!props.shape || props.shape === 'default') {
            if (index === 0) {
              shape = item.props.shape || props.shape || 'first';
              buttonClassName = firstButtonStyles(props.theme);
            }
            if (index === React__default['default'].Children.toArray(props.children).length - 1) {
              shape = item.props.shape || props.shape || 'last';
            }
          }
          return React__default['default'].createElement(ToolbarButton, {
            item: item,
            key: index,
            dataKey: index,
            childrenProps: children.props,
            theme: props.theme,
            size: props.size,
            tabIndex: '0', // TODO - ask Joao
            buttongroupShape: shape,
            className:
              ((_b = (_a = item) === null || _a === void 0 ? void 0 : _a.props) === null || _b === void 0
                ? void 0
                : _b.className) +
              ' ' +
              css(__assign({}, buttonClassName)),
            disableKeyboardSupport: disableKeyboardSupport,
          });
        })
      );
    };

    var ButtonGroup = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$1, __assign({}, props));
    });

    var ListItemStyle = function (_a) {
      var $theme = _a.$theme,
        $selected = _a.$selected,
        $isHighlighted = _a.$isHighlighted,
        $disabled = _a.$disabled,
        size = _a.size;
      var _b = $theme.list,
        listItemHoverBorder = _b.listItemHoverBorder,
        listItemBorderRadius = _b.listItemBorderRadius,
        listItemTransparentBorder = _b.listItemTransparentBorder;
      var _hoverDisabled = $disabled ? { borderColor: 'transparent' } : {};
      return __assign(
        __assign(
          {
            color: $disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
            height:
              size === 'large'
                ? 'var(--epods--list-item-large-height)'
                : size === 'compact'
                  ? 'var(--epods--list-item-compact-height)'
                  : size === 'mini'
                    ? 'var(--epods--list-item-mini-height)'
                    : 'var(--epods--list-item-default-height)',
            display: 'flex',
            alignContent: 'center',
            fontFamily: 'var(--epods--font-secondary-semibold)',
            fontWeight: '100',
            fontSize:
              size === 'compact'
                ? 'var(--epods--dropdown-compact-font-size)'
                : size === 'large'
                  ? 'var(--epods--dropdown-large-font-size)'
                  : size === 'mini'
                    ? 'var(--epods--dropdown-mini-font-size)'
                    : 'var(--epods--dropdown-default-font-size)',
          },
          marginSize(
            'var(--epods--space-inset-xs)',
            'var(--epods--space-inset-xs)',
            'var(--epods--space-inset-xs)',
            'var(--epods--space-inset-xs)'
          )
        ),
        {
          paddingTop: 'var(--epods--space-inset-xs)',
          paddingBottom: 'var(--epods--space-inset-xs)',
          paddingLeft: 'var(--epods--space-inset-s)',
          paddingRight: 'var(--epods--space-inset-s)',
          backgroundColor: $selected ? 'var(--epods--color-blue-50)' : 'none',
          borderRadius: listItemBorderRadius,
          border: $isHighlighted && !$disabled ? listItemHoverBorder : listItemTransparentBorder,
          //border: $isHighlighted ? '1px solid var(--epods--color-border-focus)' : listItemTransparentBorder,
          ':hover': __assign(__assign({ border: listItemHoverBorder }, _hoverDisabled), {
            backgroundColor: 'transparent',
          }),
        }
      );
    };

    var _a, _b, _c, _d, _e, _f, _g;
    var CheckboxDescription = baseui.styled('div', function (_a) {
      var $disabled = _a.$disabled,
        $theme = _a.$theme,
        labelplacement = _a.labelplacement;
      return {
        marginLeft: labelplacement === 'left' ? $theme.checkbox.labelHPadding : $theme.checkbox.descriptionMargin,
        marginBottom: $theme.checkbox.labelPadding,
        marginRight: labelplacement === 'left' ? '42px' : $theme.checkbox.labelHPadding,
        //alignItems: 'center',
        textAlign: labelplacement === 'left' ? 'right' : 'left',
        lineHeight: $theme.checkbox.descriptionHeight,
        fontFamily: 'var(--epods--font-base)',
        fontSize: $theme.checkbox.descriptionSize,
        color: $disabled ? $theme.checkbox.labelColorDisabled : $theme.checkbox.descriptionColor,
      };
    });
    var CheckboxIcon$1 = function (theme) {
      return {
        fill: theme.colors.tickMarkFill,
        color: theme.colors.tickMarkFill,
        fontSize: '16px',
        width: '16px',
        height: '16px',
      };
    };
    var CheckboxCustomIcon = baseui.styled('i', function (_a) {
      var checked = _a.checked,
        checkmarkiconactive = _a.checkmarkiconactive,
        isfocused = _a.isfocused,
        disabled = _a.disabled,
        $theme = _a.$theme;
      var colorStatus = checked ? checkmarkiconactive || $theme.colors.tickFillSelected : $theme.colors.tickFill;
      return {
        width: '16px',
        height: '16px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: disabled ? $theme.colors.tickFillDisabled : colorStatus,
        fontSize: '22px',
        lineHeight: 'var(--epods--line-height-h3)',
        verticalAlign: '0',
        cursor: disabled ? 'not-allowed' : 'pointer',
        textShadow: isfocused
          ? '0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 3px var(--epods--color-border-focus), 0 0 3px var(--epods--color-border-focus)'
          : 'none',
      };
    });
    var CheckboxRoot = function ($theme, props) {
      var aligment = props.labelPlacement === 'left' ? { justifyContent: 'end' } : {};
      return __assign(
        __assign(__assign({ alignItems: 'center' }, marginSize('0', $theme.checkbox.labelHPadding, '0', '2px')), {
          padding: '0',
        }),
        aligment
      );
    };
    var CheckboxLabel = function ($theme, $disabled, props) {
      return {
        paddingLeft: props.children ? $theme.checkbox.labelPadding : '0',
        alignItems: 'center',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        lineHeight: $theme.radio.labelHeight,
        fontFamily: 'var(--epods--font-base)',
        fontSize: $theme.radio.labelSize,
        color: $disabled ? $theme.checkbox.labelColorDisabled : $theme.checkbox.labelColor,
      };
    };
    var CheckboxInput = function ($theme, $disabled) {
      return {
        cursor: $disabled ? 'not-allowed' : 'pointer',
        height: $theme.checkbox.tickSize,
        width: $theme.checkbox.tickSize,
      };
    };
    var State;
    (function (State) {
      State['CHECKED'] = 'CHECKED';
      State['UNCHECKED'] = 'UNCHECKED';
    })(State || (State = {}));
    var FormState;
    (function (FormState) {
      FormState['DEFAULT'] = 'DEFAULT';
      FormState['ERROR'] = 'ERROR';
    })(FormState || (FormState = {}));
    var PseudoState;
    (function (PseudoState) {
      PseudoState['DEFAULT'] = 'DEFAULT';
      PseudoState['HOVER'] = 'HOVER';
      PseudoState['DISABLED'] = 'DISABLED';
    })(PseudoState || (PseudoState = {}));
    var ALL_STYLES =
      ((_a = {}),
      //Record<State, Record<FormState, Record<PseudoState, StyleObject>>> = { // TODO: check
      (_a[State.CHECKED] =
        ((_b = {}),
        (_b[FormState.DEFAULT] =
          ((_c = {}),
          (_c[PseudoState.DEFAULT] = __assign(
            __assign(
              { backgroundColor: 'var(--epods--checkbox-tickFillSelected)' },
              borderColor('var(--epods--checkbox-tickFillSelected)')
            ),
            { display: 'flex', alignItems: 'center', justifyContent: 'center' }
          )),
          (_c[PseudoState.HOVER] = __assign(
            __assign(
              {
                // Not on DS (copy of default)
                backgroundColor: 'var(--epods--checkbox-tickFillSelected)',
              },
              borderColor('var(--epods--checkbox-tickFillSelected)')
            ),
            { display: 'flex', alignItems: 'center', justifyContent: 'center' }
          )),
          (_c[PseudoState.DISABLED] = __assign(
            __assign(
              { backgroundColor: 'var(--epods--color-bg-primary-disabled)' },
              borderColor('var(--epods--color-border-light)')
            ),
            { display: 'flex', alignItems: 'center', justifyContent: 'center' }
          )),
          _c)),
        (_b[FormState.ERROR] =
          ((_d = {}),
          (_d[PseudoState.DEFAULT] = {
            // not in DS
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }),
          (_d[PseudoState.HOVER] = {
            // not in DS
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }),
          (_d[PseudoState.DISABLED] = {
            // not in DS
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }),
          _d)),
        _b)),
      (_a[State.UNCHECKED] =
        ((_e = {}),
        (_e[FormState.DEFAULT] =
          ((_f = {}),
          (_f[PseudoState.DEFAULT] = __assign(
            __assign(
              { backgroundColor: 'var(--epods--color-bluegrey-200)' },
              borderColor('var(--epods--color-bluegrey-500)')
            ),
            { boxShadow: 'var(--epods--color-bg) 0px 0px 0px 2px inset' }
          )),
          (_f[PseudoState.HOVER] = __assign(
            __assign(
              { backgroundColor: 'var(--epods--color-bluegrey-100)' },
              borderColor('var(--epods--color-bluegrey-500)')
            ),
            { boxShadow: 'var(--epods--color-bg) 0px 0px 0px 2px inset' }
          )),
          (_f[PseudoState.DISABLED] = __assign(
            __assign(
              { backgroundColor: 'var(--epods--color-bg-inactive-boxes-disabled)' },
              borderColor('var(--epods--color-border-light)')
            ),
            { boxShadow: 'var(--epods--color-bg) 0px 0px 0px 2px inset' }
          )),
          _f)),
        (_e[FormState.ERROR] =
          ((_g = {}),
          (_g[PseudoState.DEFAULT] = __assign(
            __assign(
              { backgroundColor: 'var(--epods--color-bluegrey-200)' },
              borderColor('var(--epods--color-bg-toggle-error)')
            ),
            { boxShadow: 'var(--epods--color-bg) 0px 0px 0px 2px inset' }
          )),
          (_g[PseudoState.HOVER] = __assign(
            __assign(
              { backgroundColor: 'var(--epods--color-bluegrey-100)' },
              borderColor('var(--epods--color-bg-toggle-error)')
            ),
            { boxShadow: 'var(--epods--color-bg) 0px 0px 0px 2px inset' }
          )),
          (_g[PseudoState.DISABLED] = {
            // Not on DS
          }),
          _g)),
        _e)),
      _a);
    var CheckboxCheckmark = function (
      $theme,
      $isFocused,
      $isHovered,
      $isActive,
      $disabled,
      $checked,
      $isIndeterminate,
      props
    ) {
      var state = $checked || $isIndeterminate ? State.CHECKED : State.UNCHECKED;
      var formState = props.error ? FormState.ERROR : FormState.DEFAULT;
      var pseudoState = $disabled ? PseudoState.DISABLED : $isHovered ? PseudoState.HOVER : PseudoState.DEFAULT;
      var styles = ALL_STYLES[state][formState][pseudoState];
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                __assign(
                  __assign(__assign({}, marginSize('0', '0', '0', '0')), {
                    height: $theme.checkbox.tickSize,
                    width: $theme.checkbox.tickSize,
                  }),
                  borderStyle('solid')
                ),
                borderWidth('1px')
              ),
              borderColor('transparent')
            ),
            styles
          ),
          props.error
            ? {
                '--epods--color-bg-primary': 'var(--epods--color-bg-toggle-error)',
              }
            : {}
        ),
        $isFocused
          ? $checked || $isIndeterminate
            ? // if checked, add the focusring with gap, otherwise, merge inner box
              // shadow on the focusRingNGap
              focusRing
            : __assign(__assign({}, focusRingNoGap), { boxShadow: styles.boxShadow + ', ' + focusRingNoGap.boxShadow })
          : {}
      );
    };

    var overrides$5 = function (props, dataAria, dataProps, theme) {
      var HTMLAttrs = getHTMLAttributes(props);
      var _a = HTMLAttrs.rest,
        checkmarkIcon = _a.checkmarkIcon,
        checkmarkIconActive = _a.checkmarkIconActive,
        autoFocus = _a.autoFocus,
        inputRef = _a.inputRef,
        labelPlacement = _a.labelPlacement,
        isFocused = _a.isFocused,
        isIndeterminate = _a.isIndeterminate,
        children = _a.children,
        error = _a.error,
        positive = _a.positive,
        rest = __rest(_a, [
          'checkmarkIcon',
          'checkmarkIconActive',
          'autoFocus',
          'inputRef',
          'labelPlacement',
          'isFocused',
          'isIndeterminate',
          'children',
          'error',
          'positive',
        ]);
      return {
        Root: {
          style: function (_a) {
            var $theme = _a.$theme;
            return CheckboxRoot($theme, props);
          },
          props: __assign(__assign(__assign({}, getBaseCustomProps(props)), HTMLAttrs.dataProps), {
            className: props.className,
            'data-epo': 'epo-checkbox-' + version,
            part: 'epo-checkbox-' + version,
            key: props.key,
          }),
        },
        Label: {
          style: function (_a) {
            var $theme = _a.$theme,
              $disabled = _a.$disabled;
            return CheckboxLabel($theme, $disabled, props);
          },
        },
        Checkmark: {
          component: props.checkmarkIcon
            ? function (_a) {
                var $isFocused = _a.$isFocused,
                  $disabled = _a.$disabled,
                  $checked = _a.$checked;
                return (
                  //TODO: find a way of using:
                  // - theme.checkbox.tickIconFont
                  React__default['default'].createElement(
                    CheckboxCustomIcon,
                    {
                      isfocused: $isFocused.toString(),
                      disabled: $disabled,
                      className: 'material-icons',
                      checkmarkiconactive: props.checkmarkIconActive,
                      checked: $checked,
                    },
                    props.checkmarkIcon
                  )
                );
              }
            : undefined,
          style: function (_a) {
            var $theme = _a.$theme,
              $isFocused = _a.$isFocused,
              $isHovered = _a.$isHovered,
              $isActive = _a.$isActive,
              $disabled = _a.$disabled,
              $checked = _a.$checked,
              $isIndeterminate = _a.$isIndeterminate;
            return CheckboxCheckmark(
              $theme,
              $isFocused,
              $isHovered,
              $isActive,
              $disabled,
              $checked,
              $isIndeterminate,
              props
            );
          },
          props: {
            children: React__default['default'].createElement(MIcon, {
              icon: props.checked ? 'check' : props.isIndeterminate ? 'remove' : undefined,
              color: 'var(--epods--color-text-inverted)',
              size: 'small',
              style: CheckboxIcon$1(theme),
            }),
          },
        },
        Input: {
          style: function (_a) {
            var $theme = _a.$theme,
              $disabled = _a.$disabled;
            return CheckboxInput($theme, $disabled);
          },
          props: __assign(__assign(__assign({}, getFormCustomProps(props)), HTMLAttrs.ariaProps), {
            tabIndex: props.tabIndex || 0,
            name: props.name,
          }),
        },
      };
    };

    var View$2 = React__default['default'].forwardRef(function (props, ref) {
      var overrides = props.overrides,
        checkmarkType = props.checkmarkType,
        children = props.children,
        rest = __rest(props, ['overrides', 'checkmarkType', 'children']);
      var HTMLAttrs = getHTMLAttributes(props);
      var _a = __read(useStyletron(), 2),
        theme = _a[1];
      return React__default['default'].createElement(
        'div',
        null,
        React__default['default'].createElement(
          checkbox.Checkbox,
          __assign({}, rest, {
            ref: ref,
            children: children,
            checkmarkType: 'default',
            overrides: overrides
              ? baseui.mergeOverrides(overrides$5(props, HTMLAttrs.ariaProps, HTMLAttrs.dataProps, theme), overrides)
              : overrides$5(props, HTMLAttrs.ariaProps, HTMLAttrs.dataProps, theme),
          })
        ),
        props.description &&
          React__default['default'].createElement(
            CheckboxDescription,
            {
              'data-epo': 'epo-checkbox-' + version,
              part: 'epo-checkbox-' + version,
              disabled: props.disabled ? 'disabled' : undefined,
              labelplacement: props.labelPlacement,
            },
            props.description
          )
      );
    });

    var Checkbox$1 = View$2;
    /* export const EpoStatefullCheckbox = (props: any) => {
        const { onChange, initValue, ...rest } = props;
        const [checked, setChecked] = useState<boolean>(props.initialState.checked);
        return (
            <SfView
                {...rest}
                checked={checked}
                initialState={props.initialState}
                onChange={(e: any) => {
                    setChecked(!checked);
                    onChange && onChange;
                }}
            />
        );
    };

    export const StatefulCheckbox = EpoStatefullCheckbox;
     */

    var hasSubItems = function (item) {
      return Array.isArray(item.subList) && item.subList.length > 0;
    };
    var RenderBasicItemsList = function (item) {
      var _a;
      var _b = __read(useStyletron(), 1),
        css = _b[0];
      var enhancer;
      if (typeof item.icon == 'string') {
        enhancer = React__default['default'].createElement(MIcon, {
          icon: item.icon,
          size: 'var(--epods--icon-size-small)',
          color: 'var(--epods--color-text-primary)',
          title: item.icon,
          className: css({
            marginRight: 'var(--epods--space-inset-s)',
          }),
        });
      }
      if (typeof item.icon == 'boolean' && item.icon === false) {
        enhancer = React__default['default'].createElement(NoIcon, {
          className: css({
            marginRight: 'var(--epods--space-inset-s)',
          }),
        });
      }
      return React__default['default'].createElement(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          },
          id: String((_a = item) === null || _a === void 0 ? void 0 : _a.id),
        },
        React__default['default'].createElement(
          'div',
          {
            style: {
              display: 'flex',
              alignItems: 'center',
              overflow: 'hidden',
            },
          },
          enhancer,
          React__default['default'].createElement(
            'div',
            {
              style: {
                textOverflow: 'ellipsis',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
              },
            },
            item.label
          )
        ),
        hasSubItems(item) &&
          React__default['default'].createElement(MIcon, {
            icon: 'navigate_next',
            size: 'var(--epods--icon-size-small)',
            title: 'navigate_next',
          })
      );
    };
    var RenderCheckboxItemsList = function (item) {
      return React__default['default'].createElement(
        'div',
        { style: { display: 'flex', alignItems: 'center' } },
        React__default['default'].createElement(Checkbox$1, {
          'aria-label': 'List Checkbox label',
          name: 'test-name',
          checked: item.checked,
        }),
        item.label
      );
    };
    var RenderChildComponents = function (_a) {
      var close = _a.close,
        onItemSelect = _a.onItemSelect,
        itemsParameter = _a.items,
        size = _a.size,
        _b = _a.styleListContainer,
        styleListContainer =
          _b === void 0
            ? {
                width: '300px',
              }
            : _b;
      return React__default['default'].createElement(menu.StatefulMenu, {
        items: itemsParameter,
        onItemSelect: function (item) {
          close && close();
          onItemSelect && onItemSelect(item);
        },
        overrides: {
          List: {
            style: __assign({ boxShadow: '0 0 0 transparent' }, styleListContainer),
            props: {
              'data-epo': 'epo-list-' + version,
              part: 'epo-list-' + version,
            },
          },
          /* OptgroupHeader: {    // TODO: v3.0
                    style: ({ $theme }) => {
                        return {
                        }
                    }
                }, */
          Option: {
            props: {
              'data-size': size,
              getItemLabel: function (item) {
                return React__default['default'].createElement(RenderBasicItemsList, __assign({}, item));
              },
              getChildMenu: function (item) {
                return item.subList
                  ? React__default['default'].createElement(RenderChildComponents, {
                      styleListContainer: styleListContainer,
                      close: close,
                      size: size,
                      onItemSelect: onItemSelect,
                      items: item.subList,
                    })
                  : null;
              },
              overrides: {
                ListItem: {
                  style: function (_a) {
                    var $theme = _a.$theme,
                      $selected = _a.$selected,
                      $isHighlighted = _a.$isHighlighted,
                      $disabled = _a.$disabled;
                    return ListItemStyle({
                      $theme: $theme,
                      $selected: $selected,
                      $isHighlighted: $isHighlighted,
                      $disabled: $disabled,
                      size: size,
                    });
                  },
                },
              },
            },
          },
        },
      });
    };
    var overrides$6 = function (props) {
      var _a = props.styleListContainer,
        styleListContainer =
          _a === void 0
            ? {
                width: '300px',
                paddingTop: '0',
                paddingBottom: '0',
              }
            : _a,
        _b = props.size,
        size = _b === void 0 ? 'default' : _b,
        _c = props.hideFocusRing,
        hideFocusRing = _c === void 0 ? false : _c;
      var _focus = hideFocusRing ? { ':focus': { outline: 'none' } } : { ':focus': __assign({}, focusRing) };
      return {
        List: {
          style: __assign(
            __assign(__assign(__assign({}, styleListContainer), { boxShadow: '0 0 0 transparent' }), _focus),
            { paddingTop: '0', paddingBottom: '0' }
          ),
          props: {
            'data-epo': 'epo-list-' + version,
            part: 'epo-list-' + version,
          },
        },
        Option: {
          props: {
            'data-size': size,
            getItemLabel: function (item) {
              return props.multiselect
                ? React__default['default'].createElement(RenderCheckboxItemsList, __assign({}, item))
                : React__default['default'].createElement(RenderBasicItemsList, __assign({}, item));
            },
            getChildMenu: function (item) {
              return item.subList
                ? React__default['default'].createElement(RenderChildComponents, {
                    styleListContainer: styleListContainer,
                    onItemSelect: props.onItemSelect,
                    items: item.subList,
                    size: size,
                  })
                : null;
            },
            'data-epo': 'epo-list-' + version,
            part: 'epo-list-' + version,
            overrides: {
              ListItem: {
                style: function (_a) {
                  var $theme = _a.$theme,
                    $selected = _a.$selected,
                    $isHighlighted = _a.$isHighlighted,
                    $disabled = _a.$disabled;
                  return ListItemStyle({
                    $theme: $theme,
                    $selected: $selected,
                    $isHighlighted: $isHighlighted,
                    $disabled: $disabled,
                    size: size,
                  });
                },
              },
            },
          },
        },
      };
    };

    var overrides$7 = function (props, close) {
      var _a = props.styleListContainer,
        styleListContainer = _a === void 0 ? {} : _a;
      return {
        List: {
          style: __assign({}, styleListContainer),
          props: {
            'data-epo': 'epo-list-' + version,
            part: 'epo-list-' + version,
          },
        },
        Option: {
          props: {
            getChildMenu: function (item) {
              return item.subList
                ? React__default['default'].createElement(RenderChildComponents, {
                    styleListContainer: styleListContainer,
                    close: close,
                    size: props.size,
                    onItemSelect: props.onItemSelect,
                    items: item.subList,
                  })
                : null;
            },
          },
        },
      };
    };

    //TODO: create two components, NestedMenus and StatefulMenu, like baseUI
    var View$3 = function (props) {
      var _a = props.items,
        items = _a === void 0 ? [] : _a,
        onItemSelect = props.onItemSelect,
        styleListContainer = props.styleListContainer,
        clientOverrides = props.overrides,
        hideFocusRing = props.hideFocusRing,
        rest = __rest(props, ['items', 'onItemSelect', 'styleListContainer', 'overrides', 'hideFocusRing']);
      return React__default['default'].createElement(
        menu.NestedMenus,
        null,
        React__default['default'].createElement(
          menu.StatefulMenu,
          __assign(
            {
              items: items,
              onItemSelect: onItemSelect,
              // @ts-ignore
              overrides: baseui.mergeOverrides(overrides$6(props), clientOverrides),
            },
            rest
          )
        )
      );
    };

    var List$1 = function (props) {
      return React__default['default'].createElement(View$3, __assign({}, props));
    };

    var popoverInnerStyle = function () {
      return {
        paddingTop: 0,
        paddingBottom: 0,
        paddingRight: 0,
        paddingLeft: 0,
      };
    };
    var popoverArrow$1 = function () {
      return {
        display: 'none',
      };
    };

    var backgroundColors = {
      red: 'var(--epods--color-bg-badge-red)',
      green: 'var(--epods--color-bg-badge-green)',
      grey: 'var(--epods--color-bg-badge-grey)',
      default: 'var(--epods--color-bg-badge-grey)',
    };
    var backgroundColorsDisabled = {
      red: 'var(--epods--color-bg-badge-red-disable)',
      green: 'var(--epods--color-bg-badge-green-disable)',
      grey: 'var(--epods--color-bg-badge-grey-disable)',
      default: 'var(--epods--color-bg-badge-grey-disable)',
    };
    var textColors = {
      red: 'var(--epods--color-text-badge-red)',
      green: 'var(--epods--color-text-badge-green)',
      grey: 'var(--epods--color-text-badge-grey)',
      default: 'var(--epods--color-text-badge-grey)',
    };
    var textColorsDisabled = {
      red: 'var(--epods--color-text-badge-red-disable)',
      green: 'var(--epods--color-text-badge-green-disable)',
      grey: 'var(--epods--color-text-badge-grey-disable)',
      default: 'var(--epods--color-text-badge-grey-disable)',
    };
    var BadgeStyles = function (theme, disabled) {
      var _a;
      if (theme === void 0) {
        theme = 'default';
      }
      if (disabled === void 0) {
        disabled = false;
      }
      var _greyBorder =
        theme === 'grey'
          ? __assign(
              __assign(__assign({}, borderStyle('solid')), borderWidth('var(--epods--border-width)')),
              borderColor(Theme.colors.blueGrey500)
            )
          : {};
      return __assign(
        __assign({}, _greyBorder),
        ((_a = {
          color: disabled ? textColorsDisabled[theme] : textColors[theme],
          borderRadius: 'var(--epods--border-radius)',
          backgroundColor: disabled ? backgroundColorsDisabled[theme] : backgroundColors[theme],
          display: 'inline-block',
          textAlign: 'center',
          paddingRight: 'var(--epods--space-inset-s)',
          paddingLeft: 'var(--epods--space-inset-s)',
          height: '22px',
          lineHeight: '20px',
          minWidth: '22px',
          fontSize: 'var(--epods--font-size-p)',
          fontFamily: 'var(--epods--font-base-semibold)',
        }),
        (_a[Theme.mediaQuery.large] = {
          height: '24px',
          lineHeight: '22px',
          minWidth: '24px',
        }),
        _a)
      );
    };

    var View$4 = function (props) {
      var rootref = props.rootref,
        className = props.className,
        _a = props.disabled,
        disabled = _a === void 0 ? false : _a,
        _b = props.theme,
        theme = _b === void 0 ? 'grey' : _b,
        rest = __rest(props, ['rootref', 'className', 'disabled', 'theme']);
      var _c = __read(baseui.useStyletron(), 1),
        css = _c[0];
      var classNames = className
        ? css(BadgeStyles(theme, disabled)) + ' ' + className
        : css(BadgeStyles(theme, disabled));
      return React__default['default'].createElement(
        'span',
        __assign({ ref: rootref, className: classNames }, rest),
        props.children
      );
    };

    var Badge = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$4, __assign({ rootref: ref }, props), props.children);
    });

    var rootStyle = function () {
      return {
        fontSize: 'var(--epods--font-size-p)',
        fontFamily: 'var(--epods--font-base)',
        color: 'var(--epods--color-text-primary)',
        zIndex: 'var(--epods--zindex-dropdown)',
      };
    };
    var dropdownStatusStyle = function ($error, $positive, $isFocused, $disabled, $theme, readOnly) {
      var focusCrtl = $isFocused
        ? __assign(
            __assign({ backgroundColor: 'var(--epods--color-bg-input)' }, focusRingNoGap),
            borderColor('transparent !important')
          )
        : {};
      var errorCrtl = $error
        ? __assign(
            { backgroundColor: 'var(--epods--color-signal-error-bg)' },
            borderColor('var(--epods--color-signal-error-border)')
          )
        : {};
      var positiveCrtl = $positive
        ? __assign(
            { backgroundColor: 'var(--epods--color-signal-success-bg)' },
            borderColor('var(--epods--color-signal-success-border)')
          )
        : {};
      var readonlyCtrl = readOnly
        ? __assign(
            { backgroundColor: 'var(--epods--color-bg-input-readonly)' },
            borderColor('var(--epods--color-border)')
          )
        : {};
      var defaultCrtl = __assign(
        __assign({ backgroundColor: 'var(--epods--color-bg-input)' }, borderColor('var(--epods--color-border)')),
        {
          ':hover': __assign(
            {},
            borderColor($disabled ? 'var(--epods--color-border)' : 'var(--epods--color-border-active)')
          ),
        }
      );
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                __assign(
                  {},
                  __assign(
                    __assign({}, borderRadius('var(--epods--border-radius)')),
                    borderWidth('var(--epods--border-width)')
                  )
                ),
                defaultCrtl
              ),
              positiveCrtl
            ),
            errorCrtl
          ),
          readonlyCtrl
        ),
        focusCrtl
      );
    };
    /**
     * SPACING
     */
    var inputSizesStyle = function (props) {
      var _size = props.size || 'default';
      return {
        fontSize: 'var(--epods--dropdown-' + _size + '-font-size)',
        fontFamily: 'var(--epods--font-base)',
        height: 'auto',
        color: 'var(--epods--color-text-primary)',
      };
    };
    var inputPresetMultiStyle = function (props) {
      var hideInput = {};
      if (props.preset === 'multi' || props.preset === 'multi-tags') {
        hideInput = {
          height: '0px',
          width: '0px',
          position: 'absolute',
        };
      }
      return hideInput;
    };
    // dropdownInputBadge
    var valueContainerInputBadge = function (_props) {
      if (_props.badge) {
        return {
          display: 'flex',
          justifyContent: _props.multi ? 'space-between' : 'flex-end',
          flexDirection: 'row-reverse',
        };
      } else {
        return {};
      }
    };
    // dropdownPaddingComboStyles
    var valueContainerPaddingStyles = function ($theme, props) {
      var _size = props.size || 'default';
      return {
        minHeight: 'var(--epods--dropdown-' + _size + '-height)',
        alignContent: 'center',
        paddingTop: '0',
        paddingBottom: '0',
        paddingLeft:
          props.type === 'search' ? 'var(--epods--dropdown-padding-left-icon)' : 'var(--epods--dropdown-padding-sides)',
      };
    };
    /**
     * DROPDOWN
     */
    var popOverBodyStyle = function () {
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                __assign(
                  {
                    // width: '900px',
                    zIndex: 100,
                    marginTop: 'var(--epods--space-inset-s)',
                    boxShadow: 'var(--epods--box-shadow-third-bottom)',
                  },
                  borderRadius('var(--epods--border-radius)')
                ),
                borderStyle('solid')
              ),
              borderWidth('var(--epods--border-width)')
            ),
            borderColor('var(--epods--color-border-light)')
          ),
          { backgroundColor: 'var(--epods--color-bg-third-elevation)', overflow: 'hidden' }
        ),
        paddingSize(
          'var(--epods--dropdown-popover-padding-v)',
          '0',
          'calc(var(--epods--dropdown-popover-padding-v) - 5px)',
          '0'
        )
      );
    };
    var optionContentStyle = function ($theme, $selected, $isHighlighted, props) {
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                __assign(
                  __assign(
                    __assign(
                      __assign({}, marginSize('0', '0', '5px', '0')),
                      paddingSize(
                        'var(--epods--dropdown-popover-option-padding-v)',
                        'var(--epods--dropdown-popover-option-padding-h)',
                        'var(--epods--dropdown-popover-option-padding-v)',
                        'var(--epods--dropdown-popover-option-padding-h)'
                      )
                    ),
                    {
                      height:
                        props.size === 'large'
                          ? 'var(--epods--list-item-large-height)'
                          : props.size === 'compact'
                            ? 'var(--epods--list-item-compact-height)'
                            : props.size === 'mini'
                              ? 'var(--epods--list-item-mini-height)'
                              : 'var(--epods--list-item-default-height)',
                      display: 'flex',
                      alignContent: 'center',
                      fontFamily: $selected ? 'var(--epods--font-base-semibold)' : 'var(--epods--font-base)',
                      fontWeight: '100',
                      marginLeft: 'var(--epods--dropdown-popover-padding-h)',
                      marginRight: 'var(--epods--dropdown-popover-padding-h)',
                      fontSize:
                        props.size === 'compact'
                          ? 'var(--epods--dropdown-compact-font-size)'
                          : props.size === 'large'
                            ? 'var(--epods--dropdown-large-font-size)'
                            : props.size === 'mini'
                              ? 'var(--epods--dropdown-mini-font-size)'
                              : 'var(--epods--dropdown-default-font-size)',
                      color: 'var(--epods--color-text-primary)',
                    }
                  ),
                  borderWidth('var(--epods--border-width)')
                ),
                borderStyle('solid')
              ),
              borderColor($isHighlighted ? 'var(--epods--color-border-active)' : 'transparent')
            ),
            { backgroundColor: $selected && props.preset != 'multi' ? 'var(--epods--color-bg-active)' : 'transparent' }
          ),
          borderRadius('var(--epods--border-radius)')
        ),
        {
          span: {
            fontFamily: 'inherit',
          },
        }
      );
    };
    /**
     * TAGS OVERRIDES
     */
    var tagOverrideDropdown = function (props) {
      var tagBorderColor = function (disabled) {
        if (props.readOnly) {
          return borderColor('var(--epods--dropdown-multi-tag-readonly-border-color)');
        }
        if (disabled) {
          return borderColor('var(--epods--dropdown-multi-tag-disabled-border-color)');
        }
        return borderColor('var(--epods--dropdown-multi-tag-border-color)');
      };
      var _fontSize =
        props.size === 'compact'
          ? 'min(var(--epods--dropdown-compact-font-size), 18px)'
          : props.size === 'large'
            ? 'min(var(--epods--dropdown-large-font-size), 18px)'
            : props.size === 'mini'
              ? 'min(var(--epods--dropdown-mini-font-size), 18px)'
              : 'min(var(--epods--dropdown-default-font-size), 18px)';
      return {
        props: {
          overrides: {
            Root: {
              style: function (_a) {
                var $theme = _a.$theme,
                  $disabled = _a.$disabled;
                return __assign(
                  __assign(
                    __assign(
                      __assign(
                        {
                          paddingRight: $disabled ? '8px' : '0',
                          paddingLeft: '8px',
                          paddingTop: props.size === 'mini' || props.size === 'compact' ? '0' : '1px',
                          paddingBottom: props.size === 'mini' || props.size === 'compact' ? '0' : '1px',
                        },
                        borderRadius('var(--epods--dropdown-multi-tag-border-radius)')
                      ),
                      borderWidth('1px')
                    ),
                    tagBorderColor($disabled)
                  ),
                  {
                    color: props.readOnly
                      ? 'var(--epods--color-text-tag)'
                      : $disabled
                        ? 'var(--epods--color-text-tag-disabled)'
                        : 'var(--epods--color-text-tag)',
                    backgroundColor: props.readOnly
                      ? 'var(--epods--color-bg-tag-indigo)'
                      : $disabled
                        ? 'var(--epods--color-bg-tag-disabled)'
                        : 'var(--epods--color-bg-tag-indigo)',
                    display: props.preset == 'multi' ? 'none' : 'inherit',
                    marginTop: '0',
                    marginBottom: '0',
                    marginLeft: '0',
                    ':focus': __assign({}, focusRing),
                    height: props.size === 'mini' || props.size === 'compact' ? '20px' : '22px',
                  }
                );
              },
            },
            Action: {
              props: {
                role: 'button',
                tabIndex: 0,
              },
              style: function (_a) {
                var _b;
                var $theme = _a.$theme,
                  $disabled = _a.$disabled;
                return (
                  (_b = {
                    display: $disabled ? 'none' : 'inherit',
                    borderBottomLeftRadius: '0',
                    borderBottomRightRadius: 'calc(var(--epods--dropdown-multi-tag-border-radius) - 1px)',
                    borderTopRightRadius: 'calc(var(--epods--dropdown-multi-tag-border-radius) - 1px)',
                    borderTopLeftRadius: '0',
                    paddingRight: '8px',
                    paddingLeft: '3px',
                    marginLeft: '2px',
                    color: 'var(--epods--color-text-tag)',
                    ':hover': {
                      backgroundColor: props.readOnly ? 'inherit' : 'var(--epods--color-bg-tag-indigo-hover)',
                    },
                    ':active': {
                      backgroundColor: props.readOnly ? 'inherit' : 'var(--epods--color-bg-tag-indigo-active)',
                    },
                    ':selected': {
                      backgroundColor: props.readOnly ? 'inherit' : 'var(--epods--color-bg-tag-indigo-active)',
                    },
                    ':focus': __assign(
                      { backgroundColor: props.readOnly ? 'inherit' : 'var(--epods--color-bg-tag-indigo-active)' },
                      focusRing
                    ),
                    height: '20px',
                  }),
                  (_b[$theme.mediaQuery.large] = {
                    height: '22px',
                  }),
                  _b
                );
              },
            },
            Text: {
              style: {
                fontFamily: 'var(--epods--font-base)',
                lineHeight: '25px',
                fontSize: _fontSize,
              },
            },
            ActionIcon: {
              component: function () {
                return React__default['default'].createElement(MIcon, {
                  icon: 'close',
                  size: props.size === 'mini' ? '15px' : props.size === 'compact' ? '16px' : 'small',
                  color: 'var(--epods--color-text-primary)',
                });
              },
            },
          },
        },
      };
    };
    /**
     * CONFIGURATION FOR THE MULTI WITH BAGDE: FROM PRESETS
     */
    var multiSumaryDropdown = function (props, css) {
      if (props.preset === 'multi') {
        return {
          component: function (_props) {
            var _a, _b, _c, _d, _e;
            return React__default['default'].createElement(
              'div',
              {
                className: css(
                  __assign({ display: 'flex', justifyContent: 'space-between', flex: '1' }, inputSizesStyle(props))
                ),
              },
              ((_a = props.value) === null || _a === void 0 ? void 0 : _a.length) > 0 &&
                React__default['default'].createElement(
                  'span',
                  { className: css({ color: 'var(--epods--color-text-primary)' }) },
                  props.textMultiSummary
                ),
              ((_b = props.value) === null || _b === void 0 ? void 0 : _b.length) === 0 &&
                React__default['default'].createElement(
                  'span',
                  { className: css({ color: 'var(--epods--color-text-disabled)' }) },
                  props.placeholder
                ),
              props.preset === 'multi' &&
                React__default['default'].createElement(
                  'div',
                  null,
                  React__default['default'].createElement(
                    Badge,
                    { className: 'ml-xs', theme: 'grey' },
                    ((_c = props.value) === null || _c === void 0 ? void 0 : _c.length)
                      ? (_d = props.value) === null || _d === void 0
                        ? void 0
                        : _d.length
                      : 0
                  )
                ),
              (_e = _props) === null || _e === void 0 ? void 0 : _e.children
            );
          },
        };
      }
      return {};
    };

    var View$5 = function (props) {
      var _a = props.items,
        items = _a === void 0 ? [] : _a,
        onItemSelect = props.onItemSelect,
        _b = props.styleListContainer,
        styleListContainer =
          _b === void 0
            ? {
                width: '300px',
              }
            : _b,
        icon = props.icon,
        _c = props.disabled,
        disabled = _c === void 0 ? false : _c,
        multiselect = props.multiselect,
        children = props.children,
        buttongroupShape = props.buttongroupShape,
        className = props.className,
        overrides = props.overrides,
        _d = props.popoverPlacement,
        popoverPlacement = _d === void 0 ? popover.PLACEMENT.bottomLeft : _d,
        shape = props.shape,
        nestedComponent = props.nestedComponent,
        size = props.size,
        onKeyDown = props.onKeyDown,
        rest = __rest(props, [
          'items',
          'onItemSelect',
          'styleListContainer',
          'icon',
          'disabled',
          'multiselect',
          'children',
          'buttongroupShape',
          'className',
          'overrides',
          'popoverPlacement',
          'shape',
          'nestedComponent',
          'size',
          'onKeyDown',
        ]);
      var _icon = icon ? { iconBefore: icon } : {}; //TODO: review types
      var buttonRef = React__default['default'].createRef();
      var _e = __read(baseui.useStyletron(), 1),
        css = _e[0];
      var onKeyDownHandler = function (e) {
        var _a, _b;
        switch (e.key) {
          case 'ArrowDown':
            e.preventDefault();
            var element =
              (_b = (_a = buttonRef) === null || _a === void 0 ? void 0 : _a.current) === null || _b === void 0
                ? void 0
                : _b.lastChild;
            element.click();
            break;
        }
        onKeyDown && onKeyDown(e);
      };
      var spanRef = React__default['default'].useRef(null);
      var _f = __read(React.useState(false), 2),
        isOpen = _f[0],
        setOpen = _f[1];
      return React__default['default'].createElement(
        'div',
        __assign({ ref: buttonRef, className: css({ marginLeft: '1px' }) }, props.rootProps, {
          'data-epo': 'epo-dropdownpanel-' + version,
          part: 'epo-dropdownpanel-' + version,
        }),
        React__default['default'].createElement(
          Popover,
          {
            focusLock: true,
            placement: popoverPlacement,
            mountNode: spanRef.current,
            isOpen: isOpen,
            onClick: function (event) {
              return setOpen(!isOpen);
            },
            onClickOutside: function (event) {
              return setOpen(false);
            },
            onEsc: function () {
              return setOpen(false);
            },
            content: function () {
              return !props.nestedComponent
                ? React__default['default'].createElement(List$1, {
                    hideFocusRing: true,
                    size: props.size,
                    multiselect: multiselect,
                    items: items,
                    styleListContainer: styleListContainer,
                    onItemSelect: function (item) {
                      item.event.stopPropagation();
                      if (!multiselect) {
                        setOpen(false);
                      }
                      if (onItemSelect) {
                        onItemSelect(item);
                      }
                    },
                    overrides: overrides$7(props),
                  })
                : nestedComponent;
            },
            overrides: {
              Body: {
                style: function () {
                  return __assign({}, popOverBodyStyle());
                },
              },
              Arrow: {
                style: function (_a) {
                  var $theme = _a.$theme;
                  return __assign({}, popoverArrow$1());
                },
              },
              Inner: {
                style: function (_a) {
                  var $theme = _a.$theme;
                  return __assign({}, popoverInnerStyle());
                },
              },
            },
          },
          React__default['default'].createElement(
            Button,
            __assign({ disabled: disabled, className: className, iconAfter: 'keyboard_arrow_down' }, _icon, rest, {
              size: size,
              shape: buttongroupShape || shape,
              onKeyDown: onKeyDownHandler,
            }),
            children || (icon && ' ')
          )
        ),
        React__default['default'].createElement('span', { ref: spanRef })
      );
    };
    // function popoverArrow($theme: any, props: IDummyProps) {
    // 	return;
    // }

    var DropdownButton = function (props) {
      return React__default['default'].createElement(View$5, __assign({}, props));
    };

    var RadioIcon = baseui.styled('i', function (_a) {
      var $theme = _a.$theme;
      return {
        color: $theme.colors.tickMarkFill,
        fontSize: $theme.checkbox.tickSize,
        verticalAlign: '0',
      };
    });
    var RadioRoot = function ($theme) {
      return __assign(
        __assign({ alignItems: 'center' }, marginSize('0', '2px', '0', '2px')),
        paddingSize('0', '0', '0', '0')
      );
    };
    var RadioLabel = function ($theme, $disabled, props) {
      var marginBottom = props.description ? {} : { marginBottom: $theme.radio.labelPadding };
      return __assign(__assign({}, marginBottom), {
        paddingLeft: $theme.radio.labelPadding,
        alignItems: 'center',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        lineHeight: $theme.radio.labelHeight,
        fontFamily: 'var(--epods--font-base)',
        fontSize: $theme.radio.labelSize,
        marginRight: $theme.radio.labelHPadding,
        color: $disabled ? 'var(--epods--color-text-disabled)' : $theme.radio.labelColor,
      });
    };
    var RadioDescription = function ($theme) {
      return {
        maxWidth: 'none',
        marginLeft: $theme.radio.descriptionMargin,
        marginBottom: $theme.radio.labelPadding,
        alignItems: 'center',
        lineHeight: $theme.radio.descriptionHeight,
        fontFamily: 'var(--epods--font-base)',
        fontSize: $theme.radio.descriptionSize,
        color: $theme.radio.descriptionColor,
      };
    };
    var RadioInput = function ($theme, props) {
      var marginBottom = props.description
        ? {}
        : {
            marginTop: '0',
            marginRight: '0',
            marginBottom: $theme.radio.labelPadding,
            marginLeft: '0',
          }; // TODO: create new variable
      return __assign(
        {
          cursor: !props.disabled ? 'pointer' : 'not-allowed',
          height: $theme.checkbox.tickSize,
          width: $theme.checkbox.tickSize,
        },
        marginBottom
      );
    };
    /**
     * Outter dot color control
     */
    var RadioCheckmark = function (
      $theme,
      $isFocused,
      $isHovered,
      $isActive,
      $disabled,
      $checked,
      $isIndeterminate,
      props
    ) {
      var state = $checked ? State.CHECKED : State.UNCHECKED;
      var formState = props.error ? FormState.ERROR : FormState.DEFAULT;
      var pseudoState = $disabled ? PseudoState.DISABLED : $isHovered ? PseudoState.HOVER : PseudoState.DEFAULT;
      var styles = ALL_STYLES[state][formState][pseudoState];
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                __assign(
                  __assign(__assign({}, marginSize('0', '0', '0', '0')), {
                    height: $theme.checkbox.tickSize,
                    width: $theme.checkbox.tickSize,
                  }),
                  borderStyle('solid')
                ),
                borderWidth('1px')
              ),
              borderColor('transparent')
            ),
            styles
          ),
          props.error
            ? {
                '--epods--color-bg-primary': 'var(--epods--color-bg-toggle-error)',
              }
            : {}
        ),
        $isFocused ? focusRing : {}
      );
    };
    var RadioCheckmarkInner = function ($theme, $disabled, $checked) {
      return $disabled
        ? $checked
          ? { backgroundColor: 'var(--epods--color-text-inverted)' }
          : { backgroundColor: 'var(--epods--color-bg-inactive-boxes-disabled)' }
        : {};
    };

    var overrides$8 = function (props, dataProps, dataAria) {
      var rest = __rest(props, []);
      return {
        Root: {
          style: function (_a) {
            var $theme = _a.$theme;
            return RadioRoot();
          },
          props: __assign(
            __assign(
              { 'data-epo': 'epo-radio-' + version, part: 'epo-radio-' + version, className: props.className },
              dataProps
            ),
            getBaseCustomProps(props)
          ),
        },
        Label: {
          style: function (_a) {
            var $theme = _a.$theme,
              $disabled = _a.$disabled;
            return RadioLabel($theme, $disabled, props);
          },
        },
        Input: {
          style: function (_a) {
            var $theme = _a.$theme;
            return RadioInput($theme, props);
          },
          props: __assign(__assign(__assign({ id: props.id }, dataAria), getFormCustomProps(props)), {
            tabIndex: props.tabIndex || 0,
          }),
        },
        Description: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, RadioDescription($theme));
          },
          props: {
            'data-epo': 'epo-radio-' + version,
            part: 'epo-radio-' + version,
          },
        },
        RadioMarkOuter: {
          style: function (_a) {
            var $theme = _a.$theme,
              $isFocused = _a.$isFocused,
              $isHovered = _a.$isHovered,
              $isActive = _a.$isActive,
              $disabled = _a.$disabled,
              $checked = _a.$checked,
              $isIndeterminate = _a.$isIndeterminate;
            return RadioCheckmark(
              $theme,
              $isFocused,
              $isHovered,
              $isActive,
              $disabled,
              $checked,
              $isIndeterminate,
              rest
            );
          },
        },
        RadioMarkInner: {
          style: function (_a) {
            var $theme = _a.$theme,
              $disabled = _a.$disabled,
              $checked = _a.$checked;
            return __assign({}, RadioCheckmarkInner($theme, $disabled, $checked));
          },
        },
      };
    };

    var View$6 = React__default['default'].forwardRef(function (props, ref) {
      var HTMLAttrs = getHTMLAttributes(props);
      var overrides = props.overrides,
        rest = __rest(props, ['overrides']);
      var _a = __read(useStyletron(), 1),
        css = _a[0];
      return React__default['default'].createElement(
        'div',
        { className: props.className + ' ' + css({ maxWidth: '100%' }) },
        React__default['default'].createElement(
          radio.Radio,
          __assign({}, rest, {
            ref: ref,
            overrides: overrides
              ? baseui.mergeOverrides(overrides$8(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps), overrides)
              : overrides$8(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps),
          })
        )
      );
    });

    var Radio = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$6, __assign({}, props, { ref: ref }));
    });

    var RadioGroupRoot = function (props) {
      return {
        alignItems: 'flex-top',
        flexDirection: props.align === 'horizontal' ? 'row' : 'column',
        flexWrap: 'wrap',
      };
    };

    var radiogroupOverrides = function (props) {
      var overrides = props.overrides,
        children = props.children,
        disabled = props.disabled,
        required = props.required,
        isError = props.isError,
        error = props.error,
        autoFocus = props.autoFocus,
        labelPlacement = props.labelPlacement,
        onChange = props.onChange,
        onMouseEnter = props.onMouseEnter,
        onMouseLeave = props.onMouseLeave,
        onFocus = props.onFocus,
        onBlur = props.onBlur,
        rest = __rest(props, [
          'overrides',
          'children',
          'disabled',
          'required',
          'isError',
          'error',
          'autoFocus',
          'labelPlacement',
          'onChange',
          'onMouseEnter',
          'onMouseLeave',
          'onFocus',
          'onBlur',
        ]);
      return {
        RadioGroupRoot: {
          style: RadioGroupRoot(props),
          props: __assign(__assign(__assign({}, getBaseCustomProps(props)), rest), {
            'data-epo': 'epo-radio-group-' + version,
            part: 'epo-radio-group-' + version,
          }),
        },
      };
    };

    var View$7 = React__default['default'].forwardRef(function (props, ref) {
      var overrides = props.overrides,
        rest = __rest(props, ['overrides']);
      return React__default['default'].createElement(
        radio.RadioGroup,
        __assign({}, rest, {
          ref: ref,
          overrides: overrides
            ? baseui.mergeOverrides(radiogroupOverrides(rest), overrides)
            : radiogroupOverrides(rest),
        }),
        props.children
      );
    });

    var RadioGroup = React__default['default'].forwardRef(function (props, ref) {
      var items = props.items,
        rest = __rest(props, ['items']);
      return React__default['default'].createElement(
        View$7,
        __assign({}, rest, { ref: ref }),
        items &&
          items.map(function (item, _index) {
            return React__default['default'].createElement(Radio, __assign({ key: _index }, item), item.label);
          }),
        props.children
      );
    });

    var TextareaBaseStyle = function ($theme, _props, _isFocused) {
      return __assign(
        __assign(
          __assign(__assign({}, borderWidth($theme.textarea.inputBorderWidth)), borderColor($theme.colors.inputBorder)),
          marginSize('0', '0', '0', '0')
        ),
        {
          /**
           * Baseui v10.3.0 added the Root on the textarea and
           * borderStyle and borderRadius where not there - see DES-1228
           */
          borderStyle: 'solid',
          borderRadius: 'var(--epods--border-radius)',
          ':hover': __assign({}, borderColor($theme.colors.grey700)),
          overflow: 'hidden',
        }
      );
    };
    var TextareaBaseFontStyle = function ($theme, props) {
      return {
        fontSize:
          props.size === 'large'
            ? 'var(--epods--textarea-large-font-size)'
            : props.size === 'compact'
              ? 'var(--epods--textarea-compact-font-size)'
              : props.size === 'mini'
                ? 'var(--epods--textarea-mini-font-size)'
                : 'var(--epods--textarea-default-font-size)',
        lineHeight:
          props.size === 'large'
            ? 'var(--epods--textarea-large-line-height-size)'
            : props.size === 'compact'
              ? 'var(--epods--textarea-compact-line-height-size)'
              : props.size === 'mini'
                ? 'var(--epods--textarea-mini-line-height-size)'
                : 'var(--epods--textarea-default-line-height-size)',
        fontWeight: 100,
        fontFamily: 'var(--epods--font-secondary)',
        color: $theme.textarea.textareaTextColor,
      };
    };
    var TextareaEpoCustoms = function (_a, props) {
      var $theme = _a.$theme,
        $isFocused = _a.$isFocused,
        $error = _a.$error,
        $positive = _a.$positive,
        warning = _a.warning;
      var focusCtrl = $isFocused ? TextareaContainerFocused($theme) : {};
      var errorCtrl = $error ? TextareaContainerError($theme, $error) : {};
      var positiveCtrl = $positive ? TextareaContainerPositive($theme, $positive) : {};
      var readonlyCtrl = props.readOnly ? TextareaReadonlyStyles() : {};
      var disabledCtrl = props.disabled ? TextareaDisabledStyles($theme) : {};
      var resizable = props.resizable ? TextareaContainerResizable : {};
      var warningCtrl = warning ? TextareaContainerWarning($theme, warning) : {};
      return __assign(
        __assign(
          __assign(
            __assign(__assign(__assign(__assign({}, focusCtrl), errorCtrl), positiveCtrl), readonlyCtrl),
            disabledCtrl
          ),
          resizable
        ),
        warningCtrl
      );
    };
    var TextareaDisabledInputStyles = function ($theme, $disabled) {
      return __assign(
        __assign(
          {
            color: $disabled ? $theme.textarea.textareaPlaceholderColor : $theme.textarea.textareaTextColor,
            boxShadow: 'none',
          },
          borderWidth('0')
        ),
        { backgroundColor: 'transparent' }
      );
    };
    var TextareaInputResizable = function (props) {
      // Values shouldn't be manipulated by the theme provider
      if (props.resizable) {
        return {
          minHeight: '100px',
          minWidth: '300px',
          width: '100vw',
          resize: 'both',
        };
      }
      return {};
    };
    var TextareaSpacing = function ($theme, props) {
      var ph =
        props.size === 'large'
          ? 'var(--epods--textarea-large-padding-horizontal)'
          : props.size === 'compact'
            ? 'var(--epods--textarea-compact-padding-horizontal)'
            : props.size === 'mini'
              ? 'var(--epods--textarea-mini-padding-horizontal)'
              : 'var(--epods--textarea-default-padding-horizontal)';
      var pv =
        props.size === 'large'
          ? 'var(--epods--textarea-large-padding-vertical)'
          : props.size === 'compact'
            ? 'var(--epods--textarea-compact-padding-vertical)'
            : props.size === 'mini'
              ? 'var(--epods--textarea-mini-padding-vertical)'
              : 'var(--epods--textarea-default-padding-vertical)';
      return __assign({}, paddingSize(pv, ph, pv, ph));
    };
    var TextareaContainerFocused = function ($theme, $isFocused) {
      return __assign(__assign(__assign({}, focusRingNoGap), borderColor('transparent !important')), {
        backgroundColor: $theme.colors.inputFill,
      });
    };
    var TextareaContainerError = function ($theme, $error) {
      return __assign(__assign({}, borderColor($error ? $theme.colors.inputBorderError : $theme.colors.inputBorder)), {
        backgroundColor: $error ? $theme.colors.inputFillError : $theme.colors.inputFill,
      });
    };
    var TextareaContainerPositive = function ($theme, $positive) {
      return __assign(
        __assign({}, borderColor($positive ? $theme.colors.inputBorderPositive : $theme.colors.inputBorder)),
        { backgroundColor: $positive ? $theme.colors.inputFillPositive : $theme.colors.inputFill }
      );
    };
    var TextareaContainerWarning = function ($theme, warning) {
      return __assign(
        __assign({}, borderColor(warning ? $theme.colors.inputBorderWarning : $theme.colors.inputBorder)),
        {
          backgroundColor: warning ? $theme.colors.inputFillWarning : $theme.colors.inputFill,
        }
      );
    };
    var TextareaReadonlyStyles = function ($theme) {
      return {
        backgroundColor: 'var(--epods--color-bg-input-readonly)',
        ':hover': {
          backgroundColor: 'var(--epods--color-bg-input-readonly)',
        },
      };
    };
    var TextareaDisabledStyles = function ($theme) {
      return __assign(
        __assign(__assign({}, borderColor($theme.colors.inputBorder)), borderWidth($theme.textarea.inputBorderWidth)),
        {
          backgroundColor: $theme.colors.inputFill,
          color: 'var(--epods--color-text-disabled)',
          ':hover': {
            backgroundColor: $theme.colors.inputFill,
          },
        }
      );
    };
    var TextareaContainerResizable = {
      maxWidth: '100%',
      width: 'min-content',
    };

    var overrides$9 = function (props, disabled) {
      var HTMLAttrs = getHTMLAttributes(props);
      var _a = HTMLAttrs.rest,
        autoFocus = _a.autoFocus,
        onFocus = _a.onFocus,
        onBlur = _a.onBlur,
        inputRef = _a.inputRef,
        children = _a.children,
        resizable = _a.resizable,
        error = _a.error,
        positive = _a.positive,
        overrides = _a.overrides,
        clearable = _a.clearable,
        rest = __rest(_a, [
          'autoFocus',
          'onFocus',
          'onBlur',
          'inputRef',
          'children',
          'resizable',
          'error',
          'positive',
          'overrides',
          'clearable',
        ]);
      var warning = props.warning;
      return {
        /**
         * Baseui v10.3.0 added the Root on the textarea and
         * the content is pushed on the right and it breaks
         * the normal behaviour - see DES-1228
         */
        Root: {
          style: __assign(
            __assign(
              __assign(
                {
                  borderTopWidth: '0',
                  borderRightWidth: '0',
                  borderBottomWidth: '0',
                  borderLeftWidth: '0',
                  backgroundColor: 'transparent',
                },
                marginSize('2px', '2px', '2px', '2px')
              ),
              paddingSize('0', '0', '0', '0')
            ),
            { overflow: 'visible' }
          ),
        },
        Input: {
          props: __assign(__assign(__assign(__assign({}, getFormCustomProps(props)), HTMLAttrs.ariaProps), rest), {
            name: props.name,
            tabIndex: props.tabIndex || 0,
            readOnly: props.readOnly ? 'readonly' : undefined,
          }),
          style: function (_a) {
            var $theme = _a.$theme,
              $disabled = _a.$disabled;
            return __assign(
              __assign(
                __assign(__assign({}, TextareaInputResizable(props)), TextareaBaseFontStyle($theme, props)),
                TextareaDisabledInputStyles($theme, $disabled || disabled)
              ),
              TextareaSpacing($theme, props)
            );
          },
        },
        InputContainer: {
          props: __assign(__assign(__assign({}, getBaseCustomProps(props)), HTMLAttrs.dataProps), {
            className: props.className,
            'data-epo': 'epo-textarea-' + version,
            part: 'epo-textarea-' + version,
            key: props.key,
            tabIndex: props.tabIndex || 0,
          }),
          style: function (_a) {
            var $theme = _a.$theme,
              $isFocused = _a.$isFocused,
              $error = _a.$error,
              $positive = _a.$positive;
            return __assign(
              __assign(__assign({}, TextareaBaseFontStyle($theme, props)), TextareaBaseStyle($theme)),
              TextareaEpoCustoms(
                { $theme: $theme, $isFocused: $isFocused, $error: $error, $positive: $positive, warning: warning },
                props
              )
            );
          },
        },
      };
    };

    var View$8 = React__default['default'].forwardRef(function (props, ref) {
      var _a = props.clearable,
        clearable = _a === void 0 ? false : _a,
        _b = props.required,
        required = _b === void 0 ? false : _b,
        _c = props.error,
        error = _c === void 0 ? false : _c,
        _d = props.positive,
        positive = _d === void 0 ? false : _d,
        _e = props.disabled,
        disabled = _e === void 0 ? false : _e,
        overrides = props.overrides,
        rest = __rest(props, ['clearable', 'required', 'error', 'positive', 'disabled', 'overrides']);
      return React__default['default'].createElement(
        textarea.Textarea,
        __assign({ ref: ref, clearable: clearable, required: required, error: error, positive: positive }, rest, {
          overrides: overrides
            ? baseui.mergeOverrides(overrides$9(props, disabled), overrides)
            : overrides$9(props, disabled),
        })
      );
    });

    var Textarea = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$8, __assign({ ref: ref }, props));
    });

    // Toggle base styles
    var ToggleBaseStyles = {
      alignItems: 'center',
      display: 'inline-flex',
      marginBottom: 0,
    };
    var ToggleTrackBaseStyles = __assign(__assign({ minHeight: '22px' }, borderRadius('13px')), { paddingLeft: '3px' });
    var ToggleCircleStyles = function (_a) {
      var $theme = _a.$theme,
        $error = _a.$error,
        $checked = _a.$checked,
        $isHovered = _a.$isHovered,
        $isFocused = _a.$isFocused;
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                { width: '16px', height: '16px', backgroundColor: $theme.toggle.toggleCircleBackground },
                borderWidth($error && !$checked ? '1px' : '0')
              ),
              borderStyle('solid')
            ),
            borderColor($isHovered ? $theme.toggle.toggleTrackErrorHoverBorder : $theme.toggle.toggleTrackErrorBorder)
          ),
          marginSize('0px !important', '0px !important', '0px !important', '0px !important')
        ),
        { boxShadow: 'none' }
      );
    };
    // Toggle track default styles
    var ToggleTrack = function ($theme, $isHovered, $error, $checked, $disabled, $isFocused) {
      // Default
      var result = __assign(
        __assign({ backgroundColor: $theme.colors.toggleTrackFill }, borderWidth('1px')),
        $isFocused ? focusRing : {}
      );
      if ($isHovered) {
        result = __assign(__assign({}, result), { backgroundColor: $theme.toggle.toggleTrackHover });
      }
      // Checked
      if ($checked) {
        result = __assign(__assign({}, result), { backgroundColor: 'var(--epods--color-bg-primary)' });
        if ($isHovered) {
          result = __assign(__assign({}, result), { backgroundColor: 'var(--epods--color-bg-primary-hover)' });
        }
      }
      // Error
      if ($error) {
        result = __assign(
          __assign(
            __assign(__assign(__assign({}, result), borderWidth('1px')), borderStyle('solid')),
            borderColor($theme.toggle.toggleTrackErrorBorder)
          ),
          {
            // override focusRing color
            '--epods--color-bg-primary': $theme.toggle.toggleTrackErrorBorder,
          }
        );
        if ($isHovered) {
          result = __assign(
            __assign(__assign({}, result), { backgroundColor: $theme.toggle.toggleTrackErrorHover }),
            borderColor($theme.toggle.toggleTrackErrorHoverBorder)
          );
        }
        if ($checked) {
          result = __assign(__assign(__assign({}, result), borderStyle('solid')), {
            backgroundColor: $theme.toggle.toggleTrackErrorChecked,
          });
          if ($isHovered) {
            result = __assign(
              __assign(__assign({}, result), { backgroundColor: $theme.toggle.toggleTrackErrorCheckedHover }),
              borderColor($theme.toggle.toggleTrackErrorCheckedHover)
            );
          }
        }
      }
      // Disabled
      if ($disabled) {
        result = __assign(__assign({}, result), { backgroundColor: $theme.colors.toggleTrackFillDisabled });
        if ($checked) {
          result = __assign(__assign({}, result), { backgroundColor: $theme.toggle.toggleTrackDisabledChecked });
        }
      }
      return result;
    };
    var ToggleTrackInnerLabelStyles = function (_a, props) {
      var $theme = _a.$theme,
        $checked = _a.$checked;
      return props.innerLabels
        ? {
            position: 'relative',
            width: '54px',
            '::before': {
              position: 'absolute',
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              // Note: what comes after "/" is the alternative text
              content: props.innerLabels && '"' + props.innerLabels[0] + '"',
              opacity: $checked ? 1 : 0,
            },
            '::after': {
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              // Note: what comes after "/" is the alternative text
              content: props.innerLabels && '"' + props.innerLabels[1] + '"',
              opacity: $checked ? 0 : 1,
            },
            '::before, ::after': {
              color: 'var(--epods--color-text-inverted)',
              transition: 'opacity 200ms ease-out',
            },
          }
        : {};
    };
    var ToggleInnerLabelStyles = function (_a, props) {
      var $theme = _a.$theme,
        $checked = _a.$checked;
      return props.innerLabels
        ? {
            transform: $checked ? 'translateX(calc(100% + 14px))' : 'translateX(0)',
          }
        : {};
    };
    var ToggleLabelStyles = function (_a) {
      var $theme = _a.$theme;
      return __assign(__assign(__assign({}, marginSize('0', '0', '0', '0')), paddingSize('0', '0', '0', '0')), {
        lineHeight: $theme.radio.labelHeight,
        fontFamily: 'var(--epods--font-base)',
        fontSize: $theme.radio.labelSize,
        color: 'var(--epods--color-text-primary)',
      });
    };

    var overrides$a = function (props) {
      var HTMLAttrs = getHTMLAttributes(props);
      return {
        Root: {
          style: ToggleBaseStyles,
          props: __assign(
            __assign(
              __assign({ 'data-epo': 'epo-toggle-' + version, part: 'epo-toggle-' + version }, HTMLAttrs.dataProps),
              { className: props.className }
            ),
            getBaseCustomProps(props)
          ),
        },
        Input: {
          props: __assign(__assign({ id: props.id }, HTMLAttrs.ariaProps), getFormCustomProps(props)),
        },
        Label: {
          // TODO see if we can remove this
          // props: {
          // 	$as: 'span',
          // },
          style: function (props) {
            return ToggleLabelStyles(props);
          },
        },
        ToggleInner: {
          // TODO see if we can remove this
          // props: {
          // 	$as: 'span',
          // },
        },
        Toggle: {
          style: function (_a) {
            var $theme = _a.$theme,
              $error = _a.$error,
              $checked = _a.$checked,
              $isHovered = _a.$isHovered,
              $isFocused = _a.$isFocused;
            var styles = ToggleCircleStyles({
              $theme: $theme,
              $error: $error,
              $checked: $checked,
              $isHovered: $isHovered,
              $isFocused: $isFocused,
            });
            return __assign(
              __assign({}, styles),
              props.innerLabels
                ? ToggleInnerLabelStyles(
                    { $theme: $theme, $error: $error, $checked: $checked, $isFocused: $isFocused },
                    props
                  )
                : {}
            );
          },
        },
        ToggleTrack: {
          style: function (_a) {
            var $theme = _a.$theme,
              $checked = _a.$checked,
              $isHovered = _a.$isHovered,
              $error = _a.$error,
              $disabled = _a.$disabled,
              $isFocused = _a.$isFocused;
            var toggleProps = {};
            toggleProps = ToggleTrack($theme, $isHovered, $error, $checked, $disabled, $isFocused);
            return __assign(
              __assign(__assign({}, toggleProps), ToggleTrackBaseStyles),
              props.innerLabels
                ? ToggleTrackInnerLabelStyles(
                    {
                      $theme: $theme,
                      $checked: $checked,
                      $isHovered: $isHovered,
                      $error: $error,
                      $disabled: $disabled,
                    },
                    props
                  )
                : {}
            );
          },
          props: {
            $as: 'span',
          },
        },
      };
    };

    var View$9 = React__default['default'].forwardRef(function (_a, ref) {
      var overrides = _a.overrides,
        props = __rest(_a, ['overrides']);
      return React__default['default'].createElement(
        checkbox.Checkbox,
        __assign({}, props, {
          ref: ref,
          checkmarkType: checkbox.STYLE_TYPE.toggle_round,
          overrides: overrides ? baseui.mergeOverrides(overrides$a(props), overrides) : overrides$a(props),
        }),
        props.children
      );
    });

    var Toggle$1 = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$9, __assign({ 'aria-label': 'toggle' }, props, { ref: ref }));
    });

    var datepickerLiterals = {
      prevMonth: 'Previous month',
      nextMonth: 'Next month',
    };

    var MonthYearSelectIconContainer = styletronReact.styled('div', {
      height: '20px',
    });
    var WeekdayHeaderStyles = function ($theme) {
      return {
        color: 'var(--epods--color-text-primary)',
        fontSize: 'var(--epods--font-size-p)',
        fontFamily: 'var(--epods--font-base)',
        width: $theme.calendar.dayWidth,
        height: 'var(--epods--font-height-p)',
        marginBottom: $theme.calendar.weekPaddingBottom,
        paddingTop: '0',
        paddingBottom: '0',
        lineHeight: 'var(--epods--font-height-p)',
        backgroundColor: 'var(--epods--color-bg-heading)',
      };
    };
    var DayStyles = function (_a) {
      var $theme = _a.$theme,
        $isHighlighted = _a.$isHighlighted,
        $selected = _a.$selected,
        $isHovered = _a.$isHovered,
        $outsideMonth = _a.$outsideMonth,
        $date = _a.$date;
      var today = new Date(new Date().setHours(0, 0, 0, 0)).toISOString();
      var isToday = $date.toISOString() === today;
      // Note: highlighted === isHovered
      var bgColor = $selected
        ? __assign(
            __assign(
              {
                backgroundColor: 'var(--epods--color-bg-brand)',
                borderTopWidth: '1px',
                borderRightWidth: '1px',
                borderBottomWidth: '1px',
                borderLeftWidth: '1px',
              },
              borderStyle('solid')
            ),
            {
              borderTopColor: 'var(--epods--color-cyan-a-400)',
              borderRightColor: 'var(--epods--color-cyan-a-400)',
              borderBottomColor: 'var(--epods--color-cyan-a-400)',
              borderLeftColor: 'var(--epods--color-cyan-a-400)',
              outline: '1px solid var(--epods--color-cyan-a-400)',
            }
          )
        : $isHovered
          ? __assign(
              __assign(
                {
                  backgroundColor: 'transparent',
                  borderTopWidth: '1px',
                  borderRightWidth: '1px',
                  borderBottomWidth: '1px',
                  borderLeftWidth: '1px',
                },
                borderStyle('solid')
              ),
              {
                borderTopColor: 'var(--epods--color-text-primary)',
                borderRightColor: 'var(--epods--color-text-primary)',
                borderBottomColor: 'var(--epods--color-text-primary)',
                borderLeftColor: 'var(--epods--color-text-primary)',
              }
            )
          : {};
      var rangeBackgroundColor = {
        backgroundColor: 'var(--epods--color-bg-visited)',
      };
      return {
        width: $theme.calendar.dayWidth,
        height: $theme.calendar.dayHeight,
        lineHeight: $theme.calendar.dayHeight,
        fontSize: 'var(--epods--font-size-p)',
        paddingBottom: '0',
        paddingTop: '0',
        marginTop: $theme.calendar.marginTop,
        marginBottom: $theme.calendar.marginBottom,
        fontFamily: 'var(--epods--font-base)',
        color: $selected ? 'var(--epods--color-text-inverted)' : 'var(--epods--color-text-primary)',
        ':before': __assign({}, rangeBackgroundColor),
        ':after': __assign(
          __assign(
            __assign(__assign({}, borderRadius('var(--epods--border-radius)')), { boxShadow: 'none' }),
            isToday
              ? borderColor('var(--epods--color-border-active) !important')
              : ($selected && !($isHovered || $isHighlighted)) || $outsideMonth
                ? borderColor('transparent')
                : borderColor('var(--epods--color-bg-primary)')
          ),
          bgColor
        ),
        ':last-child:before': {
          borderBottomRightRadius: 'var(--epods--border-radius) !important',
          borderTopRightRadius: 'var(--epods--border-radius) !important',
        },
        ':first-child:before': {
          borderBottomLeftRadius: 'var(--epods--border-radius) !important',
          borderTopLeftRadius: 'var(--epods--border-radius) !important',
        },
      };
    };
    var DatepickerSpacingGlobal = function (theme) {
      return {
        paddingLeft: theme.calendar.containerPaddingHorizontal,
        paddingRight: theme.calendar.containerPaddingHorizontal,
        paddingTop: theme.calendar.containerPaddingTop,
        paddingBottom: theme.calendar.containerPaddingBottom,
      };
    };
    var DatepickerSpacingMonthSelector = function (theme) {
      return {
        paddingLeft: 'var(--epods--space-inset-m)',
        paddingRight: 'var(--epods--space-inset-m)',
        paddingTop: theme.calendar.containerPaddingTop,
        paddingBottom: theme.calendar.containerPaddingBottom,
        backgroundColor: 'var(--epods--color-bg-heading)',
      };
    };
    var DatepickerSpacingWeek = function (theme) {
      return {
        paddingBottom: '0',
        marginTop: '0',
        marginBottom: '0',
        paddingTop: '0',
      };
    };
    var DatepickerMothSelectorOption = __assign(
      __assign(
        __assign(__assign(__assign({}, borderWidth('1px')), borderColor('transparent')), borderStyle('solid')),
        borderRadius('var(--epods--border-radius)')
      ),
      {
        marginLeft: '4px',
        marginRight: '4px',
        color: 'var(--epods--color-text-primary)',
        fontFamily: 'var(--epods--font-base)',
        fontSize: '16px',
        lineHeight: '24px',
        paddingTop: '5px',
        paddingBottom: '5px',
        backgroundColor: 'var(--epods--color-bg-third-elevation)',
        fontWeiht: '100',
        ':hover': __assign(
          __assign(
            { borderTopWidth: '1px', borderRightWidth: '1px', borderBottomWidth: '1px', borderLeftWidth: '1px' },
            borderStyle('solid')
          ),
          {
            borderTopColor: 'var(--epods--color-text-primary)',
            borderRightColor: 'var(--epods--color-text-primary)',
            borderBottomColor: 'var(--epods--color-text-primary)',
            borderLeftColor: 'var(--epods--color-text-primary)',
            backgroundColor: 'var(--epods--color-bg-third-elevation)',
            color: 'var(--epods--color-text-primary)',
          }
        ),
      }
    );

    var InputBaseStyle = function ($theme, _props, _isFocused) {
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                __assign({}, borderWidth($theme.input.inputBorderWidth)),
                borderColor($theme.colors.inputBorder)
              ),
              borderRadius('var(--epods--border-radius)')
            ),
            borderStyle('solid')
          ),
          marginSize('2px', '2px', '2px', '2px')
        ),
        {
          ':hover': __assign({}, borderColor($theme.input.inputHoverBorder)),
          height:
            _props.size === 'large'
              ? 'var(--epods--input-large-height)'
              : _props.size === 'compact'
                ? 'var(--epods--input-compact-height)'
                : _props.size === 'mini'
                  ? 'var(--epods--input-mini-height)'
                  : 'var(--epods--input-default-height)',
          alignItems: 'center',
          backgroundColor: $theme.colors.inputFill,
        }
      );
    };
    var InputBaseFontStyle = function ($theme, props) {
      return __assign(__assign({ maxWidth: '100%', minWidth: '0' }, $theme.typography.fontBaseP), {
        fontSize:
          props.size === 'large'
            ? 'var(--epods--input-large-font-size)'
            : props.size === 'compact'
              ? 'var(--epods--input-compact-font-size)'
              : props.size === 'mini'
                ? 'var(--epods--input-mini-font-size)'
                : 'var(--epods--input-default-font-size)',
        color: 'var(--epods--color-text-primary)',
      });
    };
    var InputSpacing = function ($theme, props) {
      return {
        paddingTop: $theme.input.inputPaddingTopBottom,
        paddingBottom: $theme.input.inputPaddingTopBottom,
        paddingLeft: props.iconBefore ? '0' : $theme.input.inputPaddingSide,
      };
    };
    var InputContainerFocused = function ($theme, $isFocused) {
      return __assign(__assign({}, $isFocused ? focusRingNoGap : {}), borderColor('transparent !important'));
    };
    var InputContainerError = function ($theme, $error) {
      return __assign(__assign({}, borderColor($error ? $theme.colors.inputBorderError : $theme.colors.inputBorder)), {
        backgroundColor: $error ? $theme.colors.inputFillError : $theme.colors.inputFill,
      });
    };
    var InputContainerWarning = function ($theme, $warning) {
      return __assign(
        __assign({}, borderColor($warning ? $theme.colors.inputBorderWarning : $theme.colors.inputBorder)),
        { backgroundColor: $warning ? $theme.colors.inputFillWarning : $theme.colors.inputFill }
      );
    };
    var InputContainerPositive = function ($theme, $positive) {
      return __assign(
        __assign({}, borderColor($positive ? $theme.colors.inputBorderPositive : $theme.colors.inputBorder)),
        { backgroundColor: $positive ? $theme.colors.inputFillPositive : $theme.colors.inputFill }
      );
    };
    var InputReadonlyStyles = function ($theme) {
      return __assign(
        __assign({ backgroundColor: $theme.colors.inputFillReadOnly }, borderColor($theme.colors.inputBorderReadonly)),
        {
          ':hover': {
            backgroundColor: $theme.colors.inputFillReadOnly,
          },
        }
      );
    };
    var InputDisabledStyles = function ($theme) {
      return __assign(
        __assign(
          __assign({}, borderColor($theme.colors.inputBorderDisabled)),
          borderWidth($theme.input.inputBorderWidth)
        ),
        {
          backgroundColor: $theme.colors.inputFill,
          color: 'var(--epods--color-text-disabled)',
          ':hover': {
            backgroundColor: $theme.colors.inputFill,
          },
        }
      );
    };
    var InputEpoCustoms = function ($theme, $isFocused, $error, $positive, $warning, props) {
      var focusCtrl = $isFocused ? InputContainerFocused($theme, $isFocused) : {};
      var errorCtrl = $error ? InputContainerError($theme, $error) : {};
      var positiveCtrl = $positive ? InputContainerPositive($theme, $positive) : {};
      var warningCtrl = $warning ? InputContainerWarning($theme, $warning) : {};
      var readonlyCtrl = props.readOnly && !props.disabled ? InputReadonlyStyles($theme) : {};
      var disabledCtrl = props.disabled && !props.readOnly ? InputDisabledStyles($theme) : {};
      var readOnlyColorType =
        props.readOnly && props.disabled ? { backgroundColor: $theme.colors.inputFillReadOnly } : {};
      return __assign(
        __assign(
          __assign(
            __assign(__assign(__assign(__assign({}, focusCtrl), errorCtrl), positiveCtrl), warningCtrl),
            readonlyCtrl
          ),
          disabledCtrl
        ),
        readOnlyColorType
      );
    };
    var ForceRemoveBorders = __assign(
      {
        //TODO: remove !important
        maxWidth: '100%',
        boxShadow: 'none !important',
      },
      borderWidth('0 !important')
    );
    var InputDisabledStyle = function ($theme, props) {
      if (props.disabled) {
        return {
          cursor: 'hand',
        };
      }
    };
    var InputColorStyle = function ($theme, props) {
      if (props.type === 'color') {
        return {
          height: $theme.input.inputColorHeightP,
          paddingBottom: '0',
          paddingTop: '0',
        };
      }
    };
    var IconBeforeInputStyles = function ($theme) {
      return {
        paddingLeft: $theme.input.inputPaddingLeftIconBefore,
        paddingRight: $theme.input.inputPaddingRightIconBefore,
        alignItems: 'center',
        display: 'flex',
      };
    };
    var IconAfterInputStyles = function ($theme) {
      return {
        paddingRight: $theme.input.inputPaddingRightIconAfter,
        alignItems: 'center',
        display: 'flex',
      };
    };

    var overridesInput = function (props, dataProps, dataAria, noDataAriaProps) {
      var clearOnEscape = noDataAriaProps.clearOnEscape,
        autoComplete = noDataAriaProps.autoComplete,
        autoFocus = noDataAriaProps.autoFocus,
        inputRef = noDataAriaProps.inputRef,
        className = noDataAriaProps.className,
        rest = __rest(noDataAriaProps, ['clearOnEscape', 'autoComplete', 'autoFocus', 'inputRef', 'className']);
      delete rest['root-props'];
      delete rest['input-props'];
      return {
        Root: {
          style: function (_a) {
            var $theme = _a.$theme,
              $isFocused = _a.$isFocused,
              $error = _a.$error,
              $positive = _a.$positive;
            return __assign(
              __assign(__assign({}, InputBaseFontStyle($theme, props)), InputBaseStyle($theme, props)),
              InputEpoCustoms($theme, $isFocused, $error, $positive, false, props)
            );
          },
          props: {
            'data-epo': 'epo-input-' + version,
            part: 'epo-input-' + version,
          },
        },
        InputContainer: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(__assign({}, ForceRemoveBorders), { backgroundColor: 'transparent' });
          },
        },
        Input: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(
              __assign(
                __assign(
                  __assign(__assign({}, InputBaseFontStyle($theme, props)), InputSpacing($theme, props)),
                  InputDisabledStyle($theme, props)
                ),
                InputColorStyle($theme, props)
              ),
              { backgroundColor: 'transparent', color: 'var(--epods--color-text-primary)' }
            );
          },
        },
        ClearIcon: {
          component: function (_a) {
            var $isFocused = _a.$isFocused,
              $isFocusVisible = _a.$isFocusVisible,
              $disabled = _a.$disabled,
              $size = _a.$size,
              $error = _a.$error,
              $positive = _a.$positive,
              $required = _a.$required,
              $adjoined = _a.$adjoined,
              args = __rest(_a, [
                '$isFocused',
                '$isFocusVisible',
                '$disabled',
                '$size',
                '$error',
                '$positive',
                '$required',
                '$adjoined',
              ]);
            return React__default['default'].createElement(CloseIconComponent, __assign({}, args));
          },
        },
        MaskToggleButton: {
          style: function () {
            return {
              ':focus': focusRing,
            };
          },
        },
        ClearIconContainer: {
          style: function () {
            return {
              paddingRight: props.iconAfter ? '0' : '12px',
            };
          },
        },
        EndEnhancer: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(__assign({}, IconAfterInputStyles($theme)), { backgroundColor: 'transparent' });
          },
        },
        StartEnhancer: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(__assign({}, IconBeforeInputStyles($theme)), { backgroundColor: 'transparent' });
          },
        },
      };
    };

    var MonthButtons = function (_a) {
      var icon = _a.icon,
        tooltip = _a.tooltip,
        children = _a.children,
        rest = __rest(_a, ['icon', 'tooltip', 'children']);
      return React__default['default'].createElement(
        StatefulPopover$1,
        { triggerType: 'hover', content: tooltip, placement: 'top' },
        React__default['default'].createElement(
          Button,
          __assign({ theme: 'tertiary-phantom', size: 'compact', iconBefore: icon }, rest)
        )
      );
    };
    var YearButton = function (_a) {
      var icon = _a.icon,
        tooltip = _a.tooltip,
        children = _a.children,
        rest = __rest(_a, ['icon', 'tooltip', 'children']);
      var _b = __read(useStyletron(), 1),
        css = _b[0];
      return React__default['default'].createElement(MIcon, {
        icon: 'keyboard_arrow_down',
        color: 'var(--epods--color-text-primary)',
        size: 'small',
        className: css({ marginLeft: 'var(--epods--space-inset-xs)' }),
      });
    };
    var InputIcon = function (_a) {
      var _b = _a.size,
        size = _b === void 0 ? 'small' : _b;
      var _c = __read(useStyletron(), 1),
        css = _c[0];
      var _iconSize =
        size == 'large' ? 'var(--epods--button-large-icon-size)' : 'var(--epods--button-default-icon-size)';
      return React__default['default'].createElement(MIcon, {
        icon: 'calendar_today',
        size: _iconSize,
        color: 'var(--epods--color-text-primary)',
        className: css({
          marginRight: 'calc(00px - var(--epods--padding-right-iconBefore-input))',
          display: 'block',
          width: '1em',
          direction: 'rtl',
        }),
      });
    };
    var overrides$b = function (props, dataProps, dataAria, propsRest, IOverrides) {
      var _a, _b, _c;
      var InputOver = IOverrides
        ? baseui.mergeOverrides(
            overridesInput(props, dataProps, dataAria, propsRest),
            (_b = (_a = IOverrides) === null || _a === void 0 ? void 0 : _a.props) === null || _b === void 0
              ? void 0
              : _b.overrides
          )
        : overridesInput(props, dataProps, dataAria, propsRest);
      console.log('InputOver :: ', InputOver, IOverrides);
      return {
        Root: {
          props: __assign(
            __assign(
              {},
              __assign(
                __assign(
                  {
                    className: props.className,
                    'data-epo': 'epo-datepicker-' + version,
                    part: 'epo-datepicker-' + version,
                  },
                  getBaseCustomProps(props)
                ),
                dataProps
              )
            ),
            {
              style: {
                borderRadius: '4px',
                borderTopWidth: '1px',
                borderRightWidth: '1px',
                borderBottomWidth: '1px',
                borderLeftWidth: '1px',
                borderTopStyle: 'solid',
                borderRightStyle: 'solid',
                borderBottomStyle: 'solid',
                borderLeftStyle: 'solid',
                borderTopColor: 'var(--epods--color-border)',
                borderRightColor: 'var(--epods--color-border)',
                borderBottomColor: 'var(--epods--color-border)',
                borderLeftColor: 'var(--epods--color-border)',
              },
            }
          ),
        },
        Input: {
          props: __assign(
            __assign(__assign(__assign({ id: props.id }, dataAria), getFormCustomProps(props)), {
              placeholder: props.range
                ? props.timeSelectStart
                  ? 'dd.mm.yyyy hh:mm - dd.mm.yyyy hh:mm'
                  : 'dd.mm.yyyy - dd.mm.yyyy'
                : props.timeSelectStart
                  ? 'dd.mm.yyyy hh:mm'
                  : 'dd.mm.yyyy',
              startEnhancer: React__default['default'].createElement(InputIcon, { size: props.size }),
              clearOnEscape: true,
              overrides: __assign({}, InputOver),
            }),
            (_c = IOverrides) === null || _c === void 0 ? void 0 : _c.props
          ),
        },
        CalendarHeader: {
          style: function (_a) {
            var $theme = _a.$theme;
            return DatepickerSpacingMonthSelector($theme);
          },
        },
        CalendarContainer: {
          style: function (_a) {
            var $theme = _a.$theme;
            return DatepickerSpacingGlobal($theme);
          },
        },
        MonthYearSelectButton: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(__assign({ height: '26px' }, borderRadius('var(--epods--border-radius)')), {
              ':focus': {
                outline: '0',
                boxShadow: '0 0 0 2px var(--epods--color-border-focus)',
              },
            });
          },
        },
        MonthYearSelectIconContainer: {
          // TODO: improve with next Icon component approach
          component: function () {
            return React__default['default'].createElement(YearButton, null);
          },
        },
        MonthYearSelectStatefulMenu: {
          props: {
            overrides: {
              List: {
                style: function () {
                  return __assign(__assign({}, borderRadius('var(--epods--border-radius)')), {
                    backgroundColor: 'var(--epods--color-bg-third-elevation)',
                  });
                },
              },
              Option: {
                style: function () {
                  return DatepickerMothSelectorOption;
                },
              },
            },
          },
        },
        NextButton: {
          component: function (_a) {
            var args = __rest(_a, []);
            return React__default['default'].createElement(
              MonthButtons,
              __assign({ icon: 'navigate_next', tooltip: datepickerLiterals.nextMonth }, args)
            );
          },
        },
        PrevButton: {
          component: function (_a) {
            var args = __rest(_a, []);
            return React__default['default'].createElement(
              MonthButtons,
              __assign({ icon: 'navigate_before', tooltip: datepickerLiterals.prevMonth }, args)
            );
          },
        },
        WeekdayHeader: {
          style: function (_a) {
            var $theme = _a.$theme;
            return WeekdayHeaderStyles($theme);
          },
        },
        Week: {
          style: function (_a) {
            var $theme = _a.$theme;
            return DatepickerSpacingWeek();
          },
        },
        Day: {
          style: function (props) {
            return DayStyles(props);
          },
        },
      };
    };

    var View$a = React__default['default'].forwardRef(function (props, ref) {
      var _a, _b;
      var overrides = props.overrides,
        rest = __rest(props, ['overrides']);
      var HTMLAttrs = getHTMLAttributes(props);
      var InputOverrides = __assign({}, (_a = overrides) === null || _a === void 0 ? void 0 : _a.Input);
      delete ((_b = overrides) === null || _b === void 0 ? void 0 : _b.Input);
      var customOverridesResults = overrides$b(
        props,
        HTMLAttrs.dataProps,
        HTMLAttrs.ariaProps,
        HTMLAttrs.rest,
        InputOverrides
      );
      return React__default['default'].createElement(
        datepicker.Datepicker,
        __assign({}, rest, {
          ref: ref,
          formatString: props.timeSelectStart ? 'dd.MM.yyyy hh:mm' : 'dd.MM.yyyy',
          overrides: overrides ? baseui.mergeOverrides(customOverridesResults, overrides) : customOverridesResults,
        })
      );
    });

    var Datepicker$1 = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$a, __assign({}, props, { ref: ref }));
    });

    var localeDropdown = function (props) {
      return props.type == 'search'
        ? {
            select: {
              noResultsMsg: 'No options found',
              placeholder: 'Search...',
              create: 'Search new option',
            },
          }
        : {};
    };

    var TYPE = {
      select: 'select',
      search: 'search',
    };

    var CheckboxOn = styled('span', function (_a) {
      var ishighlighted = _a.ishighlighted,
        $theme = _a.$theme;
      return __assign(
        __assign({ display: 'flex', height: '18px', width: '18px' }, borderColor('var(--epods--color-bluegrey-500)')),
        {
          borderWidth: '1px',
          borderStyle: 'solid',
          boxShadow: 'none',
          borderRadius: 'var(--epods--border-radius)',
          backgroundColor: ishighlighted ? 'var(--epods--color-bg-primary-hover)' : 'var(--epods--color-bg-primary)',
          marginRight: '8px',
          paddingLeft: '0px',
        }
      );
    });
    var CheckboxOff = styled('span', function (_a) {
      var ishighlighted = _a.ishighlighted,
        $theme = _a.$theme;
      return __assign(
        __assign({ display: 'flex', height: '18px', width: '18px' }, borderColor('var(--epods--color-bluegrey-500)')),
        {
          borderWidth: '1px',
          borderStyle: 'solid',
          boxShadow: 'white 0px 0px 0px 2px inset',
          borderRadius: 'var(--epods--border-radius)',
          backgroundColor: ishighlighted
            ? 'var(--epods--color-bg-inactive-boxes-hover)'
            : 'var(--epods--color-bg-inactive-boxes)',
          marginRight: '8px',
          paddingLeft: '0px',
        }
      );
    });
    var presets = function (option) {
      var _a, _b;
      return {
        select: {
          searchable: false,
          clearable: false,
        },
        combo: {
          searchable: true,
          backspaceRemoves: true,
          clearable: true,
          creatable: false,
          closeOnSelect: true,
          deleteRemoves: true,
          escapeClearsValue: true,
          openOnClick: true,
        },
        'multi-tags': {
          searchable: false,
          clearable: false,
          multi: true,
          filterOutSelected: true,
          closeOnSelect: true,
        },
        multi: {
          escapeClearsValue: true,
          openOnClick: true,
          creatable: false,
          backspaceRemoves: true,
          deleteRemoves: true,
          searchable: true,
          clearable: false,
          multi: true,
          filterOutSelected: false,
          closeOnSelect: false,
          textMultiSummary: React__default['default'].createElement('span', null, 'Item selected'),
          placeholder: 'Select...',
          badge: true,
          itemBefore: {
            default: React__default['default'].createElement(
              CheckboxOff,
              {
                ishighlighted: ((_a = option) === null || _a === void 0 ? void 0 : _a.isHighlighted)
                  ? 'true'
                  : undefined,
              },
              React__default['default'].createElement(MIcon, { icon: 'check', color: 'transparent', size: '16px' })
            ),
            selected: React__default['default'].createElement(
              CheckboxOn,
              {
                ishighlighted: ((_b = option) === null || _b === void 0 ? void 0 : _b.isHighlighted)
                  ? 'true'
                  : undefined,
              },
              React__default['default'].createElement(MIcon, {
                icon: 'check',
                color: 'var(--epods--color-text-inverted)',
                size: '16px',
              })
            ),
          },
        },
        creatable: {
          type: TYPE.search,
          clearable: true,
          creatable: true,
        },
      };
    };

    var getOverrideDropdownElement = function (props) {
      return React__default['default'].forwardRef(function (p, ref) {
        var _a = props.dropdownTopElement,
          dropdownTopElement = _a === void 0 ? null : _a,
          _b = props.dropdownBottomElement,
          dropdownBottomElement = _b === void 0 ? null : _b;
        return React__default['default'].createElement(
          React__default['default'].Fragment,
          null,
          dropdownTopElement,
          React__default['default'].createElement(select.StyledDropdown, __assign({}, p, { ref: ref })),
          dropdownBottomElement
        );
      });
    };
    var overrides$c = function (props, isExpanded, positive, icon, css, ref, selectRef) {
      var HTMLAttrs = getHTMLAttributes(props);
      return {
        Root: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, rootStyle());
          },
          props: __assign(__assign({ className: props.className }, getBaseCustomProps(props)), HTMLAttrs.dataProps),
        },
        /* BORDES AND COLORS */
        ControlContainer: {
          style: function (_a) {
            var $isFocused = _a.$isFocused,
              $error = _a.$error,
              $multi = _a.$multi,
              $theme = _a.$theme,
              $disabled = _a.$disabled;
            return __assign(
              __assign({}, dropdownStatusStyle($error, positive, $isFocused, $disabled, $theme, props.readOnly)),
              props.ControlContainerStyle
            );
          },
          props: { 'data-epo': 'epo-dropdown-' + version, part: 'epo-dropdown-' + version },
        },
        /* SPACING */
        SingleValue: {
          style: function () {
            return __assign({}, inputSizesStyle(props));
          },
        },
        Input: {
          style: function () {
            return __assign(__assign({}, inputPresetMultiStyle(props)), inputSizesStyle(props));
          },
          props: __assign(
            __assign(__assign(__assign({}, getFormCustomProps(props)), props.InputProps), HTMLAttrs.ariaProps),
            {
              autoComplete: 'off',
              readOnly: props.multi && props.searchable ? true : undefined,
              tabIndex: props.tabIndex || 0,
            }
          ),
        },
        Placeholder: {
          style: function () {
            var display = props.preset === 'multi' ? { display: 'none' } : {};
            return __assign(__assign(__assign({}, display), inputSizesStyle(props)), {
              color: 'var(--epods--color-text-secondary)',
            });
          },
        },
        ValueContainer: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(
              __assign(
                __assign({ cursor: props.preset === 'multi' ? 'pointer' : undefined }, valueContainerInputBadge(props)),
                valueContainerPaddingStyles($theme, props)
              ),
              { color: 'var(--epods--color-text-primary)' }
            );
          },
        },
        /* CHEVRON */
        SelectArrow: {
          component: function () {
            return React__default['default'].createElement(
              'span',
              {
                className: css({
                  pointerEvents: 'none',
                  display: 'block',
                  height: '18px',
                  lineHeight: 'var(--epods--font-size-p)',
                }),
              },
              React__default['default'].createElement(MIcon, {
                icon: isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down',
                color: props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
                size: 'small',
              }),
              ' '
            );
          },
        },
        // Clear icon
        ClearIcon: {
          component: function (_a) {
            var $isFocused = _a.$isFocused,
              $isFocusVisible = _a.$isFocusVisible,
              $disabled = _a.$disabled,
              $size = _a.$size,
              $error = _a.$error,
              $positive = _a.$positive,
              $required = _a.$required,
              $adjoined = _a.$adjoined,
              args = __rest(_a, [
                '$isFocused',
                '$isFocusVisible',
                '$disabled',
                '$size',
                '$error',
                '$positive',
                '$required',
                '$adjoined',
              ]);
            var onKeyPress = function () {
              selectRef.current.popValue();
              selectRef.current.focus();
            };
            return React__default['default'].createElement(
              CloseIconComponent,
              __assign(
                {
                  style: {
                    display: 'block',
                    height: '18px',
                    lineHeight: 'var(--epods--font-size-p)',
                  },
                  onKeyPress: onKeyPress,
                },
                args,
                { placement: 'left' }
              )
            );
          },
        },
        IconsContainer: {
          style: function () {
            return {
              paddingRight: props.iconAfter ? '0' : '12px',
            };
          },
        },
        /* ICON AND SEARCH ICON */
        SearchIcon: {
          component: function () {
            var _iconSize =
              props.size == 'large'
                ? 'var(--epods--dropdown-large-icon-size)'
                : 'var(--epods--dropdown-default-icon-size)';
            return React__default['default'].createElement(MIcon, {
              icon: icon,
              size: _iconSize,
              color: 'var(--epods--color-text-primary)',
            });
          },
        },
        /* DROPDOWN */
        Popover: {
          props: __assign(__assign({}, props.PopoverProps), {
            mountNode: ref.current,
            overrides: {
              Body: {
                style: function () {
                  return __assign({}, popOverBodyStyle());
                },
                props: __assign(__assign({}, props.PopoverBodyProps), {
                  'data-epo': 'epo-dropdown-' + version,
                  part: 'epo-dropdown-' + version,
                }),
              },
            },
          }),
        },
        OptionContent: {
          style: function (_a) {
            var $selected = _a.$selected,
              $isHighlighted = _a.$isHighlighted,
              $theme = _a.$theme;
            return __assign({}, optionContentStyle($theme, $selected, $isHighlighted, props));
          },
        },
        DropdownListItem: {
          style: function (_a) {
            var $selected = _a.$selected,
              $isHighlighted = _a.$isHighlighted,
              $theme = _a.$theme;
            return __assign(__assign(__assign({}, marginSize('0', '0', '0', '0')), paddingSize('0', '0', '0', '0')), {
              fontSize: 'var(--epods--font-size-p)',
              backgroundColor: 'var(--epods--color-bg-third-elevation)',
            });
          },
        },
        Dropdown: __assign(
          {
            style: function () {
              return __assign(
                __assign(__assign({}, paddingSize('0', '0', '0', '0')), {
                  boxShadow: 'none',
                  ':focus': { outline: '0' },
                }),
                props.DropdownStyle
              );
            },
          },
          (props.dropdownTopElement || props.dropdownBottomElement) && {
            component: getOverrideDropdownElement(props),
          }
        ),
        DropdownContainer: {
          style: function () {
            return __assign(
              { boxShadow: 'none', backgroundColor: 'var(--epods--color-bg-third-elevation)' },
              props.DropdownContainerStyle
            );
          },
          props: { 'data-epo': 'epo-dropdown-' + version, part: 'epo-dropdown-' + version },
        },
        /* TAGS OVERRIDES */
        MultiValue: __assign({}, tagOverrideDropdown(props)),
        /* CONFIGURATION FOR THE MULTI WITH BAGDE: FROM PRESETS */
        InputContainer: __assign({}, multiSumaryDropdown(props, css)),
        /* INPUT AND VALUES */
        LoadingIndicator: {},
      };
    };

    var SelectComponent = require('baseui/select/select-component').default;
    var MultiValue = require('baseui/select/multi-value').default;
    var SingleValue = require('baseui/select/value').default;
    /**
     * Used to use the expected ref - to be removed when we update bseui library
     * @param refs
     */
    function useCombinedRefs() {
      var refs = [];
      for (var _i = 0; _i < arguments.length; _i++) {
        refs[_i] = arguments[_i];
      }
      var targetRef = React__default['default'].useRef(null);
      React__default['default'].useEffect(
        function () {
          refs.forEach(function (ref) {
            if (!ref) return;
            if (typeof ref === 'function') {
              ref(targetRef.current);
            } else {
              ref.current = targetRef.current;
            }
          });
        },
        [refs]
      );
      return targetRef;
    }
    var View$b = React__default['default'].forwardRef(function (props, ref) {
      var _a;
      var error = props.error,
        _b = props.backspaceRemoves,
        backspaceRemoves = _b === void 0 ? true : _b,
        _c = props.icon,
        icon = _c === void 0 ? 'search' : _c,
        _d = props.labelKey,
        labelKey = _d === void 0 ? 'label' : _d,
        _e = props.valueKey,
        valueKey = _e === void 0 ? 'id' : _e,
        _f = props.positive,
        positive = _f === void 0 ? false : _f,
        overrides = props.overrides,
        getOptionLabel = props.getOptionLabel;
      var _g = __read(useStyletron(), 1),
        css = _g[0];
      var _h = __read(React.useState(!!props.startOpen), 2),
        isExpanded = _h[0],
        setIsExpanded = _h[1];
      var containsNode = function (parent, child) {
        return child && parent && parent.contains(child);
      };
      var innerRef = (_a = ref) === null || _a === void 0 ? void 0 : _a.current;
      var combinedRef = useCombinedRefs(ref, innerRef);
      var mountNodeRef = React__default['default'].useRef(null);
      React__default['default'].useEffect(
        function () {
          var localRef = combinedRef.current;
          if (localRef) {
            localRef.handleClickOutside = function (event) {
              var target = event.composedPath()[0];
              if (localRef.justSelected) {
                localRef.justSelected = false;
                return;
              }
              if (containsNode(localRef.dropdown.current, target)) {
                return;
              }
              var isFocused = localRef.state.isFocused || localRef.state.isPseudoFocused;
              if (isFocused && !containsNode(localRef.anchor.current, target)) {
                localRef.handleBlur(event);
              }
            };
          }
        },
        [combinedRef]
      );
      var elementBefore = function (props, option, item) {
        if (props.itemBefore) {
          if (props.preset == 'multi') {
            return item == 'selected'
              ? presets(option).multi.itemBefore.selected
              : presets(option).multi.itemBefore.default;
          }
          return item == 'selected' ? props.itemBefore.selected : props.itemBefore.default;
        }
      };
      var getLabel = function (_a) {
        var option = _a.option;
        var itemBefore =
          props.value &&
          props.value.find(function (element) {
            return element.id == option.id;
          })
            ? React__default['default'].createElement('span', null, elementBefore(props, option, 'selected'))
            : React__default['default'].createElement('span', null, elementBefore(props, option, 'default'));
        return React__default['default'].createElement(
          React__default['default'].Fragment,
          null,
          React__default['default'].createElement(
            'div',
            { style: { display: 'flex', alignItems: 'center', width: '100%' } },
            itemBefore,
            React__default['default'].createElement('span', null, option.before),
            React__default['default'].createElement(
              'span',
              { style: { fontFamily: 'inherit', flex: '1 1 auto' } },
              option.label
            ),
            React__default['default'].createElement('span', null, option.after)
          )
        );
      };
      var localOverrides = overrides$c(props, isExpanded, positive, icon, css, mountNodeRef, combinedRef);
      return React__default['default'].createElement(
        LocaleProvider,
        { locale: localeDropdown(props) },
        React__default['default'].createElement(
          SelectComponent,
          __assign({}, props, {
            ref: combinedRef,
            valueComponent: props.multi ? MultiValue : SingleValue,
            error: error,
            onBlurResetsInput: false,
            backspaceRemoves: backspaceRemoves,
            getOptionLabel: getOptionLabel || getLabel,
            labelKey: labelKey,
            valueKey: valueKey,
            disabled: props.disabled || props.readOnly,
            onOpen: function () {
              setIsExpanded(true);
              props.onOpen && props.onOpen();
            },
            onClose: function () {
              setIsExpanded(false);
              props.onClose && props.onClose();
            },
            overrides: overrides ? baseui.mergeOverrides(localOverrides, overrides) : localOverrides,
          })
        ),
        React__default['default'].createElement('span', { ref: mountNodeRef })
      );
    });

    var Dropdown = React__default['default'].forwardRef(function (props, ref) {
      var getPresets = presets(null);
      var setPreset = props.preset ? getPresets[props.preset] : {};
      return React__default['default'].createElement(View$b, __assign({}, setPreset, props, { ref: ref }));
    });

    var LabelRequiredDotError = baseui.styled('span', function (_a) {
      var $theme = _a.$theme;
      return {
        width: '1em',
        textAlign: 'center',
        color: 'var(--epods--color-text-primary)',
        display: 'inline-block',
      };
    });
    var LabelRequiredDot = baseui.styled('span', function (_a) {
      var $theme = _a.$theme;
      return {
        width: '1em',
        textAlign: 'center',
        color: 'var(--epods--color-text-primary)',
        display: 'inline-block',
      };
    });
    var LabelBase = function ($theme, $disabled, $error, $positive, size) {
      var _size = size || 'default';
      var fontDef = {
        fontSize: 'var(--epods--fcontrol-' + _size + '-label-font-size)',
        lineHeight: 'var(--epods--fcontrol-' + _size + '-label-line-height-size)',
        fontFamily: 'var(--epods--font-secondary-semibold)',
      };
      return __assign(__assign({}, fontDef), {
        color: $disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
      });
    };
    var CaptionBase = function ($theme, $disabled, $error, $positive, size) {
      var statusColor = $error
        ? 'var(--epods--color-signal-error-text)'
        : $positive
          ? 'var(--epods--color-signal-success-text)'
          : 'var(--epods--color-text-primary)';
      var _size = size || 'default';
      var fontDef = {
        fontSize: 'var(--epods--fcontrol-' + _size + '-caption-font-size)',
        lineHeight: 'var(--epods--fcontrol-' + _size + '-caption-line-height-size)',
        fontFamily: 'var(--epods--font-secondary)',
      };
      return __assign(__assign({}, fontDef), {
        // TODO: lineHeight: $theme.typography.fontBaseP.lineHeight,
        color: $disabled ? 'var(--epods--color-text-disabled)' : statusColor,
      });
    };

    var overrides$d = function (props) {
      return {
        Root: {
          props: {
            part: 'epo-formcontrol-' + version,
            'data-epo': 'epo-formcontrol-' + version,
          },
        },
        Label: {
          style: function (_a) {
            var $theme = _a.$theme,
              $disabled = _a.$disabled,
              $error = _a.$error,
              $positive = _a.$positive;
            return __assign(__assign({}, LabelBase($theme, $disabled, $error, $positive, props.size)), {
              marginBottom: '5px',
            });
          },
          props: __assign({}, props['label-props']),
        },
        Caption: {
          style: function (_a) {
            var $theme = _a.$theme,
              $disabled = _a.$disabled,
              $error = _a.$error,
              $positive = _a.$positive;
            return __assign(__assign({}, CaptionBase($theme, $disabled, $error, $positive, props.size)), {
              marginTop: '5px',
            });
          },
          props: __assign({}, props['caption-props']),
        },
      };
    };

    var View$c = React__default['default'].forwardRef(function (props, ref) {
      var children = props.children,
        label = props.label,
        passedOverrides = props.overrides,
        rest = __rest(props, ['children', 'label', 'overrides']);
      var HTMLAttrs = getHTMLAttributes(props);
      var finalLabel = label;
      if (props.required) {
        if (props.error) {
          finalLabel = React__default['default'].createElement(
            React__default['default'].Fragment,
            null,
            label,
            React__default['default'].createElement(LabelRequiredDotError, null, '\u2022')
          );
        } else {
          finalLabel = React__default['default'].createElement(
            React__default['default'].Fragment,
            null,
            label,
            React__default['default'].createElement(LabelRequiredDot, null, '\u2022')
          );
        }
      }
      return React__default['default'].createElement(
        'div',
        __assign(
          {},
          __assign(
            __assign(
              __assign(
                __assign({ id: props.id, 'data-epo': 'epo-form-control' }, getBaseCustomProps(props)),
                HTMLAttrs.dataProps
              ),
              HTMLAttrs.ariaProps
            ),
            { className: props.className }
          )
        ),
        React__default['default'].createElement(
          formControl.FormControl,
          __assign({ ref: ref }, rest, {
            label:
              finalLabel || React__default['default'].createElement(React__default['default'].Fragment, null, '\u00A0'),
            // @ts-ignore
            overrides: baseui.mergeOverrides(overrides$d(props), passedOverrides),
          }),
          children
        )
      );
    });

    var FormControl = View$c;

    var overrides$e = function (props, dataProps, dataAria, noDataAriaProps) {
      var clearOnEscape = noDataAriaProps.clearOnEscape,
        autoComplete = noDataAriaProps.autoComplete,
        autoFocus = noDataAriaProps.autoFocus,
        onFocus = noDataAriaProps.onFocus,
        onBlur = noDataAriaProps.onBlur,
        inputRef = noDataAriaProps.inputRef,
        className = noDataAriaProps.className,
        error = noDataAriaProps.error,
        positive = noDataAriaProps.positive,
        iconBefore = noDataAriaProps.iconBefore,
        type = noDataAriaProps.type,
        clearable = noDataAriaProps.clearable,
        endEnhancer = noDataAriaProps.endEnhancer,
        startEnhancer = noDataAriaProps.startEnhancer,
        warning = noDataAriaProps.warning,
        rest = __rest(noDataAriaProps, [
          'clearOnEscape',
          'autoComplete',
          'autoFocus',
          'onFocus',
          'onBlur',
          'inputRef',
          'className',
          'error',
          'positive',
          'iconBefore',
          'type',
          'clearable',
          'endEnhancer',
          'startEnhancer',
          'warning',
        ]);
      delete rest['root-props'];
      delete rest['input-props'];
      return {
        Root: {
          style: function (_a) {
            var $theme = _a.$theme,
              $isFocused = _a.$isFocused,
              $error = _a.$error,
              $positive = _a.$positive;
            return __assign(
              __assign(__assign({}, InputBaseFontStyle($theme, rest)), InputBaseStyle($theme, props)),
              InputEpoCustoms($theme, $isFocused, $error, $positive, warning || false, props)
            );
          },
          props: __assign(__assign(__assign({}, getBaseCustomProps(props)), dataProps), {
            className: props.className,
            'data-epo': 'epo-input-' + version,
            part: 'epo-input-' + version,
            key: props.key,
          }),
        },
        InputContainer: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(__assign({}, ForceRemoveBorders), { backgroundColor: 'transparent', color: 'inherit' });
          },
        },
        Input: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(
              __assign(
                __assign(
                  __assign(__assign({}, InputBaseFontStyle($theme, rest)), InputSpacing($theme, props)),
                  InputDisabledStyle($theme, props)
                ),
                InputColorStyle($theme, props)
              ),
              { color: 'inherit', backgroundColor: 'transparent' }
            );
          },
          props: __assign(__assign(__assign(__assign({}, getFormCustomProps(props)), dataAria), rest), {
            autoComplete: 'off',
            tabIndex: props.tabIndex || 0,
            name: props.name,
            readOnly: props.readOnly ? 'readonly' : false,
          }),
        },
        ClearIcon: {
          component: function (_a) {
            var $isFocused = _a.$isFocused,
              $isFocusVisible = _a.$isFocusVisible,
              $disabled = _a.$disabled,
              $size = _a.$size,
              $error = _a.$error,
              $positive = _a.$positive,
              $required = _a.$required,
              $adjoined = _a.$adjoined,
              args = __rest(_a, [
                '$isFocused',
                '$isFocusVisible',
                '$disabled',
                '$size',
                '$error',
                '$positive',
                '$required',
                '$adjoined',
              ]);
            return React__default['default'].createElement(CloseIconComponent, __assign({}, args));
          },
        },
        MaskToggleButton: {
          component: function (args) {
            return React__default['default'].createElement(
              Tooltip,
              { content: 'Show password' },
              React__default['default'].createElement(
                'span',
                null,
                React__default['default'].createElement(
                  Button,
                  __assign({}, args, { theme: 'tertiary-phantom', 'aria-label': 'Show password' })
                )
              )
            );
          },
          style: function () {
            return {
              // Todo: not working :(
              paddingLeft: '9px',
              paddingRight: '9px',
              ':focus': focusRing,
            };
          },
        },
        MaskToggleShowIcon: {
          component: function (props) {
            return React__default['default'].createElement(
              MIcon,
              __assign({ icon: 'visibility', size: 'small', color: 'var(--epods--color-text-primary)' }, props)
            );
          },
        },
        MaskToggleHideIcon: {
          component: function (props) {
            return React__default['default'].createElement(
              MIcon,
              __assign({ icon: 'visibility', size: 'small', color: 'var(--epods--color-text-primary)' }, props)
            );
          },
        },
        ClearIconContainer: {
          style: function (_a) {
            var $theme = _a.$theme;
            return {
              paddingRight: props.iconAfter ? '0' : '12px',
            };
          },
        },
        EndEnhancer: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(__assign({}, IconAfterInputStyles($theme)), { backgroundColor: 'transparent' });
          },
        },
        StartEnhancer: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(__assign({}, IconBeforeInputStyles($theme)), { backgroundColor: 'transparent' });
          },
        },
      };
    };

    var View$d = React__default['default'].forwardRef(function (props, ref) {
      var HTMLAttrs = getHTMLAttributes(props);
      var overrides = props.overrides,
        rest = __rest(props, ['overrides']);
      var _iconSize =
        props.size === 'large' ? 'var(--epods--button-large-icon-size)' : 'var(--epods--button-default-icon-size)';
      return React__default['default'].createElement(
        input.Input,
        __assign({ ref: ref }, rest, {
          overrides: overrides
            ? baseui.mergeOverrides(
                overrides$e(rest, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest),
                overrides
              )
            : overrides$e(rest, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest),
          endEnhancer: props.iconAfter
            ? React__default['default'].createElement(MIcon, {
                icon: props.iconAfter,
                size: _iconSize,
                color: props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
                'aria-hidden': 'true',
                // @ts-ignore - // TODO: Check with Joao
                focusable: false,
              })
            : props.endEnhancer,
          startEnhancer: props.iconBefore
            ? React__default['default'].createElement(MIcon, {
                icon: props.iconBefore,
                size: _iconSize,
                color: props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
                'aria-hidden': 'true',
                focusable: false,
              })
            : props.startEnhancer,
        })
      );
    });

    var Input$1 = React__default['default'].forwardRef(function (props, ref) {
      var readOnly = props.readOnly,
        disabled = props.disabled,
        rest = __rest(props, ['readOnly', 'disabled']);
      return React__default['default'].createElement(
        View$d,
        __assign({}, rest, {
          ref: ref,
          readOnly: readOnly,
          disabled: readOnly && props.type == 'color' ? true : disabled,
        })
      );
    });

    var sliderRootStyles = function (props) {
      return {
        style: function () {
          return {
            fontFamily: 'var(--epods--font-base)',
            opacity: props.disabled ? 0.6 : 1,
          };
        },
      };
    };
    var sliderTrackStyles = function () {
      return {
        style: function (_a) {
          var $theme = _a.$theme;
          return {
            paddingBottom: $theme.slider.trackPaddingBottom,
          };
        },
      };
    };
    var sliderInnerTrackStyles = function (props) {
      var minP = props.min || 0;
      var maxP = props.max || 100;
      var percent0 = ((props.value[0] - minP) / (maxP - minP)) * 100;
      var percent1 = ((props.value[1] - minP) / (maxP - minP)) * 100;
      var thumbsNumber = props.value.length;
      return {
        style: function (_a) {
          var $theme = _a.$theme;
          return {
            backgroundColor:
              thumbsNumber > 1
                ? 'linear-gradient(to right, ' +
                  $theme.slider.trackBackground +
                  ' 0%, ' +
                  $theme.slider.trackBackground +
                  ' ' +
                  percent0 +
                  '%, ' +
                  $theme.slider.trackActiveBackground +
                  ' ' +
                  percent0 +
                  '%, ' +
                  $theme.slider.trackActiveBackground +
                  ' ' +
                  percent1 +
                  '%, ' +
                  $theme.slider.trackBackground +
                  ' ' +
                  percent1 +
                  '%, ' +
                  $theme.slider.trackBackground +
                  ' 100%)'
                : 'linear-gradient(to right, ' +
                  $theme.slider.trackActiveBackground +
                  ' 0%, ' +
                  $theme.slider.trackActiveBackground +
                  ' ' +
                  percent0 +
                  '%, ' +
                  $theme.slider.trackBackground +
                  ' ' +
                  percent0 +
                  '%, ' +
                  $theme.slider.trackBackground +
                  ' 100%)',
            height: $theme.slider.trackHeight,
          };
        },
      };
    };
    var sliderThumbStyles = function (props) {
      return {
        style: function (_a) {
          var $theme = _a.$theme;
          if (props.kind === 'circle') {
            return __assign(
              __assign(
                __assign(
                  {
                    height: $theme.slider.thumbCircleWidh,
                    width: $theme.slider.thumbCircleHeight,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                  borderRadius('50%')
                ),
                borderWidth('0')
              ),
              {
                borderStyle: 'solid',
                textAlign: 'center',
                backgroundColor: $theme.slider.thumbBackground,
                fontSize: 'var(--epods--font-size-p)',
                boxShadow: '0px 4px 8px rgba(94, 124, 143, 0.3)',
                ':focus': props.disabled ? null : focusRing,
              }
            );
          }
          return __assign(
            __assign(
              __assign({ height: $theme.slider.thumbHeight, width: $theme.slider.thumbWidth }, borderRadius('5px')),
              borderWidth('0')
            ),
            {
              backgroundColor: $theme.slider.thumbBackground,
              boxShadow: '0px 4px 8px rgba(94, 124, 143, 0.3)',
              ':focus': props.disabled ? null : focusRing,
            }
          );
        },
      };
    };
    var sliderInnerThumbStyles = function (kind) {
      return {
        style: function (_a) {
          var $theme = _a.$theme;
          if (kind === 'circle') {
            return {
              display: 'none',
            };
          }
          return {
            width: $theme.slider.thumbTickWidth,
            height: $theme.slider.thumbTickHeight,
            position: 'absolute',
            top: '7px',
            backgroundColor: 'var(--epods--color-bluegrey-600)',
          };
        },
      };
    };
    var sliderThumbValueStyles = function (kind) {
      return {
        style: function (_a) {
          var $theme = _a.$theme;
          if (kind === 'circle') {
            return {
              top: 'unset',
              fontFamily: 'var(--epods--font-base)',
              color: 'var(--epods--color-text-primary)',
              outline: 'none',
              backgroundColor: 'none',
            };
          }
          return {
            fontFamily: 'var(--epods--font-base)',
            color: 'var(--epods--color-text-primary)',
            fontSize: 'var(--epods--font-size-p)',
            lineHeight: 'var(--epods--line-height-p)',
            top: $theme.slider.thumbValueTop,
            width: 'auto',
            height: $theme.slider.thumbTickHeight,
            outline: 'none',
            backgroundColor: 'none',
            paddingTop: 0,
            paddingRight: 0,
            paddingBottom: 0,
            paddingLeft: 0,
          };
        },
      };
    };

    var overrides$f = function (props, ref) {
      var HTMLAttrs = getHTMLAttributes(props);
      var _a = HTMLAttrs.rest,
        className = _a.className,
        children = _a.children,
        onFinalChange = _a.onFinalChange,
        rest = __rest(_a, ['className', 'children', 'onFinalChange']);
      return {
        Root: __assign(__assign({}, sliderRootStyles(props)), {
          props: __assign(
            __assign(
              __assign(__assign({}, getBaseCustomProps(props)), {
                className: props.className,
                'data-epo': 'epo-slider-' + version,
              }),
              HTMLAttrs.dataProps
            ),
            { key: props.key, ref: ref }
          ),
        }),
        Track: __assign({}, sliderTrackStyles()),
        Tick: {
          style: function (_a) {
            var $theme = _a.$theme;
            return {
              fontFamily: 'var(--epods--font-base)',
              color: 'var(--epods--color-text-primary)',
            };
          },
        },
        InnerTrack: __assign({}, sliderInnerTrackStyles(props)),
        Thumb: __assign(__assign({}, sliderThumbStyles(props)), {
          props: __assign(__assign(__assign(__assign({}, getFormCustomProps(props)), HTMLAttrs.ariaProps), rest), {
            tabIndex: props.tabIndex || 0,
            name: props.name,
            'aria-label': 'slider-thumb',
          }),
        }),
        InnerThumb: __assign({}, sliderInnerThumbStyles(props.kind)),
        ThumbValue: __assign({}, sliderThumbValueStyles(props.kind)),
      };
    };

    var View$e = React__default['default'].forwardRef(function (props, ref) {
      var overrides = props.overrides,
        rest = __rest(props, ['overrides']);
      return React__default['default'].createElement(
        slider.Slider,
        __assign({}, rest, {
          persistentThumb: true,
          // ref={ref}  // TODO : not accepted review on the next version
          overrides: overrides ? baseui.mergeOverrides(overrides$f(props, ref), overrides) : overrides$f(props, ref),
        })
      );
    });

    var Slider = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$e, __assign({}, props, { ref: ref }));
    });

    var languageProvider = {
      en: {
        uploadLabel: 'Upload',
        chooseLabel: 'Select file',
        chooseManyLabel: 'Select files',
        cancelLabel: 'Delete all',
        dragdropArea: 'Drag and drop files here to upload',
      },
    };

    var EmptyTemplate = function (_a) {
      var dragDropLabel = _a.dragDropLabel;
      var _b = __read(baseui.useStyletron(), 1),
        useCss = _b[0];
      return React__default['default'].createElement(
        'div',
        { className: 'p-m-0 ' + useCss({ display: 'flex', alignItems: 'center' }) },
        React__default['default'].createElement(MIcon, {
          icon: 'file_upload',
          color: 'rgb(159, 164, 170)',
          size: 'var(--epods--icon-small)',
        }),
        React__default['default'].createElement('span', null, dragDropLabel)
      );
    };
    var View$f = function (props) {
      var rootref = props.rootref,
        _a = props.testId,
        testId = _a === void 0 ? 'epo-upload' : _a,
        rest = __rest(props, ['rootref', 'testId']);
      var cssVersion = 'epo-upload-' + version;
      var _b = __read(baseui.useStyletron(), 1),
        useCss = _b[0];
      var uploadOptions = {
        label: props.uploadLabel || languageProvider.en.uploadLabel,
        icon: React__default['default'].createElement(MIcon, { icon: 'file_upload', size: 'small' }),
        className: 'pi-upload-button',
      };
      var cancelOptions = {
        label: props.cancelLabel || languageProvider.en.cancelLabel,
        icon: React__default['default'].createElement(MIcon, {
          icon: 'delete_sweep',
          color: 'var(--epods--color-text-button-secondary)',
          size: 'small',
        }),
        className: 'pi-delete-button ' + useCss({ marginLeft: 'auto !important' }),
      };
      return React__default['default'].createElement(
        'div',
        __assign(
          { 'data-testid': testId, 'data-epo': cssVersion },
          { part: cssVersion, mode: props.mode },
          { className: cssVersion + ' ' + props.mode }
        ),
        React__default['default'].createElement(
          fileupload.FileUpload,
          __assign(
            { ref: rootref },
            rest,
            {
              chooseLabel:
                props.chooseLabel || props.mode == 'basic'
                  ? languageProvider.en.chooseLabel
                  : languageProvider.en.chooseManyLabel,
              uploadOptions: props.uploadOptions
                ? __assign(__assign({}, uploadOptions), props.uploadOptions)
                : uploadOptions,
              cancelOptions: props.cancelOptions
                ? __assign(__assign({}, cancelOptions), props.cancelOptions)
                : cancelOptions,
              emptyTemplate: function () {
                return React__default['default'].createElement(EmptyTemplate, {
                  dragDropLabel: props.dragDropLabel || languageProvider.en.dragdropArea,
                });
              },
              //multiple={props.multiple || true}
              mode: props.mode || 'advanced',
              auto: props.auto || false,
            },
            getBaseCustomProps(props)
          )
        )
      );
    };

    var FileUpload = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$f, __assign({}, props, { rootref: ref }));
    });

    var ArrowDirection;
    (function (ArrowDirection) {
      ArrowDirection[(ArrowDirection['LeftRight'] = 0)] = 'LeftRight';
      ArrowDirection[(ArrowDirection['UpDown'] = 1)] = 'UpDown';
    })(ArrowDirection || (ArrowDirection = {}));
    // @ts-ignore
    var FocusContext = React__default['default'].createContext(null);
    function FocusScope(props) {
      var children = props.children;
      var startRef = React__default['default'].useRef(null);
      var endRef = React__default['default'].useRef(null);
      var scopeRef = React__default['default'].useRef([]);
      React__default['default'].useLayoutEffect(
        function () {
          if (!startRef.current) {
            return;
          }
          // Find all rendered nodes between the sentinels and add them to the scope.
          var node = startRef.current.nextSibling;
          var nodes = [];
          while (node && node !== endRef.current) {
            nodes.push(node);
            node = node.nextSibling;
          }
          // @ts-ignore
          scopeRef.current = nodes;
        },
        [children]
      );
      var focusManager = createFocusManagerForScope(scopeRef, props);
      return React__default['default'].createElement(
        FocusContext.Provider,
        { value: focusManager },
        React__default['default'].createElement('span', { hidden: true, ref: startRef }),
        children,
        React__default['default'].createElement('span', { hidden: true, ref: endRef })
      );
    }
    function createFocusManagerForScope(scopeRef, props) {
      return {
        focusNext: function (opts) {
          var e_1, _a;
          var scope = scopeRef.current;
          var node = document.activeElement;
          if (!scope || scope.length === 0 || !node) {
            return null;
          }
          try {
            for (
              var scope_1 = __values(scope), scope_1_1 = scope_1.next();
              !scope_1_1.done;
              scope_1_1 = scope_1.next()
            ) {
              var curScope = scope_1_1.value;
              var walker = getFocusableTreeWalker(curScope, props, node);
              walker.currentNode = node;
              var nextNode = walker.nextNode();
              if (nextNode) {
                nextNode.focus();
                return nextNode;
              }
            }
          } catch (e_1_1) {
            e_1 = { error: e_1_1 };
          } finally {
            try {
              if (scope_1_1 && !scope_1_1.done && (_a = scope_1.return)) _a.call(scope_1);
            } finally {
              if (e_1) throw e_1.error;
            }
          }
          return null;
        },
        focusPrevious: function (opts) {
          var scope = scopeRef.current;
          var node = document.activeElement;
          if (!scope || scope.length === 0 || !node) {
            return null;
          }
          var walker = getFocusableTreeWalker(scope[0], props);
          walker.currentNode = node;
          var previousNode = walker.previousNode();
          if (previousNode) {
            previousNode.focus();
          }
          return previousNode;
        },
        focusFirst: function (opts) {
          var scope = scopeRef.current;
          var node = document.activeElement;
          if (!scope || scope.length === 0 || !node) {
            return null;
          }
          var walker = getFocusableTreeWalker(scope[0], props);
          walker.currentNode = node;
          var previousNode = walker.previousNode();
          if (!previousNode) {
            return null;
          }
          var lastPreviousNode = previousNode;
          while (previousNode) {
            lastPreviousNode = previousNode;
            previousNode = walker.previousNode();
          }
          if (lastPreviousNode) {
            lastPreviousNode.focus();
            return lastPreviousNode;
          }
          return null;
        },
        focusLast: function (opts) {
          var scope = scopeRef.current;
          var node = document.activeElement;
          if (!scope || scope.length === 0 || !node) {
            return null;
          }
          var walker = getFocusableTreeWalker(scope[scope.length - 1], props);
          walker.currentNode = node;
          var nextNode = walker.nextNode();
          if (!nextNode) {
            return null;
          }
          var lastNextNode = nextNode;
          while (nextNode) {
            lastNextNode = nextNode;
            nextNode = walker.nextNode();
          }
          if (lastNextNode) {
            lastNextNode.focus();
          }
          return lastNextNode;
        },
      };
    }
    var focusableElements = [
      'input:not([disabled]):not([type=hidden])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      'button:not([disabled])',
      'a[href]',
      'area[href]',
      'summary',
      'iframe',
      'object',
      'embed',
      'audio[controls]',
      'video[controls]',
      '[contenteditable]',
    ];
    var FOCUSABLE_ELEMENT_SELECTOR =
      focusableElements.join(':not([hidden]),') + ',[tabindex]:not([disabled]):not([hidden])';
    focusableElements.push('[tabindex]:not([tabindex="-1"]):not([disabled])');
    function getFocusableTreeWalker(root, props, cur) {
      var selector = FOCUSABLE_ELEMENT_SELECTOR;
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
        acceptNode: function (node) {
          if (node === document.activeElement) {
            return NodeFilter.FILTER_SKIP;
          }
          if (props.whitelistSelector && !node.matches(props.whitelistSelector)) {
            return NodeFilter.FILTER_SKIP;
          }
          if (!node.matches(selector)) {
            return NodeFilter.FILTER_SKIP;
          }
          if (props.includeHidden) {
            return NodeFilter.FILTER_ACCEPT;
          }
          var isNodeVisible = elementIsVisible.isVisible(node);
          if (!isNodeVisible) {
            return NodeFilter.FILTER_SKIP;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      });
      return walker;
    }
    /**
     * Returns a FocusManager interface for the parent FocusScope.
     * A FocusManager can be used to programmatically move focus within
     * a FocusScope, e.g. in response to user events like keyboard navigation.
     */
    function useFocusManager() {
      return React__default['default'].useContext(FocusContext);
    }
    var FocusManager = function (_a) {
      var children = _a.children,
        whitelistSelector = _a.whitelistSelector,
        _b = _a.direction,
        direction = _b === void 0 ? ArrowDirection.LeftRight : _b,
        includeHidden = _a.includeHidden;
      if (!children) {
        if (process.env.NODE_ENV === 'development') {
          throw new Error('FocusManager requires children');
        } else {
          return null;
        }
      }
      return React__default['default'].createElement(
        FocusScope,
        { whitelistSelector: whitelistSelector, includeHidden: includeHidden },
        React__default['default'].Children.map(children, function (child) {
          var WrappedChildren = function () {
            var focusManager = useFocusManager();
            var onKeyDown = function (event) {
              switch (event.key) {
                case 'ArrowRight':
                  if (direction === ArrowDirection.LeftRight) {
                    event.preventDefault();
                    focusManager.focusNext();
                  }
                  break;
                case 'ArrowDown':
                  if (direction === ArrowDirection.UpDown) {
                    event.preventDefault();
                    focusManager.focusNext();
                  }
                  break;
                case 'ArrowLeft':
                  if (direction === ArrowDirection.LeftRight) {
                    event.preventDefault();
                    focusManager.focusPrevious();
                  }
                  break;
                case 'ArrowUp':
                  if (direction === ArrowDirection.UpDown) {
                    event.preventDefault();
                    focusManager.focusPrevious();
                  }
                  break;
                case 'Home':
                  event.preventDefault();
                  focusManager.focusFirst();
                  break;
                case 'End':
                  event.preventDefault();
                  focusManager.focusLast();
                  break;
              }
            };
            return React__default['default'].cloneElement(
              // @ts-ignore
              child,
              { onKeyDown: onKeyDown }
            );
          };
          return React__default['default'].createElement(WrappedChildren, null);
        })
      );
    };

    var View$g = React__default['default'].forwardRef(function (props, ref) {
      var children = props.children,
        rest = __rest(props, ['children']);
      return React__default['default'].createElement(
        accordion.Accordion,
        __assign({}, rest, { ref: ref }),
        React__default['default'].createElement(
          FocusManager,
          { direction: ArrowDirection.UpDown, whitelistSelector: "[data-epo='epo-panel']" },
          children
        )
      );
    });

    var Accordion = View$g;

    var applicationPhaseStyle = function (phase, theme) {
      var _a = getPhaseDetails(phase, theme),
        rest = __rest(_a, ['label']);
      return __assign(
        {
          display: 'flex',
          alignItems: 'center',
          fontWeight: 'normal',
          borderTopLeftRadius: theme.applicationNumber.phaseBorderTopLeftRadius,
          borderBottomLeftRadius: theme.applicationNumber.phaseBorderBottomLeftRadius,
          paddingTop: theme.applicationNumber.phaseTopPadding,
          paddingBottom: theme.applicationNumber.phaseBottomPadding,
          paddingLeft: theme.applicationNumber.phaseLeftPadding,
          paddingRight: theme.applicationNumber.phaseRightPadding,
          fontSize: theme.applicationNumber.fontSize,
          fontFamily: 'var(--epods--font-secondary)',
          lineHeight: theme.applicationNumber.lineHeight,
        },
        rest
      );
    };
    var applicationLanguageStyle = function (procedureCode, theme) {
      var languageStyle = getApplicationNumbeProcedureAndLanguageColors(procedureCode, theme);
      return {
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        fontWeight: 'normal',
        borderTopRightRadius: theme.applicationNumber.languageBorderTopRightRadius,
        borderBottomRightRadius: theme.applicationNumber.languageBorderBottomRightRadius,
        paddingTop: theme.applicationNumber.languageTopPadding,
        paddingBottom: theme.applicationNumber.languageBottomPadding,
        paddingLeft: theme.applicationNumber.languageLeftPadding,
        paddingRight: theme.applicationNumber.languageRightPadding,
        fontSize: theme.applicationNumber.fontSize,
        fontFamily: 'var(--epods--font-secondary)',
        color: languageStyle.language.color,
        backgroundColor: languageStyle.language.backgroundColor,
        lineHeight: theme.applicationNumber.lineHeight,
        ':focus': focusRing,
      };
    };
    var applicationProcedureStyle = function (procedureCode, theme, phase) {
      var procedureStyle = getApplicationNumbeProcedureAndLanguageColors(procedureCode, theme);
      var borderLeftRadius = {
        borderTopLeftRadius: !phase ? theme.applicationNumber.phaseBorderTopLeftRadius : '0px',
        borderBottomLeftRadius: !phase ? theme.applicationNumber.phaseBorderBottomLeftRadius : '0px',
      };
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                {
                  display: 'flex',
                  alignItems: 'center',
                  fontWeight: 'normal',
                  paddingTop: theme.applicationNumber.procedureTopPadding,
                  paddingBottom: theme.applicationNumber.procedureBottomPadding,
                  paddingLeft: theme.applicationNumber.procedureLeftPadding,
                  paddingRight: theme.applicationNumber.procedureRightPadding,
                  borderTopColor: procedureStyle.procedure.borderTopColor,
                  borderRightColor: procedureStyle.procedure.borderRightColor,
                  borderBottomColor: procedureStyle.procedure.borderBottomColor,
                  borderLeftColor: procedureStyle.procedure.borderLeftColor,
                },
                borderStyle('solid')
              ),
              borderWidth(theme.applicationNumber.procedureBorderWidth)
            ),
            {
              fontSize: theme.applicationNumber.fontSize,
              fontFamily: 'var(--epods--font-secondary)',
              color: procedureStyle.procedure.color,
              backgroundColor: procedureStyle.procedure.backgroundColor,
              lineHeight: theme.applicationNumber.lineHeight,
            }
          ),
          borderLeftRadius
        ),
        { ':focus': focusRing }
      );
    };
    var applicationNumberDossierLines = function (procedureCode, theme) {
      var procedureStyle = getApplicationNumbeProcedureAndLanguageColors(procedureCode, theme);
      return {
        position: 'relative',
        width: '6px',
        height: '19px',
        borderBottomWidth: '2px',
        borderBottomStyle: 'solid',
        borderBottomColor: procedureStyle.procedure.borderBottomColor,
        borderLeftWidth: '2px',
        borderLeftStyle: 'solid',
        borderLeftColor: procedureStyle.procedure.borderLeftColor,
        marginLeft: '32px',
      };
    };
    var applicationNumberDossierNumber = function (theme) {
      return {
        marginTop: '6px',
        marginLeft: '4px',
        fontSize: theme.applicationNumber.fontSize,
        fontFamily: 'var(--epods--font-secondary)',
        lineHeight: theme.applicationNumber.lineHeight,
        border: 'none',
        backgroundColor: 'transparent',
        color: 'var(--epods--color-text-primary)',
      };
    };
    var noneBorders = {
      borderTopWidth: '0px',
      borderRightWidth: '0px',
      borderBottomWidth: '0px',
      borderLeftWidth: '0px',
      borderTopStyle: 'none',
      borderRightStyle: 'none',
      borderBottomStyle: 'none',
      borderLeftStyle: 'none',
      borderTopColor: 'transparent',
      borderRightColor: 'transparent',
      borderBottomColor: 'transparent',
      borderLeftColor: 'transparent',
    };
    var cssDefaultPhaseStyling = function (theme) {
      return {
        code: 'D',
        label: '',
        color: 'var(--epods--color-bg)',
        backgroundColor: 'var(--epods--color-bg)',
        borderTopWidth: '1px',
        borderRightWidth: '0px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderTopStyle: 'solid',
        borderRightStyle: 'none',
        borderBottomStyle: 'solid',
        borderLeftStyle: 'solid',
        borderTopColor: 'var(--epods--color-text-primary)',
        borderRightColor: 'transparent',
        borderBottomColor: 'var(--epods--color-text-primary)',
        borderLeftColor: 'var(--epods--color-text-primary)',
      };
    };
    var cssApplicationNumberContainer = function (theme) {
      return {
        borderTopWidth: '1px',
        borderRightWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderTopStyle: 'solid',
        borderRightStyle: 'solid',
        borderBottomStyle: 'solid',
        borderLeftStyle: 'solid',
        borderTopColor: 'var(--epods--color-grey-0)',
        borderRightColor: 'var(--epods--color-grey-0)',
        borderBottomColor: 'var(--epods--color-grey-0)',
        borderLeftColor: 'var(--epods--color-grey-0)',
        display: 'flex',
        borderRadius: theme.applicationNumber.phaseBorderTopLeftRadius,
      };
    };
    var getPhaseDetails = function (phaseKey, theme) {
      if (phaseKey === void 0) {
        phaseKey = 'default';
      }
      var phase = {
        search: __assign(
          {
            code: 'S',
            label: 'Search',
            color: theme.applicationNumber.phaseSearchColor,
            backgroundColor: theme.applicationNumber.phaseSearchBackgroundColor,
          },
          noneBorders
        ),
        examination: __assign(
          {
            code: 'E',
            label: 'Examination',
            color: theme.applicationNumber.phaseExaminationColor,
            backgroundColor: theme.applicationNumber.phaseExaminationBackgroundColor,
          },
          noneBorders
        ),
        opposition: __assign(
          {
            code: 'O',
            label: 'Opposition',
            color: theme.applicationNumber.phaseOppositionColor,
            backgroundColor: theme.applicationNumber.phaseOppositionBackgroundColor,
          },
          noneBorders
        ),
        appeal: __assign(
          {
            code: 'A',
            label: 'Appeal',
            color: theme.applicationNumber.phaseAppealColor,
            backgroundColor: theme.applicationNumber.phaseAppealBackgroundColor,
          },
          noneBorders
        ),
        'post grand': __assign(
          {
            code: 'P',
            label: 'Post grand',
            color: theme.applicationNumber.phasePostGrandColor,
            backgroundColor: theme.applicationNumber.phasePostGrandBackgroundColor,
          },
          noneBorders
        ),
        intake: __assign(
          {
            code: 'I',
            label: 'Intake',
            color: theme.applicationNumber.phaseIntakeColor,
            backgroundColor: theme.applicationNumber.phaseIntakeBackgroundColor,
          },
          noneBorders
        ),
        'receiving section office': __assign(
          {
            code: 'R',
            label: 'Receiving Section Office',
            color: theme.applicationNumber.phaseReceivingSectionOfficeColor,
            backgroundColor: theme.applicationNumber.phaseReceivingSectionOfficeBackgroundColor,
          },
          noneBorders
        ),
        default: cssDefaultPhaseStyling(),
      };
      var key = phaseKey.toLowerCase();
      var phaseColors = {
        label: phase[key].label,
        color: phase[key].color,
        backgroundColor: phase[key].backgroundColor,
        borderTopWidth: phase[key].borderTopWidth,
        borderRightWidth: phase[key].borderRightWidth,
        borderBottomWidth: phase[key].borderBottomWidth,
        borderLeftWidth: phase[key].borderLeftWidth,
        borderTopStyle: phase[key].borderTopStyle,
        borderRightStyle: phase[key].borderRightStyle,
        borderBottomStyle: phase[key].borderBottomStyle,
        borderLeftStyle: phase[key].borderLeftStyle,
        borderTopColor: phase[key].borderTopColor,
        borderRightColor: phase[key].borderRightColor,
        borderBottomColor: phase[key].borderBottomColor,
        borderLeftColor: phase[key].borderLeftColor,
      };
      return phaseColors || cssDefaultPhaseStyling();
    };
    var getApplicationNumbeProcedureAndLanguageColors = function (procedureCode, theme) {
      if (procedureCode === void 0) {
        procedureCode = 'DEFAULT';
      }
      var applicationNumberMap = {
        PCT: {
          id: 'PCT',
          label: 'PCT',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedurePCTColor,
              backgroundColor: theme.applicationNumber.procedurePCTBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedurePCTBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languagePCTColor,
            backgroundColor: theme.applicationNumber.languagePCTBackgroundColor,
          },
        },
        EP: {
          id: 'EP',
          label: 'EP',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureEPColor,
              backgroundColor: theme.applicationNumber.procedureEPBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureEPBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageEPColor,
            backgroundColor: theme.applicationNumber.languageEPBackgroundColor,
          },
        },
        FA: {
          id: 'FA',
          label: 'National Search/FA',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureFAColor,
              backgroundColor: theme.applicationNumber.procedureFABackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureFABorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageFAColor,
            backgroundColor: theme.applicationNumber.languageFABackgroundColor,
          },
        },
        FS: {
          id: 'FS',
          label: 'National Search/FS',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureFSColor,
              backgroundColor: theme.applicationNumber.procedureFSBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureFSBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageFSColor,
            backgroundColor: theme.applicationNumber.languageFSBackgroundColor,
          },
        },
        BO: {
          id: 'BO',
          label: 'National Search/BO',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureBOColor,
              backgroundColor: theme.applicationNumber.procedureBOBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureBOBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageBOColor,
            backgroundColor: theme.applicationNumber.languageBOBackgroundColor,
          },
        },
        GO: {
          id: 'GO',
          label: 'National Search/GO',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureGOColor,
              backgroundColor: theme.applicationNumber.procedureGOBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureGOBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageGOColor,
            backgroundColor: theme.applicationNumber.languageGOBackgroundColor,
          },
        },
        RO: {
          id: 'RO',
          label: 'National Search/RO',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureROColor,
              backgroundColor: theme.applicationNumber.procedureROBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureROBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageROColor,
            backgroundColor: theme.applicationNumber.languageROBackgroundColor,
          },
        },
        CO: {
          id: 'CD',
          label: 'National Search/CO',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureCDColor,
              backgroundColor: theme.applicationNumber.procedureCDBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureCOBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageCOColor,
            backgroundColor: theme.applicationNumber.languageCOBackgroundColor,
          },
        },
        IO: {
          id: 'IO',
          label: 'National Search/IO',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureIOColor,
              backgroundColor: theme.applicationNumber.procedureIOBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureIOBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageIOColor,
            backgroundColor: theme.applicationNumber.languageIOBackgroundColor,
          },
        },
        MO: {
          id: 'MO',
          label: 'National Search/MO',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureMOColor,
              backgroundColor: theme.applicationNumber.procedureMOBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureMOBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageMOColor,
            backgroundColor: theme.applicationNumber.languageMOBackgroundColor,
          },
        },
        SN: {
          id: 'SN',
          label: 'National Search/SN',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureSNColor,
              backgroundColor: theme.applicationNumber.procedureSNBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureSNBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageSNColor,
            backgroundColor: theme.applicationNumber.languageSNBackgroundColor,
          },
        },
        LT: {
          id: 'LT',
          label: 'National Search/LT',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureLTColor,
              backgroundColor: theme.applicationNumber.procedureLTBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureLTBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageLTColor,
            backgroundColor: theme.applicationNumber.languageLTBackgroundColor,
          },
        },
        NO: {
          id: 'NO',
          label: 'National Search/NO',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureNOColor,
              backgroundColor: theme.applicationNumber.procedureNOBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureNOBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageNOColor,
            backgroundColor: theme.applicationNumber.languageNOBackgroundColor,
          },
        },
        TO: {
          id: 'TO',
          label: 'National Search/TO',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureTOColor,
              backgroundColor: theme.applicationNumber.procedureTOBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureTOBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageTOColor,
            backgroundColor: theme.applicationNumber.languageTOBackgroundColor,
          },
        },
        DEFAULT: {
          id: 'default',
          label: 'National Search/default',
          procedure: __assign(
            {
              color: theme.applicationNumber.procedureDefaultColor,
              backgroundColor: theme.applicationNumber.procedureDefaultBackgroundColor,
            },
            borderColor(theme.applicationNumber.procedureDefaultBorderColor)
          ),
          language: {
            color: theme.applicationNumber.languageDefaultColor,
            backgroundColor: theme.applicationNumber.languageDefaultBackgroundColor,
          },
        },
      };
      return applicationNumberMap[procedureCode];
    };

    var validPhases = [
      'search',
      'examination',
      'opposition',
      'appeal',
      'post grand',
      'intake',
      'receiving section office',
    ];
    var validProcedureTypes = [
      'pct',
      'ep',
      'ns_bo',
      'ns_fa',
      'ns_fs',
      'ns_go',
      'ns_ro',
      'ns_co',
      'ns_io',
      'ns_mo',
      'ns_sn',
      'ns_lt',
      'ns_no',
      'ns_to',
    ];
    var procedureTypes = {
      PCT: { label: 'PCT', code: 'PCT' },
      EP: { label: 'EP', code: 'EP' },
      NS_BO: { label: 'BO', code: 'BO' },
      NS_FA: { label: 'FA', code: 'FA' },
      NS_FS: { label: 'FS', code: 'FS' },
      NS_GO: { label: 'GO', code: 'GO' },
      NS_RO: { label: 'RO', code: 'RO' },
      NS_CO: { label: 'CO', code: 'CO' },
      NS_IO: { label: 'IO', code: 'IO' },
      NS_MO: { label: 'MO', code: 'MO' },
      NS_SN: { label: 'SN', code: 'SN' },
      NS_LT: { label: 'LT', code: 'LT' },
      NS_NO: { label: 'NO', code: 'NO' },
      NS_TO: { label: 'TO', code: 'TO' },
      NS_DEFAULT: { label: 'BO', code: 'DEFAULT' },
    };
    function ViewLocal(props) {
      var _a = props.phase,
        phase = _a === void 0 ? '' : _a,
        _b = props.language,
        language = _b === void 0 ? 'EN' : _b,
        contextMenu = props.contextMenu,
        number = props.number,
        dossierNumber = props.dossierNumber,
        _c = props.procedureType,
        procedureType = _c === void 0 ? 'ns_default' : _c;
      var ref = React.useRef(null);
      var _d = __read(useStyletron(), 2),
        css = _d[0],
        theme = _d[1];
      var writeToClipboard = function (value) {
        if (value) {
          navigator.clipboard.writeText(value);
        }
      };
      var handleOnKeyDown = function (event, value) {
        if ([' ', 'Enter'].includes(event.key)) {
          writeToClipboard(value);
        }
      };
      /**
       * - we don't display the phase when it is not defined (e.g. phase is empty)
       * - phase !== 'undefined' is for batavia documentation
       */
      var isPhaseDisplayed = phase.length === 0 ? false : phase.length > 0 && phase !== 'undefined';
      var phaseLabel = '';
      var phaseCssRules;
      var isPhaseValid = validPhases.includes(phase);
      var codePhase = phase && phase.length > 0 ? (isPhaseValid ? phase[0].toUpperCase() : 'D') : '';
      // Phase might be defined with an unexpected phase
      if (phase.length > 0 && phase !== 'undefined' && !isPhaseValid) {
        console.warn(
          "The phase value has an unexpected value. It accepts any value of 'search', 'examination', 'opposition', 'appeal', 'post grand'"
        );
      }
      if (isPhaseDisplayed) {
        phaseLabel = validPhases.includes(phase) ? getPhaseDetails(phase.toLowerCase(), theme).label : '';
        var validPhase = validPhases.includes(phase) ? phase : 'default';
        phaseCssRules = css(applicationPhaseStyle(validPhase, theme));
      }
      var validatedProcedure = validProcedureTypes.includes(procedureType) ? procedureType : 'ns_default';
      var phaseTooltip = phaseLabel + ' phase';
      var procedureCode = procedureTypes[validatedProcedure.toUpperCase()].code || '';
      var procedureLabel = procedureTypes[validatedProcedure.toUpperCase()].label || '';
      var limitedAppNumber = typeof number === 'string' ? number.substring(0, 24) : '';
      var labelApplicationNumber = procedureLabel + ' ' + limitedAppNumber;
      return React.createElement(
        'div',
        { 'data-epo': 'epo-application-number', className: css({ display: 'inline-flex', flexDirection: 'column' }) },
        React.createElement(
          'div',
          {
            className: css({ display: 'flex' }),
            onClick: function () {
              return writeToClipboard(labelApplicationNumber);
            },
          },
          React.createElement(
            'div',
            { className: css(cssApplicationNumberContainer(theme)) },
            isPhaseDisplayed &&
              React.createElement(
                StatefulTooltip$1,
                { content: phaseTooltip, placement: 'top' },
                React.createElement('button', { className: phaseCssRules }, codePhase)
              ),
            React.createElement(
              StatefulTooltip$1,
              { content: 'Click to copy the number', placement: 'top' },
              React.createElement(
                'button',
                {
                  className: css(applicationProcedureStyle(procedureCode, theme, phase)),
                  onKeyDown: function (event) {
                    return handleOnKeyDown(event, labelApplicationNumber);
                  },
                },
                labelApplicationNumber
              )
            ),
            React.createElement(
              StatefulTooltip$1,
              { content: 'Procedural language', placement: 'top' },
              language &&
                React.createElement(
                  'button',
                  { className: css(applicationLanguageStyle(procedureCode, theme)) },
                  language
                )
            )
          ),
          React.createElement('span', { ref: ref }),
          contextMenu
        ),
        React.createElement(
          StatefulTooltip$1,
          { content: 'Click to copy the dossier number', placement: 'bottom' },
          dossierNumber &&
            React.createElement(
              'div',
              {
                className: css({ display: 'flex', position: 'relative' }),
                onClick: function () {
                  return writeToClipboard(dossierNumber);
                },
              },
              React.createElement('div', { className: css(applicationNumberDossierLines(procedureCode, theme)) }),
              React.createElement(
                'button',
                {
                  className: css(applicationNumberDossierNumber(theme)),
                  onKeyDown: function (event) {
                    return handleOnKeyDown(event, dossierNumber);
                  },
                },
                dossierNumber
              )
            )
        )
      );
    }
    var View$h = React.memo(ViewLocal);

    var ApplicationNumber$1 = function (props) {
      return React.createElement(View$h, __assign({}, props));
    };

    var modalContainer = function () {
      return {
        backgroundColor: 'transparent',
        maxHeight: 'var(--epods--dossier-input-modal-height)',
        width: 'var(--epods--dossier-input-width)',
        marginLeft: 'var(--epods--space-inset-xxs)',
      };
    };
    var dropdownStyle = function () {
      return {
        maxHeight: 'var(--epods--dossier-input-modal-body-height)',
      };
    };
    var blueContainer = function () {
      return {
        backgroundColor: 'var(--epods--color-bg-info)',
        color: 'var(--epods--color-text-primary)',
        display: 'flex',
        flexDirection: 'column',
        padding: 'var(--epods--space-inset-m)',
      };
    };
    var boldSubtitle = function () {
      return {
        fontFamily: 'var(--epods--font-secondary-bold)',
        color: 'var(--epods--color-text-primary)',
        display: 'flex',
        alignItems: 'center',
      };
    };
    var noResultsBoldText = function () {
      return {
        color: 'var(--epods--color-text-primary)',
        marginLeft: 'var(--epods--space-inset-m)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'break-spaces',
        textAlign: 'left',
      };
    };
    var modalHeaderText = function () {
      return {
        color: 'var(--epods--color-text-primary)',
        paddingLeft: 'var(--epods--space-inset-s)',
        paddingBottom: 'var(--epods--space-inset-s)',
        textAlign: 'left',
      };
    };
    var externalLinkCenter = function () {
      return {
        alignSelf: 'center',
      };
    };
    var externalLinkLeft = function () {
      return {
        alignSelf: 'flex-start',
        marginTop: 'var(--epods--space-inset-s)',
      };
    };
    var firstUserExamples = function () {
      return {
        marginTop: 'var(--epods--space-inset-s)',
        textAlign: 'left',
      };
    };
    var pointerCursor = function (props) {
      var disabled = props.disabled,
        readOnly = props.readOnly;
      return { cursor: disabled || readOnly ? 'not-allowed' : 'pointer' };
    };
    var popoverStyle = function () {
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                { marginTop: 'var(--epods--space-inset-s)', boxShadow: 'var(--epods--box-shadow-third-bottom)' },
                borderRadius('var(--epods--border-radius)')
              ),
              borderStyle('solid')
            ),
            borderWidth('var(--epods--border-width)')
          ),
          borderColor('var(--epods--color-border-light)')
        ),
        { backgroundColor: 'transparent' }
      );
    };

    var overrides$g = function (props, isExpanded, css) {
      return {
        Dropdown: {
          style: __assign(__assign({}, dropdownStyle()), { borderRadius: '3px' }),
          props: {
            'data-epo': 'epo-dossier-input',
          },
        },
        OptionContent: {
          style: {
            //paddingLeft: 'var(--epods--space-inset-xs)',
          },
          props: {
            'data-epo': 'epo-dossier-input',
          },
        },
        IconsContainer: {
          style: __assign({}, pointerCursor(props)),
        },
        ValueContainer: {
          style: {
            ':before': {
              color: props.disabled ? 'var(--epods--color-blue-200)' : 'var(--epods--color-text-primary-action)',
              content: "'folder-outline' !important",
              display: 'inline-block',
              fontFamily: 'EPO-DS-Custom-Icon-Font-V2',
              fontSize: '18px',
              paddingRight: '3px',
            },
          },
        },
        SelectArrow: {
          component: function () {
            return React__default['default'].createElement(
              'span',
              {
                className: css({
                  pointerEvents: 'none',
                  display: 'flex',
                }),
              },
              React__default['default'].createElement(MIcon, {
                icon: isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down',
                color: props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
                'aria-hidden': 'true',
                'aria-label': 'Open modal',
                size: '18px',
              }),
              ' '
            );
          },
        },
        DropdownContainer: {
          style: {
            borderRadius: '3px',
          },
        },
        Popover: {
          props: {
            overrides: {
              Body: {
                style: function () {
                  return __assign({}, popoverStyle());
                },
                props: {
                  'data-epo': 'epo-dossier-input',
                },
              },
              Inner: {
                style: {
                  borderRadius: '3px',
                },
              },
            },
          },
        },
      };
    };

    var LinkFontSizes = {
      large: 'var(--epods--link-large-font-size)',
      default: 'var(--epods--link-default-font-size)',
      compact: 'var(--epods--link-compact-font-size)',
      mini: 'var(--epods--link-mini-font-size)',
    };
    var LinkLineHeightSizes = {
      large: 'var(--epods--link-large-line-height)',
      default: 'var(--epods--link-default-line-height)',
      compact: 'var(--epods--link-compact-line-height)',
      mini: 'var(--epods--link-mini-line-height)',
    };
    var getFontSize = function (size) {
      var isPresetFontSize = ['large', 'default', 'compact', 'mini'].includes(size);
      return isPresetFontSize ? LinkFontSizes[size] : size;
    };
    var getLineHeight = function (size) {
      var isPresetLineHeight = ['large', 'default', 'compact', 'mini'].includes(size);
      return isPresetLineHeight ? LinkLineHeightSizes[size] : size;
    };
    /**
     * LINK STYLES
     */
    var linkStyles = function (_a) {
      var disabled = _a.disabled,
        theme = _a.theme,
        size = _a.size;
      return __assign(
        __assign(
          {
            textDecoration: 'none',
            fontFamily: theme.link.linkTextFamily,
            fontWeight: 'normal',
            fontSize: getFontSize(size),
            lineHeight: getLineHeight(size),
            cursor: disabled ? 'not-allowed' : 'pointer',
          },
          borderRadius('0px')
        ),
        {
          borderTopWidth: '0px',
          borderRightWidth: '0px',
          borderBottomWidth: '1px',
          borderLeftWidth: '0px',
          paddingRight: '0',
          paddingLeft: '0',
          borderBottomStyle: 'solid',
          borderBottomColor: 'transparent',
          backgroundColor: 'transparent',
          color: disabled ? theme.link.linkDisabled : theme.colors.linkText,
          display: 'inline-flex',
          ':hover': {
            borderBottomWidth: '1px',
            marginBottom: '-1px',
            color: disabled ? theme.link.linkDisabled : theme.colors.linkHover,
            borderBottomColor: 'unset',
            textDecoration: 'none',
          },
          ':active': {
            color: disabled ? theme.link.linkDisabled : theme.colors.linkActive,
            textDecoration: 'none',
          },
          ':visited': {
            color: disabled ? theme.link.linkDisabled : theme.colors.linkVisited,
            textDecoration: 'none',
          },
          ':focus': focusRing,
        }
      );
    };
    var StyledLink = styled('a', function (_a) {
      var disabled = _a.disabled,
        $theme = _a.$theme,
        _b = _a.size,
        size = _b === void 0 ? 'default' : _b;
      return {
        textDecoration: 'none',
        fontFamily: $theme.link.linkTextFamily,
        fontWeight: 'normal',
        fontSize: getFontSize(size),
        lineHeight: getLineHeight(size),
        cursor: disabled ? 'not-allowed' : 'pointer',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'transparent',
        color: disabled ? $theme.link.linkDisabled : $theme.colors.linkText,
        ':hover': {
          borderBottomWidth: '1px',
          color: disabled ? $theme.link.linkDisabled : $theme.colors.linkHover,
          borderBottomColor: 'unset',
          textDecoration: 'none',
        },
        ':active': {
          color: disabled ? $theme.link.linkDisabled : $theme.colors.linkActive,
          textDecoration: 'none',
        },
        ':visited': {
          color: disabled ? $theme.link.linkDisabled : $theme.colors.linkVisited,
          textDecoration: 'none',
        },
        ':focus': focusRing,
      };
    });
    /** Icons */
    var iconStyles = function (_a, theme) {
      var disabled = _a.disabled,
        _b = _a.size,
        size = _b === void 0 ? 'default' : _b;
      return {
        fontSize: getFontSize(size),
        lineHeight: getLineHeight(size),
        verticalAlign: 'sub',
        color: disabled ? theme.link.linkDisabled : theme.colors.linkText,
        ':hover': {
          color: disabled ? theme.link.linkDisabled : theme.colors.linkHover,
        },
        ':active': {
          color: disabled ? theme.link.linkDisabled : theme.colors.linkActive,
        },
        ':visited': {
          color: disabled ? theme.link.linkDisabled : theme.colors.linkVisited,
        },
      };
    };
    var wrapperStyle = function () {
      return { display: 'inline-flex' };
    };
    var iconBeforeStyles = function (props, theme) {
      return { marginRight: props.children ? theme.link.iconMargin : '0' };
    };
    var iconAfterStyles = function (props, theme) {
      return { marginLeft: props.children ? theme.link.iconMargin : '0' };
    };

    var StyledElementWithCustomStyle = function (_a) {
      var theme = _a.theme,
        size = _a.size;
      return styled('a', function (_a) {
        var $theme = _a.$theme,
          _b = _a.size,
          size = _b === void 0 ? 'default' : _b;
        return linkStyles({ disabled: false, theme: $theme, size: size });
      });
    };
    var StyledLinkAsButton = styled('button', function (_a) {
      var $theme = _a.$theme,
        _b = _a.size,
        size = _b === void 0 ? 'default' : _b;
      return linkStyles({ disabled: false, theme: $theme, size: size });
    });

    var _Link = function (props) {
      var iconAfter = props.iconAfter,
        iconBefore = props.iconBefore,
        _a = props.tabIndex,
        tabIndex = _a === void 0 ? 0 : _a,
        _b = props.as,
        as = _b === void 0 ? 'a' : _b,
        _c = props.size,
        size = _c === void 0 ? 'default' : _c,
        rest = __rest(props, ['iconAfter', 'iconBefore', 'tabIndex', 'as', 'size']);
      var _d = __read(useStyletron(), 2),
        css = _d[0],
        theme = _d[1];
      var Component =
        as === 'a'
          ? StyledLink
          : as === 'button'
            ? StyledLinkAsButton
            : StyledElementWithCustomStyle({ size: size, theme: theme });
      return React__default['default'].createElement(
        Component,
        __assign(
          { 'data-epo': 'epo-link-' + version, part: 'epo-link-' + version, tabIndex: tabIndex },
          rest,
          { ref: props['root-ref'] },
          getBaseCustomProps(props),
          { size: size, className: css(wrapperStyle()) + ' ' + props.className }
        ),
        props.iconBefore &&
          React__default['default'].createElement(MIcon, {
            icon: props.iconBefore,
            size: size,
            className: css(__assign(__assign({}, iconBeforeStyles(props, theme)), iconStyles(props, theme))),
            'aria-hidden': 'true',
            focusable: false,
          }),
        props.children,
        props.iconAfter &&
          React__default['default'].createElement(MIcon, {
            icon: props.iconAfter,
            size: size,
            className: css(
              __assign(
                __assign({}, iconAfterStyles(props, theme)),
                iconStyles(__assign(__assign({}, props), { disabled: props.disabled }), theme)
              )
            ),
            'aria-hidden': 'true',
            focusable: false,
          })
      );
    };
    var FunctionalRenderedLink = function (props, ref) {
      return React__default['default'].createElement(_Link, __assign({}, props, { 'root-ref': ref }), props.children);
    };
    var Link$1 = React__default['default'].forwardRef(FunctionalRenderedLink);

    var NO_RESULTS_FROUND_MESSAGE = 'No results found';
    var EXAMPLE_OF_DOSSIER_FORMATS_MESSAGE = 'Examples of dossier formats:';
    var NUMBER_OF_RECENT_DOSSIERS_DISPLAYED = 3;
    var DOSSIER_ITEMS_LOCAL_STORAGE_KEY = 'dossierInputRecentItems';

    // TODO: GENERAL REFACTOR :: MOVE LOGIC TO index.tsx
    var NoResultsModalContent = function (_a) {
      var _b = _a.value,
        value = _b === void 0 ? '' : _b,
        _c = _a.externalLinkLabel,
        externalLinkLabel = _c === void 0 ? 'Go to Ansera' : _c,
        externalLink = _a.externalLink;
      var _d = __read(useStyletron(), 1),
        css = _d[0];
      return React__default['default'].createElement(
        React__default['default'].Fragment,
        null,
        React__default['default'].createElement(
          'div',
          { className: css(modalHeaderText()) },
          NO_RESULTS_FROUND_MESSAGE
        ),
        React__default['default'].createElement(
          'div',
          { className: css(blueContainer()) },
          React__default['default'].createElement(
            'div',
            { className: css(boldSubtitle()) },
            React__default['default'].createElement(MIcon, {
              size: '48px',
              icon: 'search',
              color: 'var(--epods--color-text-primary-action)',
            }),
            React__default['default'].createElement(
              'div',
              { className: css(noResultsBoldText()) },
              'Do you want to do a search for "' + value + '"?'
            )
          ),
          React__default['default'].createElement(
            'div',
            { className: css(externalLinkCenter()) },
            React__default['default'].createElement(
              Link$1,
              { tabIndex: 0, 'aria-label': 'Link to nowhere', href: externalLink, iconAfter: 'open_in_new' },
              externalLinkLabel
            )
          )
        )
      );
    };
    var FirstUserModalContent = function (_a) {
      var externalLink = _a.externalLink;
      var _b = __read(useStyletron(), 1),
        css = _b[0];
      return React__default['default'].createElement(
        'div',
        { className: css(blueContainer()) },
        React__default['default'].createElement(
          'div',
          { className: css(boldSubtitle()) },
          EXAMPLE_OF_DOSSIER_FORMATS_MESSAGE
        ),
        React__default['default'].createElement(
          'div',
          { className: css(firstUserExamples()) },
          'EX1612402, CN.201010135852.A, US2006000447A1, JP20090214944, PD=2002 AND IA=FIAT, TI ALL \u201Cgreen, energy\u201D'
        ),
        React__default['default'].createElement(
          'div',
          { className: css(externalLinkLeft()) },
          React__default['default'].createElement(
            Link$1,
            { tabIndex: 0, 'aria-label': 'Link to nowhere', href: externalLink },
            'Learn more'
          )
        )
      );
    };
    var View$i = React__default['default'].forwardRef(function (props, ref) {
      var _a = props.searchResult,
        searchResult = _a === void 0 ? [] : _a,
        recentOpenedDossiers = props.recentOpenedDossiers,
        disabled = props.disabled,
        onSearchTrigger = props.onSearchTrigger,
        onSelectDossier = props.onSelectDossier,
        initialValue = props.initialValue,
        firstUser = props.firstUser,
        positive = props.positive,
        error = props.error,
        readOnly = props.readOnly,
        externalLink = props.externalLink,
        externalLinkLabel = props.externalLinkLabel,
        overrides = props.overrides,
        rest = __rest(props, [
          'searchResult',
          'recentOpenedDossiers',
          'disabled',
          'onSearchTrigger',
          'onSelectDossier',
          'initialValue',
          'firstUser',
          'positive',
          'error',
          'readOnly',
          'externalLink',
          'externalLinkLabel',
          'overrides',
        ]);
      var _b = __read(React.useState(false), 2),
        isExpanded = _b[0],
        setIsExpanded = _b[1];
      var _c = __read(useStyletron(), 1),
        css = _c[0];
      var localStorageDossiersString = localStorage.getItem(DOSSIER_ITEMS_LOCAL_STORAGE_KEY);
      var localStorageDossiers = localStorageDossiersString && JSON.parse(localStorageDossiersString);
      var _d = __read(React.useState(), 2),
        inputValue = _d[0],
        setInputValue = _d[1];
      var _e = __read(React.useState(initialValue ? [initialValue] : []), 2),
        value = _e[0],
        setValue = _e[1];
      var _f = __read(React.useState(recentOpenedDossiers || localStorageDossiers || []), 2),
        recentDossiers = _f[0],
        setRecentDossiers = _f[1];
      var updateRecentDossiers = function (selectedDossier) {
        var _a, _b, _c;
        // selectedDossier is null onClear
        if (selectedDossier) {
          if (
            (_a = recentDossiers) === null || _a === void 0
              ? void 0
              : _a.find(function (dossier) {
                  var _a, _b;
                  return (
                    ((_a = dossier) === null || _a === void 0 ? void 0 : _a.id) ===
                    ((_b = selectedDossier) === null || _b === void 0 ? void 0 : _b.id)
                  );
                })
          )
            return;
          var newDossiers =
            ((_b = recentDossiers) === null || _b === void 0 ? void 0 : _b.length) === 3
              ? __spread(
                  (_c = recentDossiers) === null || _c === void 0
                    ? void 0
                    : _c.slice(1, NUMBER_OF_RECENT_DOSSIERS_DISPLAYED),
                  [selectedDossier]
                )
              : __spread(recentDossiers, [selectedDossier]);
          setRecentDossiers(newDossiers);
          localStorage.setItem(DOSSIER_ITEMS_LOCAL_STORAGE_KEY, JSON.stringify(newDossiers));
        }
      };
      var handleSelectDossier = function (selectedDossier) {
        !!!recentOpenedDossiers && updateRecentDossiers(selectedDossier);
        onSelectDossier && onSelectDossier(selectedDossier);
      };
      var getLabel = function (_a) {
        var option = _a.option;
        return option.label;
      };
      var options = firstUser
        ? []
        : {
            Recent: recentDossiers,
            Search: searchResult,
          };
      var localOverrides = overrides$g(props, isExpanded, css);
      return React__default['default'].createElement(
        'div',
        { className: css(modalContainer()), 'data-epo': 'epo-dossier-input', ref: ref },
        React__default['default'].createElement(
          Dropdown,
          __assign(
            {
              clearable: true,
              backspaceRemoves: true,
              'aria-label': 'Search dossier',
              value: value,
              options: options,
              placeholder: 'Select or type...',
              getOptionLabel: getLabel,
              onChange: function (param) {
                setValue(param.value);
                handleSelectDossier(param.option);
              },
              onOpen: function () {
                return setIsExpanded(true);
              },
              onClose: function () {
                return setIsExpanded(false);
              },
              onInputChange: function (event) {
                var _a, _b, _c, _d;
                setInputValue(
                  (_b = (_a = event) === null || _a === void 0 ? void 0 : _a.target) === null || _b === void 0
                    ? void 0
                    : _b.value
                );
                onSearchTrigger &&
                  onSearchTrigger(
                    (_d = (_c = event) === null || _c === void 0 ? void 0 : _c.target) === null || _d === void 0
                      ? void 0
                      : _d.value
                  );
              },
              overrides: overrides ? baseui.mergeOverrides(localOverrides, overrides) : localOverrides,
              error: error,
              disabled: disabled,
              positive: positive,
              readOnly: readOnly,
              noResultsMsg: firstUser
                ? React__default['default'].createElement(FirstUserModalContent, { externalLink: externalLink })
                : React__default['default'].createElement(NoResultsModalContent, {
                    value: inputValue,
                    externalLinkLabel: externalLinkLabel,
                    externalLink: externalLink,
                  }),
            },
            rest
          )
        )
      );
    });

    var DossierInput = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$i, __assign({}, props, { ref: ref }));
    });

    var overrides$h = function (props) {
      var overrides = props.overrides,
        rest = __rest(props, ['overrides']);
      return {
        Root: {
          style: function (_a) {
            var $theme = _a.$theme,
              $size = _a.$size;
            return {
              backgroundColor: $theme.avatar.background,
              width: $size ? $size : $theme.avatar.size,
              minWidth: $size ? $size : $theme.avatar.size,
              maxWidth: $size ? $size : $theme.avatar.size,
              height: $size ? $size : $theme.avatar.size,
              minHeight: $size ? $size : $theme.avatar.size,
              maxHeight: $size ? $size : $theme.avatar.size,
            };
          },
          props: __assign({ 'data-epo': 'epo-avatar-' + version, part: 'epo-avatar-' + version }, rest),
        },
        Avatar: {
          style: function (_a) {
            var $theme = _a.$theme,
              $size = _a.$size,
              $didImageFailToLoad = _a.$didImageFailToLoad;
            var bg = $didImageFailToLoad ? { backgroundColor: $theme.avatar.background } : {};
            return __assign(__assign({}, bg), {
              width: $size ? $size : $theme.avatar.size,
              minWidth: $size ? $size : $theme.avatar.size,
              maxWidth: $size ? $size : $theme.avatar.size,
              height: $size ? $size : $theme.avatar.size,
              minHeight: $size ? $size : $theme.avatar.size,
              maxHeight: $size ? $size : $theme.avatar.size,
            });
          },
        },
        Initials: {
          props: {
            'aria-hidden': true,
          },
          style: function (_a) {
            var $theme = _a.$theme;
            return {
              fontFamily: $theme.avatar.fontFamily,
              color: 'var(--epods--color-text-inverted)',
            };
          },
        },
      };
    };

    var View$j = function (props, ref) {
      var _a = __read(baseui.useStyletron(), 2),
        theme = _a[1];
      var tt = theme;
      var overrides = props.overrides,
        _b = props.size,
        size = _b === void 0 ? tt.avatar.size : _b,
        rest = __rest(props, ['overrides', 'size']);
      var getFirstAndLastName = function (name) {
        var nameArr = name.split(' ');
        if (nameArr.length > 1) {
          return nameArr[0] + ' ' + nameArr[nameArr.length - 1];
        }
        return name;
      };
      return React__default['default'].createElement(
        avatar.Avatar,
        __assign({}, rest, {
          size: size,
          ref: ref,
          overrides: overrides ? baseui.mergeOverrides(overrides$h(props), overrides) : overrides$h(props),
          name: getFirstAndLastName(props.name),
        })
      );
    };

    var Avatar = React__default['default'].forwardRef(View$j);

    var cardRootStyle = function (props) {
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                __assign(__assign({}, paddingSize('0px', '0px', '0px', '0px')), {
                  height: props.expanded ? '100%' : 'auto',
                }),
                borderRadius('var(--epods--border-radius)')
              ),
              borderWidth('1px')
            ),
            borderStyle('solid')
          ),
          borderColor('var(--epods--color-border)')
        ),
        {
          boxShadow: '0px 2px 4px rgba(94, 124, 143, 0.15)',
          backgroundColor: 'var(--epods--color-bg)',
          overflow: 'hidden',
        }
      );
    };
    var CardGeneralStyles = {
      cardTitleContiner: function () {
        return {
          paddingBottom: 'var(--epods--space-inset-m)',
          borderBottom: 'solid 1px var(--epods--color-border)',
          display: 'flex',
          alignItems: 'flex-end',
        };
      },
      cardTitleStyle: function (props, theme) {
        var withEllipsis = props.headerEllipsis
          ? {
              textOverflow: 'ellipsis',
              width: '100%',
              overflow: 'hidden',
              wordBreak: 'break-all',
              whiteSpace: 'pre',
            }
          : {};
        return __assign(__assign({}, withEllipsis), {
          fontFamily: theme.card.headerFontFont,
          fontSize: theme.card.headerFontSize,
          lineHeight: theme.card.headerFontHeight,
          color: 'var(--epods--color-text-primary)',
          display: 'display',
          paddingRight: 'var(--epods--space-inset-s)',
        });
      },
      cardContentStyle: function () {
        var paddingValue = '0px';
        return __assign(
          __assign(
            __assign({}, paddingSize(paddingValue, paddingValue, paddingValue, paddingValue)),
            marginSize(paddingValue, paddingValue, paddingValue, paddingValue)
          ),
          { display: 'flex', flexDirection: 'column', height: '100%', alignItems: 'stretch', overflow: 'hidden' }
        );
      },
      cardBodyStyle: function () {
        var paddingValue = 'var(--epods--space-inset-m)';
        return __assign(
          __assign(
            __assign({}, paddingSize(paddingValue, paddingValue, paddingValue, paddingValue)),
            marginSize('0', '0', '0', '0')
          ),
          { overflowY: 'auto', flex: '1 1', position: 'relative', color: 'var(--epods--color-text-primary)' }
        );
      },
    };

    var overrides$i = function (props, ref) {
      var CardTitle = function () {
        var _a = __read(useStyletron(), 2),
          css = _a[0],
          theme = _a[1];
        if (props.hideHeader) return null;
        var withEllipsis = props.headerEllipsis
          ? {
              textOverflow: 'ellipsis',
              width: '100%',
              overflow: 'hidden',
              wordBreak: 'break-all',
              whiteSpace: 'pre',
            }
          : {};
        var paddingSizeValue = 'var(--epods--space-inset-m)';
        return React__default['default'].createElement(
          React__default['default'].Fragment,
          null,
          React__default['default'].createElement(
            'div',
            {
              className: css(
                __assign(
                  __assign({}, paddingSize(paddingSizeValue, paddingSizeValue, paddingSizeValue, paddingSizeValue)),
                  {
                    display: 'flex',
                    alignItems: 'center',
                    flex: '0 0 auto',
                    backgroundColor: props.headerBackground || 'var(--epods--color-bg)',
                  }
                )
              ),
            },
            props.icon &&
              typeof props.icon == 'string' &&
              React__default['default'].createElement(MIcon, {
                icon: props.icon || 'home',
                color: props.color || 'var(--epods--color-text-brand-blue)',
                size: 'medium',
                className: css({ marginRight: theme.card.iconMargin, alignSelf: 'center' }),
              }),
            typeof props.icon != 'string' && props.icon,
            React__default['default'].createElement(
              'div',
              {
                className: css(
                  __assign(__assign({}, withEllipsis), {
                    fontWeight: 100,
                    color: 'var(--epods--color-text-primary)',
                    fontFamily: 'var(--epods--font-base)',
                    lineHeight: 'var(--epods--line-height-h4)',
                    fontSize: 'var(--epods--font-size-h4)',
                    display: 'display',
                    paddingRight: 'var(--epods--space-inset-s)',
                    flexGrow: 1,
                  })
                ),
              },
              props.header
            )
          ),
          React__default['default'].createElement('div', {
            style: __assign(
              __assign({}, marginSize('0px', 'var(--epods--space-inset-m)', '0px', 'var(--epods--space-inset-m)')),
              { height: '1px', backgroundColor: !props.hideSeparator ? 'var(--epods--color-border)' : 'transparent' }
            ),
          })
        );
      };
      return {
        Root: {
          style: cardRootStyle(props),
          props: {
            'data-epo': 'epo-card-' + version,
            part: 'epo-card-' + version,
            ref: ref,
          },
        },
        Contents: {
          style: __assign(__assign({}, CardGeneralStyles.cardContentStyle()), props.contentStyles),
          props: __assign({}, props.contentProps),
        },
        Body: {
          style: CardGeneralStyles.cardBodyStyle(),
        },
        Title: {
          component: CardTitle,
        },
      };
    };

    var View$k = React__default['default'].forwardRef(function (props, ref) {
      var headerEllipsis = props.headerEllipsis,
        overrides = props.overrides,
        hideHeader = props.hideHeader,
        expanded = props.expanded,
        headerBackground = props.headerBackground,
        hideSeparator = props.hideSeparator,
        rest = __rest(props, [
          'headerEllipsis',
          'overrides',
          'hideHeader',
          'expanded',
          'headerBackground',
          'hideSeparator',
        ]);
      return React__default['default'].createElement(
        card.Card,
        __assign({}, rest, {
          title: true,
          overrides: overrides ? baseui.mergeOverrides(overrides$i(props, ref), overrides) : overrides$i(props, ref),
        }),
        props.children
      );
    });
    var CardFooter = styled('div', function (_a) {
      var $theme = _a.$theme;
      return {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'var(--epods--space-inset-m)',
        width: '100%',
      };
    });

    var Card = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$k, __assign({ ref: ref }, props));
    });

    var ContextMenuView = function (props) {
      return React__default['default'].createElement(reactContextmenu.ContextMenu, __assign({}, props));
    };

    var ContextMenu = function (props) {
      var rest = __rest(props, []);
      return React__default['default'].createElement(ContextMenuView, __assign({}, rest));
    };

    var View$l = function (props) {
      var _a = props.value,
        value = _a === void 0 ? [] : _a,
        rootref = props.rootref,
        rest = __rest(props, ['value', 'rootref']);
      return React__default['default'].createElement(
        'div',
        __assign(
          { 'data-epo': 'epo-data-table-' + version },
          { part: 'epo-data-table-' + version },
          { className: 'epo-data-table-' + version }
        ),
        React__default['default'].createElement(
          datatable.DataTable,
          __assign({ ref: rootref, value: value || [] }, rest, {
            className: props.size == 'compact' ? 'p-datatable-sm' : '',
          })
        )
      );
    };

    var layoutSimple = 'FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink';
    var layoutWithPageLinks =
      'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown CurrentPageReport';
    var layout = 'RowsPerPageDropdown CurrentPageReport PrevPageLink NextPageLink';
    var layoutToolbar = 'FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink';
    var dropdownOptions = [
      { label: 5, value: 5 },
      { label: 10, value: 10 },
      { label: 20, value: 20 },
      { label: 50, value: 50 },
    ];
    var PaginatorDropdown = function (props) {
      return React__default['default'].createElement(Dropdown, {
        value: props.options.value,
        options: dropdownOptions,
        onChange: props.options.onChange,
        searchable: false,
        id: 'epo-dropdown-97586',
        name: 'epo-dropdown-97586',
        ControlContainerStyle: __assign(
          { minWidth: '56px', maxWidth: '70px' },
          borderColor('var(--epods--color-border)')
        ),
        preset: 'select',
        placeholder: ' ',
        noResultsMsg: ' ',
        'aria-label': 'paginator-dropdown',
        maxDropdownHeight: '200px',
        DropdownContainerStyle: { maxWidth: '100px' },
        overrides: {
          Root: {
            style: function (_a) {
              var $isFocused = _a.$isFocused;
              var isFocused = $isFocused ? { zIndex: 1 } : { zIndex: 0 };
              return __assign(__assign({}, isFocused), { position: 'relative' });
            },
          },
        },
      });
    };
    var FirstPageLink = function (options) {
      return React__default['default'].createElement(Button, {
        'aria-label': 'First Page',
        iconAfter: 'first_page',
        className: 'first-page-link',
        theme: 'minimal',
        onClick: options.onClick,
        disabled: options.disabled,
      });
    };
    var PrevPageLink = function (options) {
      return React__default['default'].createElement(Button, {
        'aria-label': 'Prev',
        iconAfter: 'navigate_before',
        theme: 'minimal',
        className: 'prev-page-link',
        onClick: options.onClick,
        disabled: options.disabled,
      });
    };
    var NextPageLink = function (options) {
      return React__default['default'].createElement(Button, {
        'aria-label': 'Next',
        iconAfter: 'navigate_next',
        theme: 'minimal',
        className: 'next-page-link',
        onClick: options.onClick,
        disabled: options.disabled,
      });
    };
    var LastPageLink = function (options) {
      return React__default['default'].createElement(Button, {
        'aria-label': 'Last Page',
        iconAfter: 'last_page',
        theme: 'minimal',
        className: 'last-page-link',
        onClick: options.onClick,
        disabled: options.disabled,
      });
    };
    var FirstPageLinkWithBorder = function (options) {
      return React__default['default'].createElement(Button, {
        'aria-label': 'First Page',
        iconAfter: 'first_page',
        theme: 'tertiary',
        className: 'first-page-link-border',
        onClick: options.onClick,
        disabled: options.disabled,
      });
    };
    var PrevPageLinkWithBorder = function (options) {
      return React__default['default'].createElement(Button, {
        'aria-label': 'Prev',
        iconAfter: 'navigate_before',
        theme: 'tertiary',
        className: 'prev-page-link-border',
        onClick: options.onClick,
        disabled: options.disabled,
      });
    };
    var NextPageLinkWithBorder = function (options) {
      return React__default['default'].createElement(Button, {
        'aria-label': 'Next',
        iconAfter: 'navigate_next',
        theme: 'tertiary',
        className: 'next-page-link-border',
        onClick: options.onClick,
        disabled: options.disabled,
      });
    };
    var LastPageLinkWithBorder = function (options) {
      return React__default['default'].createElement(Button, {
        'aria-label': 'Last Page',
        iconAfter: 'last_page',
        theme: 'tertiary',
        className: 'last-page-link-border',
        onClick: options.onClick,
        disabled: options.disabled,
      });
    };
    var RowsPerPageDropdownDropdownTemplate = function (options) {
      return React__default['default'].createElement(
        'span',
        null,
        React__default['default'].createElement(PaginatorDropdown, { options: options })
      );
    };
    var RowsPerPageDropdownDropdownTemplateWithLabel = function (options) {
      return React__default['default'].createElement(
        React__default['default'].Fragment,
        null,
        React__default['default'].createElement(
          'span',
          { style: { userSelect: 'none', marginRight: '12px' } },
          'Items per page '
        ),
        React__default['default'].createElement(
          'span',
          null,
          React__default['default'].createElement(PaginatorDropdown, { options: options })
        )
      );
    };
    var CurrentPageReportWithSimpleInput = function (props) {
      return React__default['default'].createElement(
        'span',
        null,
        React__default['default'].createElement(Input$1, {
          style: { width: '60px', height: '30px' },
          value: props.page,
          onKeyDown: function (event) {
            return onPageInputKeyDown(event, props);
          },
          onChange: function (event) {
            return onPageInputChange(event, props);
          },
        })
      );
    };
    var CurrentPageReportWithInputAndLabel = function (props) {
      var totalPages = Math.ceil(props.totalRecords / props.rows);
      return React__default['default'].createElement(
        'div',
        { style: { display: 'flex' } },
        React__default['default'].createElement(Input$1, {
          style: { width: '60px', height: '30px' },
          value: props.page,
          onKeyDown: function (event) {
            return onPageInputKeyDown(event, props);
          },
          onChange: function (event) {
            return onPageInputChange(event, props);
          },
        }),
        React__default['default'].createElement(
          'span',
          {
            style: {
              whiteSpace: 'nowrap',
              marginLeft: '12px',
              marginRight: '12px',
              marginBottom: 'auto',
              marginTop: 'auto',
            },
          },
          'of ',
          totalPages
        )
      );
    };
    var CurrentPageReportWithInputAndGoToLabel = function (props) {
      return React__default['default'].createElement(
        'div',
        { style: { display: 'flex' } },
        React__default['default'].createElement(
          'span',
          {
            style: {
              whiteSpace: 'nowrap',
              marginLeft: '12px',
              marginRight: '12px',
              marginBottom: 'auto',
              marginTop: 'auto',
            },
          },
          'Go to'
        ),
        React__default['default'].createElement(Input$1, {
          style: { width: '60px', height: '30px' },
          value: props.page,
          onKeyDown: function (event) {
            return onPageInputKeyDown(event, props);
          },
          onChange: function (event) {
            return onPageInputChange(event, props);
          },
        })
      );
    };
    var CurrentPageReportWithSearch = function (props) {
      var items = [];
      var totalPages = Math.ceil(props.totalRecords / props.rows);
      for (var i = 1; i < totalPages + 1; i++) {
        items.push({
          label: i,
          id: i,
        });
      }
      return React__default['default'].createElement(
        'span',
        null,
        React__default['default'].createElement(Dropdown, {
          id: 'epo-dropdown-97586',
          name: 'epo-dropdown-97586',
          ControlContainerStyle: __assign(
            { minWidth: '56px', maxWidth: '70px', borderRadius: 0 },
            borderColor('var(--epods--color-border)')
          ),
          clearable: false,
          preset: 'combo',
          placeholder: ' ',
          value: props.page,
          onChange: function (e) {
            return onDropdownPageChange(e, props);
          },
          options: items,
          className: 'paginator-combo-select',
          maxDropdownHeight: '200px',
          IconsContainerStyle: { paddingRight: '0' },
          noResultsMsg: ' ',
          'aria-label': 'paginator-dropdown',
          DropdownContainerStyle: { maxWidth: '100px' },
          overrides: {
            Root: {
              style: function (_a) {
                var $isFocused = _a.$isFocused;
                var isFocused = $isFocused ? { zIndex: 1 } : { zIndex: 0 };
                return __assign(__assign({}, isFocused), { position: 'relative' });
              },
            },
          },
        })
      );
    };
    var onPageInputKeyDown = function (event, props) {
      if (event.key === 'Enter') {
        var page = props.page;
        var first = page ? props.rows * (page - 1) : 0;
        props.setCustomFirst(first);
      }
    };
    var onPageInputChange = function (event, props) {
      props.setCurrentPage(event.target.value);
    };
    var onDropdownPageChange = function (event, props) {
      var _a;
      var page = (_a = event.value[0]) === null || _a === void 0 ? void 0 : _a.id;
      var first = page ? props.rows * (page - 1) : 0;
      props.setCustomFirst(first);
      props.setCurrentPage(event.value);
    };
    var Label = {
      layout: layoutSimple,
      FirstPageLink: FirstPageLink,
      PrevPageLink: PrevPageLink,
      NextPageLink: NextPageLink,
      LastPageLink: LastPageLink,
    };
    var LabelBorders = {
      layout: layoutSimple,
      FirstPageLink: FirstPageLinkWithBorder,
      PrevPageLink: PrevPageLinkWithBorder,
      NextPageLink: NextPageLinkWithBorder,
      LastPageLink: LastPageLinkWithBorder,
    };
    var GoTo = {
      layout: layoutSimple,
      FirstPageLink: FirstPageLink,
      PrevPageLink: PrevPageLink,
      NextPageLink: NextPageLink,
      LastPageLink: LastPageLink,
    };
    var GoToBorder = {
      layout: layoutSimple,
      FirstPageLink: FirstPageLinkWithBorder,
      PrevPageLink: PrevPageLinkWithBorder,
      NextPageLink: NextPageLinkWithBorder,
      LastPageLink: LastPageLinkWithBorder,
    };
    var GoToLabel = {
      layout: layoutSimple,
      FirstPageLink: FirstPageLink,
      PrevPageLink: PrevPageLink,
      NextPageLink: NextPageLink,
      LastPageLink: LastPageLink,
    };
    var GoToLabelBorder = {
      layout: layoutSimple,
      FirstPageLink: FirstPageLinkWithBorder,
      PrevPageLink: PrevPageLinkWithBorder,
      NextPageLink: NextPageLinkWithBorder,
      LastPageLink: LastPageLinkWithBorder,
    };
    var ItemsLabel = {
      layout: layout,
      RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplateWithLabel,
      CurrentPageReport: function (options) {
        return React__default['default'].createElement(
          'span',
          { style: { userSelect: 'none', width: '100px', textAlign: 'center' } },
          options.first,
          ' - ',
          options.last,
          ' of ',
          options.totalRecords
        );
      },
      PrevPageLink: PrevPageLink,
      NextPageLink: NextPageLink,
    };
    var ItemsLabelBorder = {
      layout: layout,
      RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplateWithLabel,
      CurrentPageReport: function (options) {
        return React__default['default'].createElement(
          'span',
          { style: { userSelect: 'none', width: '100px', textAlign: 'center' } },
          options.first,
          ' - ',
          options.last,
          ' of ',
          options.totalRecords
        );
      },
      PrevPageLink: PrevPageLinkWithBorder,
      NextPageLink: NextPageLinkWithBorder,
    };
    var ButtonsItemsGoTo = {
      layout: layoutWithPageLinks,
      FirstPageLink: FirstPageLink,
      PrevPageLink: PrevPageLink,
      PageLinks: function (options) {
        var highlightClass = options.currentPage === options.page ? 'p-highlight' : '';
        return React__default['default'].createElement(
          Button,
          {
            style: { marginRight: '4px' },
            className: highlightClass + ' p-page-btn',
            theme: 'minimal',
            onClick: options.onClick,
          },
          options.page + 1,
          React__default['default'].createElement(ripple.Ripple, null)
        );
      },
      NextPageLink: NextPageLink,
      LastPageLink: LastPageLink,
      RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplate,
    };
    var ButtonsItemsGoToBorder = {
      layout: layoutWithPageLinks,
      FirstPageLink: FirstPageLinkWithBorder,
      PrevPageLink: function (options) {
        return React__default['default'].createElement(Button, {
          'aria-label': 'Prev',
          iconAfter: 'navigate_before',
          theme: 'tertiary',
          style: __assign({}, marginSize('4px', '4px', '4px', '4px')),
          onClick: options.onClick,
          disabled: options.disabled,
        });
      },
      PageLinks: function (options) {
        var highlightClass = options.currentPage === options.page ? 'p-highlight' : '';
        return React__default['default'].createElement(
          Button,
          {
            style: { marginRight: '4px' },
            className: highlightClass + ' p-page-btn',
            theme: 'tertiary',
            onClick: options.onClick,
          },
          options.page + 1,
          React__default['default'].createElement(ripple.Ripple, null)
        );
      },
      NextPageLink: function (options) {
        return React__default['default'].createElement(Button, {
          'aria-label': 'Next',
          iconAfter: 'navigate_next',
          theme: 'tertiary',
          style: { marginRight: '4px' },
          onClick: options.onClick,
          disabled: options.disabled,
        });
      },
      LastPageLink: LastPageLinkWithBorder,
      RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplate,
    };
    var Toolbar = {
      layout: layoutToolbar,
      FirstPageLink: function (options) {
        return React__default['default'].createElement(Button, {
          'aria-label': 'First page',
          iconAfter: 'first_page',
          theme: 'tertiary',
          onClick: options.onClick,
          disabled: options.disabled,
          className: 'first-page-toolbar',
        });
      },
      PrevPageLink: function (options) {
        return React__default['default'].createElement(Button, {
          'aria-label': 'Prev',
          iconAfter: 'navigate_before',
          theme: 'tertiary',
          onClick: options.onClick,
          disabled: options.disabled,
          className: 'prev-page-toolbar',
        });
      },
      NextPageLink: function (options) {
        return React__default['default'].createElement(Button, {
          'aria-label': 'Next',
          iconAfter: 'navigate_next',
          theme: 'tertiary',
          onClick: options.onClick,
          disabled: options.disabled,
          className: 'next-page-toolbar',
        });
      },
      LastPageLink: function (options) {
        return React__default['default'].createElement(Button, {
          'aria-label': 'Last page',
          iconAfter: 'last_page',
          theme: 'tertiary',
          onClick: options.onClick,
          disabled: options.disabled,
          className: 'last-page-toolbar',
        });
      },
    };
    var getPaginatorTemplate = function (props) {
      var paginatorStyle;
      switch (props.paginatorTemplate) {
        case 'Label':
          paginatorStyle = Label;
          break;
        case 'LabelBorder':
          paginatorStyle = LabelBorders;
          break;
        case 'GoTo':
          GoTo.CurrentPageReport = CurrentPageReportWithSimpleInput(props);
          paginatorStyle = GoTo;
          break;
        case 'GoToBorder':
          GoToBorder.CurrentPageReport = CurrentPageReportWithSimpleInput(props);
          paginatorStyle = GoToBorder;
          break;
        case 'GoToLabel':
          GoToLabel.CurrentPageReport = CurrentPageReportWithInputAndLabel(props);
          paginatorStyle = GoToLabel;
          break;
        case 'GoToLabelBorder':
          GoToLabelBorder.CurrentPageReport = CurrentPageReportWithInputAndLabel(props);
          paginatorStyle = GoToLabelBorder;
          break;
        case 'ButtonsItemsGoTo':
          ButtonsItemsGoTo.CurrentPageReport = CurrentPageReportWithInputAndGoToLabel(props);
          paginatorStyle = ButtonsItemsGoTo;
          break;
        case 'ButtonsItemsGoToBorder':
          ButtonsItemsGoToBorder.CurrentPageReport = CurrentPageReportWithInputAndGoToLabel(props);
          paginatorStyle = ButtonsItemsGoToBorder;
          break;
        case 'ItemsLabel':
          paginatorStyle = ItemsLabel;
          break;
        case 'ItemsLabelBorder':
          paginatorStyle = ItemsLabelBorder;
          break;
        case 'Toolbar':
          Toolbar.CurrentPageReport = CurrentPageReportWithSearch(props);
          paginatorStyle = Toolbar;
          break;
        default:
          paginatorStyle = {};
          break;
      }
      return paginatorStyle;
    };

    var View$m = function (props) {
      var onPageChange = props.onPageChange,
        paginatorTemplate = props.paginatorTemplate,
        rootref = props.rootref,
        rest = __rest(props, ['onPageChange', 'paginatorTemplate', 'rootref']);
      var paginatorStyle = getPaginatorTemplate(props);
      return React__default['default'].createElement(
        'div',
        __assign(
          { 'data-epo': 'epo-paginator-' + version },
          { part: 'epo-paginator-' + version },
          { className: 'epo-paginator-' + version }
        ),
        React__default['default'].createElement(
          paginator.Paginator,
          __assign(
            {
              template: paginatorStyle,
              onPageChange: onPageChange,
              currentPageReportTemplate: '{currentPage} of {totalPages}',
              ref: rootref,
            },
            rest
          )
        )
      );
    };

    var Paginator = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$m, __assign({}, props, { rootref: ref }));
    });

    var DataTable = React__default['default'].forwardRef(function (props, ref) {
      var _a, _b, _c;
      var columns = props.columns,
        value = props.value,
        hideColumns = props.hideColumns,
        _d = props.rowsPerPage,
        rowsPerPage = _d === void 0 ? 5 : _d,
        paginator = props.paginator,
        _e = props.paginatorTemplate,
        paginatorTemplate = _e === void 0 ? 'GoToLabel' : _e,
        alwaysShowPaginator = props.alwaysShowPaginator,
        rest = __rest(props, [
          'columns',
          'value',
          'hideColumns',
          'rowsPerPage',
          'paginator',
          'paginatorTemplate',
          'alwaysShowPaginator',
        ]);
      var _f = __read(React__default['default'].useState(columns), 2),
        selectedColumns = _f[0],
        setSelectedColumns = _f[1];
      var _g = __read(React.useState(0), 2),
        firstPage = _g[0],
        setFirstPage = _g[1];
      var _h = __read(React.useState(rowsPerPage), 2),
        customRows = _h[0],
        setCustomRows = _h[1];
      var _j = __read(React.useState(1), 2),
        currentPage = _j[0],
        setCurrentPage = _j[1];
      var _k = __read(React.useState([]), 2),
        data = _k[0],
        setData = _k[1];
      var _l = __read(React.useState(), 2),
        totalFilteredRecords = _l[0],
        setFilteredTotalRecords = _l[1];
      var onColumnToggle = function (event) {
        var selectedColumns = event.value;
        var orderedSelectedColumns =
          columns &&
          columns.filter(function (col) {
            return selectedColumns.some(function (sCol) {
              return sCol.id === col.field;
            });
          });
        setSelectedColumns(orderedSelectedColumns);
      };
      var handleChangeCurrentPage = function (page) {
        var _a, _b;
        var getPageNumber = function (inputNumber, totalPages) {
          if (isNaN(parseInt(inputNumber))) return;
          if (inputNumber <= 0) return 1;
          if (parseInt(inputNumber) > totalPages) return totalPages;
          return inputNumber;
        };
        var newPage =
          paginatorTemplate === 'Toolbar'
            ? (_b = (_a = page) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0
              ? void 0
              : _b.id
            : page;
        var pageNumber = getPageNumber(newPage, Math.ceil(data.length / customRows));
        setCurrentPage(pageNumber);
      };
      var onCustomPageChange = function (event) {
        setFirstPage(event.first);
        setCustomRows(event.rows);
        setCurrentPage(event.page + 1);
      };
      var totalRecords = React.useMemo(
        function () {
          return totalFilteredRecords ? totalFilteredRecords : data.length;
        },
        [data, totalFilteredRecords]
      );
      var headerContent = React__default['default'].createElement(
        'div',
        { style: { textAlign: 'left', width: '20em' } },
        React__default['default'].createElement(Dropdown, {
          preset: 'multi',
          onChange: function (e) {
            return onColumnToggle(e);
          },
          value:
            (_a = selectedColumns) === null || _a === void 0
              ? void 0
              : _a.map(function (value) {
                  return { id: value.field, label: value.header };
                }),
          options:
            (_b = columns) === null || _b === void 0
              ? void 0
              : _b.map(function (value) {
                  return { id: value.field, label: value.header };
                }),
        })
      );
      var newProps = __assign({}, rest);
      if (hideColumns === 'header') {
        newProps = __assign(__assign({}, rest), { header: headerContent });
      }
      if (hideColumns === 'footer') {
        newProps = __assign(__assign({}, rest), { footer: headerContent });
      }
      var columnComponents =
        selectedColumns &&
        selectedColumns.map(function (col) {
          return React__default['default'].createElement(column.Column, {
            key: col.field,
            field: col.field,
            header: col.header,
          });
        });
      React.useEffect(
        function () {
          setData(
            value && value.length
              ? value.map(function (item) {
                  return __assign(__assign({}, item), { toEdit: false });
                })
              : []
          );
        },
        [value]
      );
      var page = paginatorTemplate === 'Toolbar' ? [{ label: currentPage, id: currentPage }] : currentPage;
      var showPaginator = alwaysShowPaginator || customRows < totalRecords;
      return React__default['default'].createElement(
        React__default['default'].Fragment,
        null,
        React__default['default'].createElement(
          View$l,
          __assign(
            {
              rootref: ref,
              value: value,
              rows: paginator ? customRows : undefined,
              onPage: function () {},
              first: firstPage,
              onValueChange: function (tableItems) {
                var _a;
                setFilteredTotalRecords((_a = tableItems) === null || _a === void 0 ? void 0 : _a.length);
              },
              paginator: false,
            },
            newProps
          ),
          props.children,
          columnComponents
        ),
        paginator &&
          !!((_c = value) === null || _c === void 0 ? void 0 : _c.length) &&
          showPaginator &&
          React__default['default'].createElement(Paginator, {
            paginatorTemplate: paginatorTemplate,
            first: firstPage,
            page: page,
            rows: customRows,
            totalRecords: totalRecords,
            setCurrentPage: handleChangeCurrentPage,
            setCustomFirst: setFirstPage,
            onPageChange: onCustomPageChange,
          })
      );
    });

    var View$n = React__default['default'].forwardRef(function (props, ref) {
      var rootref = props.rootref,
        _a = props.testId,
        testId = _a === void 0 ? 'epo-data-tree' : _a,
        rest = __rest(props, ['rootref', 'testId']);
      return React__default['default'].createElement(
        'div',
        __assign(
          { 'data-testid': testId, 'data-epo': 'epo-data-tree-' + version },
          { part: 'epo-data-tree-' + version },
          { className: 'epo-data-tree-' + version }
        ),
        React__default['default'].createElement(treetable.TreeTable, __assign({ ref: rootref }, rest))
      );
    });

    var DataTree = React__default['default'].forwardRef(function (props, ref) {
      var _a;
      var forwardedRef = props.forwardedRef,
        value = props.value,
        _b = props.rowsPerPage,
        rowsPerPage = _b === void 0 ? 5 : _b,
        alwaysShowPaginator = props.alwaysShowPaginator,
        paginator = props.paginator,
        _c = props.paginatorTemplate,
        paginatorTemplate = _c === void 0 ? 'GoToLabel' : _c,
        rest = __rest(props, [
          'forwardedRef',
          'value',
          'rowsPerPage',
          'alwaysShowPaginator',
          'paginator',
          'paginatorTemplate',
        ]);
      var _d = __read(React.useState(0), 2),
        firstPage = _d[0],
        setFirstPage = _d[1];
      var _e = __read(React.useState(rowsPerPage), 2),
        customRows = _e[0],
        setCustomRows = _e[1];
      var _f = __read(React.useState(1), 2),
        currentPage = _f[0],
        setCurrentPage = _f[1];
      var _g = __read(React.useState([]), 2),
        data = _g[0],
        setData = _g[1];
      var _h = __read(React.useState(0), 2),
        totalFilteredRecords = _h[0],
        setFilteredTotalRecords = _h[1];
      var getPageNumber = function (inputNumber, totalPages) {
        if (isNaN(parseInt(inputNumber))) return;
        if (inputNumber <= 0) return 1;
        if (parseInt(inputNumber) > totalPages) return totalPages;
        return inputNumber;
      };
      var handleChangeCurrentPage = function (page) {
        var _a, _b;
        var newPage =
          paginatorTemplate === 'Toolbar'
            ? (_b = (_a = page) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0
              ? void 0
              : _b.id
            : page;
        var pageNumber = getPageNumber(newPage, Math.ceil(data.length / customRows));
        setCurrentPage(pageNumber);
      };
      var onCustomPageChange = function (event) {
        setFirstPage(event.first);
        setCustomRows(event.rows);
        setCurrentPage(event.page + 1);
      };
      React.useEffect(
        function () {
          setData(
            value && value.length
              ? value.map(function (item) {
                  return __assign(__assign({}, item), { toEdit: false });
                })
              : []
          );
        },
        [value]
      );
      // This is needed in order to get the total number of records in the DataTree
      var ItemsLabel = {
        layout: 'CurrentPageReport',
        CurrentPageReport: function (options) {
          var totalRecords = options.totalRecords;
          if (totalRecords !== totalFilteredRecords) {
            // Do not remove setTimeout. It is needed in order to make setState synchronous
            setTimeout(function () {
              return setFilteredTotalRecords(totalRecords);
            }, 0);
          }
          return React__default['default'].createElement(React__default['default'].Fragment, null);
        },
        FirstPageLink: function () {
          return React__default['default'].createElement(React__default['default'].Fragment, null);
        },
        PrevPageLink: function () {
          return React__default['default'].createElement(React__default['default'].Fragment, null);
        },
        PageLinks: function () {
          return React__default['default'].createElement(React__default['default'].Fragment, null);
        },
        NextPageLink: function () {
          return React__default['default'].createElement(React__default['default'].Fragment, null);
        },
        LastPageLink: function () {
          return React__default['default'].createElement(React__default['default'].Fragment, null);
        },
        RowsPerPageDropdown: function () {
          return React__default['default'].createElement(React__default['default'].Fragment, null);
        },
      };
      var page = paginatorTemplate === 'Toolbar' ? [{ label: currentPage, id: currentPage }] : currentPage;
      var showPaginator = alwaysShowPaginator || customRows < totalFilteredRecords;
      return React__default['default'].createElement(
        React__default['default'].Fragment,
        null,
        React__default['default'].createElement(
          View$n,
          __assign(
            {
              rootref: ref,
              paginatorTemplate: paginator ? ItemsLabel : undefined,
              rows: customRows,
              onPage: function () {},
              first: firstPage,
              paginator: paginator,
              value: value,
            },
            rest
          )
        ),
        paginator &&
          ((_a = value) === null || _a === void 0 ? void 0 : _a.length) &&
          showPaginator &&
          React__default['default'].createElement(Paginator, {
            paginatorTemplate: paginatorTemplate,
            first: firstPage,
            page: page,
            rows: customRows,
            totalRecords: totalFilteredRecords,
            setCurrentPage: handleChangeCurrentPage,
            setCustomFirst: setFirstPage,
            onPageChange: onCustomPageChange,
          })
      );
    });

    var PanelContainerStyles = function () {
      return {
        style: function (_a) {
          var $theme = _a.$theme;
          return __assign(
            __assign(
              __assign(
                {
                  //TODO: Change hex/rgba colors for color palette variables
                  boxShadow: '0px 2px 4px rgba(94, 124, 143, 0.15)',
                },
                borderColor($theme.panel.panelBorderColor)
              ),
              borderStyle('solid')
            ),
            borderWidth('1px')
          );
        },
      };
    };
    var panelContentStyles = function () {
      return {
        style: function (_a) {
          var $theme = _a.$theme;
          return __assign(__assign({}, paddingSize('0', '0', '0', '0')), {
            transitionDuration: '0s',
            backgroundColor: 'var(--epods--color-bg-second-elevation)',
            color: $theme.panel.panelTextColor,
          });
        },
      };
    };
    var contentStyles = function (props, $theme) {
      return __assign(
        __assign(
          __assign(
            {},
            marginSize('0', $theme.panel.panelPadding, $theme.panel.panelPadding, $theme.panel.panelPadding)
          ),
          paddingSize($theme.panel.panelPadding, '0', '0', '0')
        ),
        {
          borderTopColor: $theme.panel.panelBorderColor,
          borderTopStyle: 'solid',
          borderTopWidth: '1px',
          color: $theme.panel.panelTextColor,
          fontFamily: 'var(--epods--font-base)',
          fontSize: 'var(--epods--panel-content_text-size)',
          fontWeight: 'normal',
          lineHeight: $theme.panel.panelContentTextHeight,
        }
      );
    };
    var panelHeaderStyles = function (props, HTMLAttrs) {
      var ellipsis = props.headerEllipsis
        ? {
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }
        : {};
      return {
        style: function (_a) {
          var $theme = _a.$theme,
            $isFocused = _a.$isFocused;
          return __assign(
            __assign(
              __assign(
                __assign(
                  { color: $theme.panel.panelTextColor, fontSize: $theme.panel.panelHeaderTextSize },
                  borderWidth('0')
                ),
                {
                  justifyContent: 'flex-end',
                  flexFlow: 'row-reverse',
                  outline: $isFocused ? '2px solid ' + $theme.colors.focus : undefined,
                  outlineOffset: '0',
                  //...ellipsis, //TODO: to implement like card, need layout
                  backgroundColor: 'var(--epods--color-bg-second-elevation)',
                }
              ),
              paddingSize(
                $theme.panel.panelPadding,
                $theme.panel.panelPadding,
                $theme.panel.panelPadding,
                $theme.panel.panelPadding
              )
            ),
            {
              ':hover': {
                color: $theme.panel.panelTextColor,
              },
              ':focus': __assign({}, focusRingOutline),
            }
          );
        },
      };
    };

    var PanelOverrides = function (props) {
      var HTMLAttrs = getHTMLAttributes(props);
      var StyledIconOverrides = styled('div', function (_a) {
        var $theme = _a.$theme;
        return {
          marginRight: $theme.panel.panelHeaderIconMarginRight,
        };
      });
      var uniqueIdHeader = 'panel-header-' + reactUid.useUID();
      var uniqueIdContent = 'panel-content-' + reactUid.useUID();
      return {
        PanelContainer: __assign(__assign({}, PanelContainerStyles()), {
          props: __assign(
            __assign(
              __assign(
                {
                  'data-epo': 'epo-panel-' + version,
                  part: 'epo-panel-' + version,
                  $as: props.accordionList ? 'li' : 'div',
                  id: props.id,
                },
                HTMLAttrs.dataProps
              ),
              { className: props.className }
            ),
            getBaseCustomProps(props)
          ),
        }),
        Header: __assign(__assign({}, panelHeaderStyles(props)), {
          props: __assign(
            __assign(
              __assign(
                __assign({ 'data-epo': 'epo-panel-' + version, part: 'epo-panel-' + version }, HTMLAttrs.ariaProps),
                getFormCustomProps(props)
              ),
              { id: uniqueIdHeader, 'aria-controls': uniqueIdContent, tabIndex: props.tabIndex || 0 }
            ),
            props['header-props']
          ),
        }),
        ToggleIcon: {
          component: function (_a) {
            var $expanded = _a.$expanded;
            return React__default['default'].createElement(
              StyledIconOverrides,
              null,
              React__default['default'].createElement(MIcon, {
                icon: $expanded ? 'keyboard_arrow_down' : 'keyboard_arrow_right',
                'aria-hidden': 'true',
              })
            );
          },
        },
        Content: __assign(__assign({}, panelContentStyles()), {
          props: {
            'data-epo': 'epo-panel-' + version,
            part: 'epo-panel-' + version,
            id: uniqueIdContent,
            'aria-labelledby': uniqueIdHeader,
            $as: 'section',
          },
        }),
      };
    };

    var ViewPanel = React__default['default'].forwardRef(function (props, ref) {
      var _a = __read(useStyletron(), 2),
        css = _a[0],
        theme = _a[1];
      var rootref = props.rootref,
        overrides = props.overrides,
        rest = __rest(props, ['rootref', 'overrides']);
      return React__default['default'].createElement(
        accordion.Panel,
        __assign({ ref: ref }, rest, {
          overrides: overrides ? baseui.mergeOverrides(PanelOverrides(props), overrides) : PanelOverrides(props),
        }),
        React__default['default'].createElement('div', { className: css(contentStyles(props, theme)) }, props.children)
      );
    });
    var PanelFooter = styled('div', function (_a) {
      var $theme = _a.$theme;
      return {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'var(--epods--space-inset-m)',
        width: '100%',
      };
    });

    var Panel$1 = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(ViewPanel, __assign({ ref: ref }, props));
    });

    var barLargeStyle = function () {
      return {
        height: 'var(--epods--progressbar-size-large-height)',
      };
    };
    var barSmallStyle = function () {
      return {
        //height: 'var(--epods--progressbar-size-small-height)', // TODO: small is the new default, medium desapears, (for the moment)
        height: 'var(--epods--progressbar-size-default-height)',
      };
    };
    var barDefaultStyle = function () {
      return {
        height: 'var(--epods--progressbar-size-default-height)',
      };
    };
    var barStyle = function (props, $theme) {
      var sizeBar = barDefaultStyle();
      if (props.size === 'large') {
        sizeBar = barLargeStyle();
      }
      if (props.size === 'small') {
        sizeBar = barSmallStyle();
      }
      return __assign({ backgroundColor: 'var(--epods--progressbar-trackbar-bg)' }, sizeBar);
    };
    var barContainerStyle = function ($theme) {
      return __assign({}, marginSize('0', '0', 'var(--epods--progressbar-margin-bottom)', '0'));
    };
    var barLabelStyle = function ($theme) {
      return {
        fontFamily: 'var(--epods--font-base)',
        fontSize: 'var(--epods--progressbar-label-size)',
        lineHeight: 'var(--epods--progressbar-label-height)',
        fontWeight: 400,
        color: 'var(--epods--progressbar-label-color)',
      };
    };
    var barProgressLargeStyle = function (value, showLabel, $theme) {
      return {
        color: 'var(--epods--progressbar-large-label-color)',
        position: 'relative',
        ':after': {
          fontFamily: 'var(--epods--font-base)',
          fontSize: 'var(--epods--progressbar-label-size)',
          position: 'absolute',
          content: showLabel && value > 5 ? '"' + value + '%"' : '',
          right: '9px',
          lineHeight: 'var(--epods--progressbar-size-large-height)',
        },
      };
    };

    var overrides$j = function (props, HTMLAttrs) {
      var showLabel = props.showLabel,
        successValue = props.successValue,
        getProgressLabel = props.getProgressLabel,
        rest = __rest(props, ['showLabel', 'successValue', 'getProgressLabel']);
      return {
        Root: {
          props: __assign(__assign(__assign({}, getBaseCustomProps(props)), rest), {
            'data-epo': 'epo-progressbar-' + version,
            part: 'epo-progressbar-' + version,
          }),
        },
        BarContainer: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, barContainerStyle());
          },
        },
        BarProgress: {
          style: function (_a) {
            var $theme = _a.$theme;
            var barColor = props.barcolor
              ? { backgroundColor: props.barcolor }
              : { backgroundColor: $theme.colors.primary };
            var barSize = props.size === 'large' ? barProgressLargeStyle(props.value, props.showLabel) : {};
            return __assign(__assign({}, barColor), barSize);
          },
        },
        Bar: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, barStyle(props));
          },
        },
        Label: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, barLabelStyle());
          },
        },
      };
    };

    var View$o = React__default['default'].forwardRef(function (props, ref) {
      var overrides = props.overrides,
        rest = __rest(props, ['overrides']);
      var HTMLAttrs = getHTMLAttributes(props);
      var showLabel = props.showLabel && props.size != 'large';
      HTMLAttrs.ariaProps['aria-label'] = HTMLAttrs.ariaProps['aria-label']
        ? HTMLAttrs.ariaProps['aria-label']
        : 'Progress bar';
      return React__default['default'].createElement(
        progressBar.ProgressBar,
        __assign({ ref: ref }, rest, {
          showLabel: showLabel,
          overrides: overrides ? baseui.mergeOverrides(overrides$j(props), overrides) : overrides$j(props),
        })
      );
    });

    var ProgressBar = View$o;

    var animationBgColor = 'var(--epods--skeleton-background-animation)';
    var animationStripeColor = 'var(--epods--skeleton-background-animation-stripe)';
    var animationGradient =
      'linear-gradient(135deg, ' +
      animationBgColor +
      ', ' +
      animationBgColor +
      ', ' +
      animationBgColor +
      ', ' +
      animationBgColor +
      ', ' +
      animationBgColor +
      ', ' +
      animationBgColor +
      ', ' +
      animationStripeColor +
      ', ' +
      animationBgColor +
      ', ' +
      animationBgColor +
      ', ' +
      animationBgColor +
      ', ' +
      animationBgColor +
      ', ' +
      animationBgColor +
      ')';
    var rootStyle$1 = function (_a) {
      var borderRadius = _a.borderRadius,
        animation = _a.animation,
        rows = _a.rows;
      var background = !!rows
        ? {}
        : animation
          ? { backgroundImage: animationGradient }
          : { backgroundImage: 'var(--epods--skeleton-background)' };
      return __assign(
        { borderRadius: borderRadius ? borderRadius : 'var(--epods--skeleton-border-radius)' },
        background
      );
    };
    var rowStyle = function (_a) {
      var borderRadius = _a.borderRadius,
        rowHeight = _a.rowHeight,
        animation = _a.animation;
      var background = animation
        ? { backgroundImage: animationGradient }
        : { backgroundImage: 'var(--epods--skeleton-background)' };
      return __assign(
        {
          height: rowHeight ? rowHeight : 'var(--epods--skeleton-row-height)',
          marginBottom: 'var(--epods--skeleton-margin-bottom)',
          borderRadius: borderRadius ? borderRadius : 'var(--epods--skeleton-border-radius)',
        },
        background
      );
    };

    var overrides$k = function (props) {
      return {
        Root: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, rootStyle$1(props));
          },
          props: {
            'data-epo': 'epo-skeleton',
            'aria-hidden': true,
          },
        },
        Row: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, rowStyle(props));
          },
          props: {
            'data-epo': 'epo-skeleton',
          },
        },
      };
    };

    var View$p = React__default['default'].forwardRef(function (props, ref) {
      var overrides = props.overrides,
        rest = __rest(props, ['overrides']);
      return React__default['default'].createElement(
        skeleton.Skeleton,
        __assign({}, rest, {
          ref: ref,
          overrides: overrides ? baseui.mergeOverrides(overrides$k(props), overrides) : overrides$k(props),
        })
      );
    });

    var Skeleton$1 = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$p, __assign({}, props, { ref: ref }));
    });

    var trackPathThemes = {
      success: 'var(--epods--color-bg-spinner-track-validated)',
      warning: 'var(--epods--color-bg-spinner-track-warning)',
      error: 'var(--epods--color-bg-spinner-track-error)',
      default: 'var(--epods--color-bg-spinner-track)',
    };
    var activePathThemes = {
      success: 'var(--epods--color-bg-spinner-validated)',
      warning: 'var(--epods--color-bg-spinner-warning)',
      error: 'var(--epods--color-bg-spinner-error)',
      default: 'var(--epods--color-bg-spinner)',
    };
    var presetSizes = {
      small: '24px',
      medium: '32px',
      large: '40px',
    };
    var presetBorderSizes = {
      small: '2px',
      medium: '4px',
      large: '6px',
    };

    var View$q = React__default['default'].forwardRef(function (_a, ref) {
      var _b = _a.size,
        size = _b === void 0 ? 'small' : _b,
        _c = _a.theme,
        theme = _c === void 0 ? 'default' : _c,
        customSize = _a.customSize,
        customWidth = _a.customWidth,
        customTrackColor = _a.customTrackColor,
        customActiveColor = _a.customActiveColor,
        rest = __rest(_a, ['size', 'theme', 'customSize', 'customWidth', 'customTrackColor', 'customActiveColor']);
      var SlideIn = styletronReact.styled(
        'span',
        __assign(
          __assign(
            {
              borderWidth: customWidth || presetBorderSizes[size],
              width: customSize || presetSizes[size],
              height: customSize || presetSizes[size],
              display: 'inline-block',
              borderStyle: 'solid',
            },
            borderColor(customTrackColor || trackPathThemes[theme])
          ),
          {
            borderRadius: '50%',
            borderLeftColor: customActiveColor || activePathThemes[theme],
            animationTimingFunction: 'linear',
            animationDuration: '1s',
            animationIterationCount: 'infinite',
            animationName: {
              from: {
                transform: 'rotate(0deg)',
              },
              to: {
                transform: 'rotate(360deg)',
              },
            },
          }
        )
      );
      return React__default['default'].createElement(SlideIn, __assign({}, rest, { ref: ref }, { theme: theme }));
    });

    var Spinner$1 = React__default['default'].forwardRef(function (_a, ref) {
      var props = __rest(_a, []);
      return React__default['default'].createElement(
        View$q,
        __assign(
          { ref: ref, 'aria-label': 'loading', 'data-epo': 'epo-spinner-' + version },
          { part: 'epo-spinner-' + version },
          props
        )
      );
    });

    var drawerCloseStyles = function (props) {
      /* TODO review the properties forwarding */
      var closeOffset = props.offset
        ? 'calc(var(--epods--drawer-close-spacing-top) + ' + props.offset + ')'
        : 'var(--epods--drawer-close-spacing-top)';
      return {
        cursor: 'pointer',
        position: 'absolute',
        right: 'var(--epods--drawer-close-spacing-right)',
        top: closeOffset,
        fill: 'var(--epods--color-text-primary) !important',
        ':focus': focusRing,
      };
    };
    var drawerBodyStyle = function (props, $theme) {
      return __assign(
        {
          color: 'var(--epods--drawer-text-color)',
          fontFamily: 'var(--epods--font-base)',
          paddingTop: 'var(--epods--drawer-base-spacing-top)',
          paddingLeft: '2px',
          paddingRight: '2px',
        },
        marginSize(
          props.offset || '0px',
          props.noLateralMargins ? '0' : 'var(--epods--drawer-base-spacing-right)',
          'var(--epods--drawer-base-spacing-bottom)',
          props.noLateralMargins ? '0' : 'var(--epods--drawer-base-spacing-left)'
        )
      );
    };
    var drawerTitlesText = function (heading) {
      return {
        fontSize: 'var(--epods--drawer-' + heading + '-size)',
        fontFamily: heading === 'h1' ? 'var(--epods--font-base-bold)' : 'var(--epods--font-base-semibold)',
        lineHeight: 'var(--epods--drawer-' + heading + '-height)',
        fontStyle: 'normal',
        letterSpacing: '0px',
        textAlign: 'left',
        marginBottom: '0px',
        marginTop: '0px',
      };
    };

    var overrides$l = function (props, theme, css) {
      var HTMLAttrs = getHTMLAttributes(props);
      return {
        Close: {
          component: function (_a) {
            var onClick = _a.onClick;
            return React__default['default'].createElement(CloseIconComponent, {
              onClick: onClick,
              style: __assign({ position: 'relative' }, drawerCloseStyles(props)),
            });
          },
        },
        DrawerBody: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, drawerBodyStyle(props));
          },
          props: {
            'data-epo': 'epo-drawer-' + version,
            part: 'epo-drawer-' + version,
          },
        },
        DrawerContainer: {
          style: function () {
            var _shadowMap = {
              left: 'var(--epods--box-shadow-forth-right)',
              right: 'var(--epods--box-shadow-forth-left)',
              top: 'var(--epods--box-shadow-forth-bottom)',
              bottom: 'var(--epods--box-shadow-forth-top)',
            };
            var _shadow = 'var(--epods--box-shadow-forth-left)';
            _shadow = props.anchor ? _shadowMap[props.anchor] : _shadow;
            return {
              boxShadow: _shadow,
              backgroundColor: 'var(--epods--color-bg)',
              zIndex: 'var(--epods--zindex-drawer)',
            };
          },
        },
        Root: {
          style: {
            zIndex: props.zIndex || 'var(--epods--zindex-modal-backdrop)',
          },
          props: __assign(
            __assign(
              __assign(
                {
                  'data-epo': 'epo-drawer-' + version,
                  part: 'epo-drawer-' + version,
                  id: props.id,
                  className: props.className,
                },
                HTMLAttrs.ariaProps
              ),
              HTMLAttrs.dataProps
            ),
            getBaseCustomProps(props)
          ),
        },
      };
    };

    var View$r = React__default['default'].forwardRef(function (props, ref) {
      var maintitle = props.maintitle,
        subtitle = props.subtitle,
        overrides = props.overrides,
        rest = __rest(props, ['maintitle', 'subtitle', 'overrides']);
      var _a = __read(useStyletron(), 2),
        css = _a[0],
        theme = _a[1];
      return React__default['default'].createElement(
        drawer.Drawer,
        __assign({}, rest, {
          ref: ref,
          overrides: overrides ? baseui.mergeOverrides(overrides$l(props), overrides) : overrides$l(props),
        }),
        maintitle && React__default['default'].createElement(DrawerTitleView, null, maintitle),
        subtitle && React__default['default'].createElement(DrawerSubtitleView, null, subtitle),
        props.children
      );
    });
    var DrawerTitleView = baseui.styled('h1', function () {
      return drawerTitlesText('h1');
    });
    var DrawerSubtitleView = baseui.styled('h2', function () {
      return drawerTitlesText('h2');
    });

    var Drawer = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$r, __assign({}, props, { ref: ref }));
    });
    var DrawerTitle = function (props) {
      return React__default['default'].createElement(DrawerTitleView, __assign({}, props));
    };
    var DrawerSubtitle = function (props) {
      return React__default['default'].createElement(DrawerSubtitleView, __assign({}, props));
    };

    var notificationColor = function (kind, $theme) {
      if (kind === 'positive') {
        return __assign(
          __assign(
            {
              backgroundColor: $theme.notification.notificationPositiveBackground,
              '--epods--color-bg': $theme.notification.notificationPositiveBackground,
            },
            borderColor($theme.notification.borderColorPositive)
          ),
          { color: $theme.notificationPositiveText }
        );
      } else if (kind === 'warning') {
        return __assign(
          __assign(
            {
              backgroundColor: $theme.notification.notificationWarningBackground,
              '--epods--color-bg': $theme.notification.notificationWarningBackground,
            },
            borderColor($theme.notification.borderColorWarning)
          ),
          { color: $theme.notificationWarningText }
        );
      } else if (kind === 'negative') {
        return __assign(
          __assign(
            {
              backgroundColor: $theme.notification.notificationNegativeBackground,
              '--epods--color-bg': $theme.notification.notificationNegativeBackground,
            },
            borderColor($theme.notification.borderColorNegative)
          ),
          { color: $theme.notificationNegativeText }
        );
      } else if (kind === 'info') {
        return __assign(
          __assign(
            {
              backgroundColor: $theme.notification.notificationInfoBackground,
              '--epods--color-bg': $theme.notification.notificationInfoBackground,
            },
            borderColor($theme.notification.borderColorInfo)
          ),
          { color: $theme.notificationInfoText }
        );
      } else {
        return __assign(
          __assign(
            {
              backgroundColor: $theme.notification.notificationNeutralBackground,
              '--epods--color-bg': $theme.notification.notificationNeutralBackground,
            },
            borderColor($theme.notification.borderColorNeutral)
          ),
          { color: $theme.notificationNeutralText }
        );
      }
    };
    var notificationBaseStyle = function (kind, $theme) {
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                __assign(
                  __assign(
                    {
                      width: 'fit-content',
                      maxWidth: '375px',
                      fontFamily: 'var(--epods--font-base-semibold)',
                      fontSize: 'var(--epods--font-size-p)',
                      lineHeight: 'var(--epods--feedback-static-text-line-height)',
                      zIndex: 'var(--epods--zindex-notification)',
                    },
                    borderWidth('var(--epods--border-width)')
                  ),
                  { borderStyle: 'solid' }
                ),
                borderRadius('var(--epods--space-inset-xs)')
              ),
              {
                //TODO: change rgba colors for color palette variables
                boxShadow: 'var(--epods--box-shadow-fifth-bottom)',
              }
            ),
            paddingSize(
              $theme.notification.notificationBodyPaddingTopBottom,
              $theme.notification.notificationBodyPaddingRight,
              $theme.notification.notificationBodyPaddingTopBottom,
              $theme.notification.notificationBodyPaddingLeft
            )
          ),
          notificationColor(kind, $theme)
        ),
        {
          //TODO: Update media queries and use the corresponding breakpoint css-variable
          '@media screen and (min-width: $epo-desktop-2017-xxl)': {
            // TODO: not working $theme.mediaQuery.large
            maxWidth: '400px',
          },
        }
      );
    };
    var notificationTextStyle = {
      color: 'var(--epods--color-text-primary)',
    };
    var notificationActionStyle = {
      marginTop: 'var(--epods--notification-action-margin-top)',
      display: 'flex',
      alignItems: 'center',
    };
    var notificationExternalLinkStyle = {
      marginRight: 'var(--epods--notification-action-margin-between) !important',
    };

    var overrides$m = function (props) {
      var HTMLAttrs = getHTMLAttributes(props);
      var kindNotification = props.theme;
      return {
        Body: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, notificationBaseStyle(kindNotification, $theme));
          },
          props: __assign(
            __assign(
              __assign(
                __assign(
                  {
                    'data-epo': 'epo-notification-' + version,
                    part: 'epo-notification-' + version,
                    className: props.className,
                  },
                  HTMLAttrs.dataProps
                ),
                HTMLAttrs.ariaProps
              ),
              getBaseCustomProps(props)
            ),
            { id: props.id }
          ),
        },
        InnerContainer: {
          style: function () {
            return {
              width: 'calc(100% - 22px)',
            };
          },
        },
        CloseIcon: {
          component: function (restProps) {
            return React__default['default'].createElement(CloseButtonComponent, __assign({}, restProps));
          },
        },
      };
    };

    var View$s = React__default['default'].forwardRef(function (props, ref) {
      var _a = __read(useStyletron(), 1),
        css = _a[0];
      var overrides = props.overrides,
        rest = __rest(props, ['overrides']);
      var limit = 200;
      var textToShow = props.text;
      if (typeof props.text == 'string') {
        if (props.text.length > limit) {
          textToShow = props.text.substring(0, limit) + '...';
        }
      }
      return React__default['default'].createElement(
        toast.Toast,
        __assign({ ref: ref }, rest, {
          kind: undefined,
          overrides: overrides ? baseui.mergeOverrides(overrides$m(rest), overrides) : overrides$m(rest),
        }),
        props.title &&
          React__default['default'].createElement(
            'div',
            null,
            React__default['default'].createElement(
              'h4',
              { className: css({ marginTop: 'var(--epods--space-inset-s)' }) },
              props.title
            )
          ),
        React__default['default'].createElement('span', { style: notificationTextStyle }, textToShow),
        props.children,
        props.externalLink || props.link
          ? React__default['default'].createElement(
              'div',
              { style: notificationActionStyle },
              props.externalLink &&
                (props.displayMode === 2 && props.allowed === false
                  ? null
                  : React__default['default'].createElement(
                      Button,
                      {
                        className: css(props.link ? notificationExternalLinkStyle : undefined),
                        theme: 'tertiary',
                        onClick: props.externalLink.action ? props.externalLink.action : undefined,
                        disabled: props.allowed === false,
                      },
                      props.externalLink.text
                    )),
              props.link &&
                (props.displayMode === 2 && props.allowed === false
                  ? null
                  : React__default['default'].createElement(
                      Link$1,
                      {
                        href: props.link.url ? props.link.url : undefined,
                        onClick: props.link.action ? props.link.action : undefined,
                        disabled: props.allowed === false,
                        tabIndex: 0,
                      },
                      props.link.text
                    ))
            )
          : null
      );
    });
    var NotificationFooter = styled('div', function (_a) {
      var $theme = _a.$theme;
      return {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'var(--epods--space-inset-m)',
        width: '100%',
      };
    });

    var Notification = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$s, __assign({}, props, { ref: ref }));
    });

    var ModalSizes = {
      large: 'var(--epods--dialog-large-size)',
      default: 'var(--epods--dialog-default-size)',
      compact: 'var(--epods--dialog-compact-size)',
      mini: 'var(--epods--dialog-mini-size)',
    };
    var PaddingSizes = {
      large: {
        top: 'var(--epods--dialog-large-top-padding)',
        right: 'var(--epods--dialog-large-right-padding)',
        bottom: 'var(--epods--dialog-large-bottom-padding)',
        left: 'var(--epods--dialog-large-left-padding)',
      },
      default: {
        top: 'var(--epods--dialog-default-top-padding)',
        right: 'var(--epods--dialog-default-right-padding)',
        bottom: 'var(--epods--dialog-default-bottom-padding)',
        left: 'var(--epods--dialog-default-left-padding)',
      },
      compact: {
        top: 'var(--epods--dialog-compact-top-padding)',
        right: 'var(--epods--dialog-compact-right-padding)',
        bottom: 'var(--epods--dialog-compact-bottom-padding)',
        left: 'var(--epods--dialog-compact-left-padding)',
      },
      mini: {
        top: 'var(--epods--dialog-mini-top-padding)',
        right: 'var(--epods--dialog-mini-right-padding)',
        bottom: 'var(--epods--dialog-mini-bottom-padding)',
        left: 'var(--epods--dialog-mini-left-padding)',
      },
    };
    var dialogRootStyles = function () {
      return {
        color: 'var(--epods--color-text-primary)',
        fontSize: 'var(--epods--font-size-p)',
        fontHeight: 'var(--epods--line-height-p)',
        fontFamily: 'var(--epods--font-base)',
        zIndex: 'var(--epods--zindex-dialog)',
      };
    };
    var dialogDialogStyles = function (props) {
      var _a = props.size,
        size = _a === void 0 ? 'default' : _a;
      var isPresetDialogSize = ['large', 'default', 'compact', 'mini'].includes(size);
      var width = isPresetDialogSize ? ModalSizes[size] : size;
      var topPadding = isPresetDialogSize ? PaddingSizes[size].top : size;
      var rightPadding = isPresetDialogSize ? PaddingSizes[size].right : size;
      var bottomPadding = isPresetDialogSize ? PaddingSizes[size].bottom : size;
      var leftPadding = isPresetDialogSize ? PaddingSizes[size].left : size;
      return __assign(
        __assign(
          __assign(
            {
              position: 'relative',
              boxShadow: 'var(--epods--box-shadow-fifth-bottom)',
              zIndex: 'var(--epods--zindex-dialog)',
            },
            paddingSize(topPadding, rightPadding, bottomPadding, leftPadding)
          ),
          dialogDialogColor(props.kind)
        ),
        { width: width }
      );
    };
    // TODO change background color to var(--epods--color-grey-950) with color opacity (needed alignment with UX team)
    var dialogBackdropStyles = {
      backgroundColor: 'rgba(69, 90, 100, 0.15)',
      zIndex: 'var(--epods--zindex-modal-backdrop)',
    };
    var dialogHeaderTextStyles = function (props) {
      var withEllipsis = props.headerEllipsis
        ? {
            textOverflow: 'ellipsis',
            width: '100%',
            overflow: 'hidden',
            wordBreak: 'break-all',
            whiteSpace: 'pre',
          }
        : {};
      return __assign(
        {
          fontSize: 'var(--epods--font-size-h5)',
          lineHeight: 'var(--epods--line-height-h5)',
          fontFamily: 'var(--epods--font-base-semibold)',
          //paddingRight: '45px',
          flexGrow: 1,
          color: 'var(--epods--color-text-primary)',
        },
        withEllipsis
      );
    };
    var dialogHeaderIconStyles = function () {
      return {
        marginRight: 'var(--epods--dialog-header-icon-margin)',
        height: 'var(--epods--dialog-header-icon-size)',
      };
    };
    var dialogCloseIconStyle = function (size) {
      if (size === void 0) {
        size = 'default';
      }
      var isPresetDialogSize = ['large', 'default', 'compact', 'mini'].includes(size);
      var topPadding = isPresetDialogSize ? PaddingSizes[size].top : size;
      var rightPadding = isPresetDialogSize ? PaddingSizes[size].right : size;
      return {
        cursor: 'pointer',
        position: 'absolute',
        top: 'var(--epods--dialog-header-closeicon-top)',
        right: rightPadding,
      };
    };
    var dialogDialogColor = function (kind) {
      var borderSetup = __assign(
        __assign(__assign({}, borderRadius('var(--epods--border-radius)')), borderStyle('solid')),
        borderWidth('1px')
      );
      var commonSetup = {
        color: 'var(--epods--color-text-primary)',
        fontFamily: 'var(--epods--font-base-semibold)',
      };
      if (kind === 'positive' || kind === 'success') {
        return __assign(
          __assign(
            __assign(
              {
                backgroundColor: 'var(--epods--color-signal-success-bg)',
                '--epods--color-bg': 'var(--epods--color-signal-success-bg)',
              },
              borderSetup
            ),
            borderColor('var(--epods--color-signal-success-border)')
          ),
          commonSetup
        );
      } else if (kind === 'warning') {
        return __assign(
          __assign(
            __assign(
              {
                backgroundColor: 'var(--epods--color-signal-warning-bg)',
                '--epods--color-bg': 'var(--epods--color-signal-warning-bg)',
              },
              borderSetup
            ),
            borderColor('var(--epods--color-signal-warning-border)')
          ),
          commonSetup
        );
      } else if (kind === 'negative' || kind === 'error') {
        return __assign(
          __assign(
            __assign(
              {
                backgroundColor: 'var(--epods--color-signal-error-bg)',
                '--epods--color-bg': 'var(--epods--color-signal-error-bg)',
              },
              borderSetup
            ),
            borderColor('var(--epods--color-signal-error-border)')
          ),
          commonSetup
        );
      } else if (kind === 'info') {
        return __assign(
          __assign(
            __assign(
              {
                backgroundColor: 'var(--epods--color-signal-info-bg)',
                '--epods--color-bg': 'var(--epods--color-signal-info-bg)',
              },
              borderSetup
            ),
            borderColor('var(--epods--color-signal-info-border)')
          ),
          commonSetup
        );
      } else {
        return __assign(
          __assign(
            __assign(
              {
                backgroundColor: 'var(--epods--color-bg-fifth-elevation)',
                '--epods--color-bg': 'var(--epods--color-bg-fifth-elevation)',
              },
              borderSetup
            ),
            borderColor('var(--epods--color-border)')
          ),
          commonSetup
        );
      }
    };

    var overrides$n = function (props) {
      var HTMLAttrs = getHTMLAttributes(props);
      return {
        Root: {
          style: function () {
            return __assign({}, dialogRootStyles());
          },
          props: {
            id: props.id,
            className: props.className,
            'data-epo': 'epo-dialog-' + version,
            part: 'epo-dialog-' + version,
          },
        },
        Dialog: {
          style: function () {
            return dialogDialogStyles(props);
          },
          props: __assign(__assign(__assign({}, getBaseCustomProps(props)), HTMLAttrs.dataProps), HTMLAttrs.ariaProps),
        },
        DialogContainer: {
          style: __assign({}, dialogBackdropStyles),
        },
        Close: {
          props: {},
          component: function (_a) {
            var onClick = _a.onClick;
            return !props.hideHeader
              ? React__default['default'].createElement(CloseIconComponent, {
                  onClick: onClick,
                  style: dialogCloseIconStyle(props.size),
                })
              : null;
          },
        },
      };
    };

    var View$t = React__default['default'].forwardRef(function (props, ref) {
      var _a = props.kind,
        kind = _a === void 0 ? 'neutral' : _a,
        _b = props.icon,
        icon = _b === void 0 ? 'chat' : _b,
        unstable_ModalBackdropScroll = props.unstable_ModalBackdropScroll,
        overrides = props.overrides,
        size = props.size,
        layout = props.layout,
        rest = __rest(props, ['kind', 'icon', 'unstable_ModalBackdropScroll', 'overrides', 'size', 'layout']);
      var _c = __read(useStyletron(), 1),
        css = _c[0];
      var iconColor = {
        info: 'var(--epods--color-signal-info-icon)',
        positive: 'var(--epods--color-signal-success-icon)',
        warning: 'var(--epods--color-signal-warning-icon)',
        negative: 'var(--epods--color-signal-error-icon)',
        neutral: 'var(--epods--color-text-brand-blue)',
      };
      var _icon = {
        negative: 'error',
        error: 'error',
        positive: 'check_circle',
        success: 'check_circle',
        warning: 'warning',
        info: 'info',
        neutral: 'chat_bubble',
        default: 'chat_bubble',
      };
      /* const __icon: any = {
            error: <Error color={iconColor[kind]} size={'var(--epods--dialog-header-icon-size)'} />,
            positive: <CheckCircle color={iconColor[kind]} size={'var(--epods--dialog-header-icon-size)'} />,
            warning: <Warning color={iconColor[kind]} size={'var(--epods--dialog-header-icon-size)'} />,
            info: <Info color={iconColor[kind]} size={'var(--epods--dialog-header-icon-size)'} />,
            neutral: <Chat color={iconColor[kind]} size={'var(--epods--dialog-header-icon-size)'} />
        } */
      var myRef = React__default['default'].useRef();
      var DialogComponent = function () {
        return React__default['default'].createElement(
          'div',
          null,
          React__default['default'].createElement(
            modal.Modal,
            __assign({}, rest, {
              size: layout,
              ref: ref,
              overrides: overrides ? baseui.mergeOverrides(overrides$n(props), overrides) : overrides$n(props),
              unstable_ModalBackdropScroll: true,
              mountNode: myRef.current,
            }),
            !props.hideHeader &&
              React__default['default'].createElement(
                DialogHeader,
                null,
                props.icon &&
                  React__default['default'].createElement(
                    'div',
                    { className: css(dialogHeaderIconStyles()) },
                    typeof icon == 'string'
                      ? React__default['default'].createElement(MIcon, {
                          icon: _icon[kind],
                          size: 'var(--epods--dialog-header-icon-size)',
                          color: iconColor[kind],
                        })
                      : icon
                  ),
                React__default['default'].createElement(
                  'div',
                  { className: css(dialogHeaderTextStyles(props)) },
                  props.header
                )
              ),
            props.children
          )
        );
      };
      return React__default['default'].createElement(
        React__default['default'].Fragment,
        null,
        React__default['default'].createElement(DialogComponent, null),
        React__default['default'].createElement('span', { ref: myRef })
      );
    });
    var DialogHeader = styled('div', function (_a) {
      var $theme = _a.$theme;
      return {
        display: 'flex',
        alignItems: 'center',
        marginBottom: 'var(--epods--dialog-header-margin)',
      };
    });
    var DialogFooter = styled('div', function (_a) {
      var $theme = _a.$theme;
      return {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginTop: 'var(--epods--dialog-footer-margin)',
        width: '100%',
      };
    });

    var Dialog = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$t, __assign({}, props, { ref: ref }));
    });

    var snackbarBaseStyles = {
      display: 'inline-flex',
      maxWidth: '100%',
    };
    var snackbarBaseStylesInline = {
      display: 'block',
      width: '100%',
    };
    var snackbarColor = function (kind, $theme) {
      if (kind === 'positive') {
        return __assign(
          __assign(
            __assign(
              {
                color: $theme.feedback.toastPositiveBackground,
                backgroundColor: $theme.colors.toastPositiveBackground,
              },
              borderWidth('var(--epods--border-width)')
            ),
            { '--epods--color-bg': $theme.colors.toastPositiveBackground, borderStyle: 'solid' }
          ),
          borderColor($theme.feedback.borderColorPositive)
        );
      } else if (kind === 'warning') {
        return __assign(
          __assign(
            __assign(
              { color: $theme.feedback.toastWarningBackground, backgroundColor: $theme.colors.toastWarningBackground },
              borderWidth('var(--epods--border-width)')
            ),
            { '--epods--color-bg': $theme.colors.toastWarningBackground, borderStyle: 'solid' }
          ),
          borderColor($theme.feedback.borderColorWarning)
        );
      } else if (kind === 'negative') {
        return __assign(
          __assign(
            {
              color: $theme.feedback.toastNegativeBackground,
              backgroundColor: $theme.colors.toastNegativeBackground,
              '--epods--color-bg': $theme.colors.toastNegativeBackground,
              borderStyle: 'solid',
            },
            borderWidth('var(--epods--border-width)')
          ),
          borderColor($theme.feedback.borderColorNegative)
        );
      } else {
        return __assign(
          __assign(
            __assign(
              { color: $theme.feedback.toastInfoBackground, backgroundColor: $theme.colors.toastInfoBackground },
              borderWidth('var(--epods--border-width)')
            ),
            { '--epods--color-bg': $theme.colors.toastInfoBackground, borderStyle: 'solid' }
          ),
          borderColor($theme.feedback.borderColorInfo)
        );
      }
    };
    var snackbarBaseStyle = function (kind, $theme, displayBlock) {
      return __assign(
        __assign(
          __assign(
            __assign(
              __assign(
                {
                  //width: 'fit-content',
                  maxWidth: '100%',
                  height: 'auto',
                  flex: '1',
                },
                borderRadius('var(--epods--space-inset-xs)')
              ),
              {
                //TODO: Change rgba color for color palette variables
                boxShadow: displayBlock ? 'none' : 'var(--epods--box-shadow-fifth-bottom)',
                alignItems: 'center',
                fontFamily: 'var(--epods--font-base)',
                fontSize: 'var(--epods--feedback-text-font-size)',
                lineHeight: 'var(--epods--feedback-static-text-line-height)',
                verticalAlign: 'center',
                zIndex: 'var(--epods--zindex-feedback)',
              }
            ),
            marginSize('0', '0', '0', '0')
          ),
          paddingSize(
            $theme.feedback.feedbackBodyPaddingTopBottom,
            $theme.feedback.feedbackBodyPaddingRightLeft,
            $theme.feedback.feedbackBodyPaddingTopBottom,
            $theme.feedback.feedbackBodyPaddingRightLeft
          )
        ),
        snackbarColor(kind, $theme)
      );
    };
    var snackbarTitleStyle = {
      fontFamily: 'var(--epods--font-base-semibold)',
      fontSize: 'var(--epods--feedback-text-font-size)',
      color: 'var(--epods--color-text-primary)',
      marginRight: 'var(--epods--feedback-title-margin)',
      lineHeight: 'var(--epods--feedback-static-text-line-height)',
    };
    var snackbarIconStyle = {
      flexShrink: 0,
      paddingRight: 'var(--epods--feedback-icon-padding-right)',
      color: 'var(--epods--color-text-primary)',
      display: 'flex',
      alighItems: 'center',
    };
    var staticBodyContentStyle = {
      flexShrink: 0,
      color: 'var(--epods--color-text-primary)',
    };
    var fluidBodyContentStyle = {
      flex: 1,
      fontFamily: 'var(--epods--font-base)',
      fontSize: 'var(--epods--feedback-text-font-size)',
      color: 'var(--epods--color-text-primary)',
      lineHeight: 'var(--epods--feedback-text-line-height)',
      overflow: 'hidden',
    };
    var fluidBodyStyle = {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      color: 'var(--epods--color-text-primary)',
    };
    var snackbarBodyStyle = {
      display: 'flex',
      alignItems: 'center',
      color: 'var(--epods--color-text-primary)',
    };
    var snackbarLinkStyle = {
      color: 'var(--epods--color-signal-info-icon)',
      paddingLeft: 'var(--epods--feedback-link-padding)',
      paddingRight: 'var(--epods--feedback-link-padding)',
      flexShrink: 0,
    };
    var snackbarCloseStyle = {
      cursor: 'pointer',
    };

    var overrides$o = function (props) {
      var HTMLAttrs = getHTMLAttributes(props);
      return {
        Body: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign(__assign({}, snackbarBaseStyle(props.kind, $theme, props.displayBlock)), { width: '100%' });
          },
          props: __assign(
            __assign(
              __assign(
                __assign(
                  { 'data-epo': 'epo-feedback-' + version, part: 'epo-feedback-' + version },
                  HTMLAttrs.dataProps
                ),
                HTMLAttrs.ariaProps
              ),
              getBaseCustomProps(props)
            ),
            { role: 'alert', id: props.id }
          ),
        },
        CloseIcon: {
          style: snackbarCloseStyle,
          component: function (restProps) {
            return React__default['default'].createElement(CloseButtonComponent, __assign({}, restProps));
          },
        },
        InnerContainer: {
          style: function () {
            return {
              overflow: 'hidden',
            };
          },
        },
      };
    };

    var View$u = React__default['default'].forwardRef(function (props, ref) {
      var _a, _b, _c, _d;
      var _e = props.kind,
        kind = _e === void 0 ? 'info' : _e,
        displayTitleOnTooltip = props.displayTitleOnTooltip,
        overrides = props.overrides,
        rest = __rest(props, ['kind', 'displayTitleOnTooltip', 'overrides']);
      var _f = __read(baseui.useStyletron(), 1),
        css = _f[0];
      var kindIcon = 'info';
      var colorIcon = 'var(--epods--color-signal-info-icon)';
      if (kind === 'positive') {
        kindIcon = 'check';
        colorIcon = 'var(--epods--color-signal-success-icon)';
      }
      if (kind === 'warning') {
        kindIcon = kind;
        colorIcon = 'var(--epods--color-signal-warning-icon)';
      }
      if (kind === 'negative') {
        kindIcon = 'error';
        colorIcon = 'var(--epods--color-signal-error-icon)';
      }
      var automaticTitles = {
        info: 'Information',
        positive: 'Success',
        warning: 'Warning',
        negative: 'Error',
      };
      var title = !props.displayTitleOnTooltip ? props.title || automaticTitles[kind] + ':' : '';
      var contentLength =
        (title ? title.length : 0) +
        props.text.length +
        (props.link
          ? (_b = (_a = props.link) === null || _a === void 0 ? void 0 : _a.text) === null || _b === void 0
            ? void 0
            : _b.length
          : 0);
      var limit =
        150 -
        (title ? title.length : 0) -
        (props.link
          ? (_d = (_c = props.link) === null || _c === void 0 ? void 0 : _c.text) === null || _d === void 0
            ? void 0
            : _d.length
          : 0);
      var textToShow = props.text;
      if (contentLength > 150) {
        textToShow = props.text.substring(0, limit) + '...';
      }
      var _overrides = overrides ? baseui.mergeOverrides(overrides$o(props), overrides) : overrides$o(props);
      return React__default['default'].createElement(
        'span',
        { className: css(props.displayBlock ? snackbarBaseStylesInline : snackbarBaseStyles) },
        React__default['default'].createElement(
          'div',
          { className: props.className },
          React__default['default'].createElement(
            toast.Toast,
            __assign({ ref: ref }, rest, { overrides: _overrides }),
            React__default['default'].createElement(
              'div',
              { className: css(snackbarBodyStyle) },
              React__default['default'].createElement(
                'div',
                {
                  className: css(
                    props.noEllipsis
                      ? __assign(__assign({}, snackbarIconStyle), { alignSelf: 'baseline' })
                      : snackbarIconStyle
                  ),
                },
                !props.hideIcon &&
                  props.displayTitleOnTooltip &&
                  React__default['default'].createElement(
                    StatefulTooltip$1,
                    { placement: 'bottom', ignoreBoundary: true, content: props.title || automaticTitles[kind] },
                    React__default['default'].createElement(MIcon, {
                      tabindex: '0',
                      icon: kindIcon,
                      color: colorIcon,
                      size: '24px',
                    })
                  ),
                !props.hideIcon &&
                  !props.displayTitleOnTooltip &&
                  React__default['default'].createElement(MIcon, {
                    icon: kindIcon,
                    color: colorIcon,
                    size: '24px',
                    'aria-hidden': 'true',
                  })
              ),
              React__default['default'].createElement(
                'div',
                { className: css(fluidBodyContentStyle) },
                React__default['default'].createElement(
                  'div',
                  { className: css(props.noEllipsis ? {} : fluidBodyStyle) },
                  !props.displayTitleOnTooltip &&
                    React__default['default'].createElement('span', { className: css(snackbarTitleStyle) }, title),
                  textToShow
                )
              ),
              React__default['default'].createElement(
                'div',
                { className: css(staticBodyContentStyle) },
                React__default['default'].createElement(
                  'div',
                  { className: css(snackbarLinkStyle) },
                  props.link &&
                    props.link.url &&
                    React__default['default'].createElement(Link$1, { href: props.link.url }, props.link.text),
                  props.link &&
                    props.link.action &&
                    React__default['default'].createElement(Link$1, { onClick: props.link.action }, props.link.text)
                )
              ),
              props.children
            )
          )
        )
      );
    });

    var Feedback$1 = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$u, __assign({}, props, { ref: ref }));
    });

    var BreadcrumbsStylesListItems = function (theme) {
      return {
        fontSize: theme.breadcrumbs.baseFontSize,
        color: theme.colors.breadcrumbsText,
        lineHeight: theme.breadcrumbs.baseFontHeight,
        display: 'flex',
        alignItems: 'center',
      };
    };
    var BreadcrumbsStylesList = function (theme) {
      return {
        display: 'flex',
        alignItems: 'center',
        flex: '0 1 auto',
        minWidth: '0',
        flexWrap: 'wrap',
      };
    };
    var breadcrumbsBaseStyle = function (theme) {
      return __assign(__assign({}, marginSize('0', '0', '0', '0')), {
        display: 'flex',
        fontFamily: theme.breadcrumbs.baseFont,
        border: 'none',
        listStyleType: 'none',
        lineHeight: theme.breadcrumbs.baseFontHeight,
        alignItems: 'last baseline',
        color: theme.colors.breadcrumbsText,
        flex: '0 1 auto',
        minWidth: '0',
      });
    };
    var breadcrumbsSeparatorStyle = function (theme) {
      return {
        color: theme.breadcrumbs.separatorColor,
        marginLeft: theme.breadcrumbs.separatorMargin,
        marginRight: theme.breadcrumbs.separatorMargin,
      };
    };
    var breadcrumbsHomeIconStyle = function (theme) {
      return {
        fontSize: '18px',
        color: theme.colors.blueGrey500 + ' !important',
      };
    };

    var overrides$p = function (props) {
      var collapse = props.collapse,
        rest = __rest(props, ['collapse']);
      return {
        ListItem: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, BreadcrumbsStylesListItems($theme));
          },
        },
        List: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, BreadcrumbsStylesList());
          },
        },
        Root: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, breadcrumbsBaseStyle($theme));
          },
          props: __assign(__assign(__assign({}, rest), getBaseCustomProps(props)), {
            'data-epo': 'epo-breadcrumbs-' + version,
            part: 'epo-breadcrumbs-' + version,
          }),
        },
        Separator: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, breadcrumbsSeparatorStyle($theme));
          },
        },
        Icon: {
          props: {
            overrides: {
              Svg: {
                props: {
                  title: undefined,
                  'aria-hidden': true,
                },
                style: function (_a) {
                  var $theme = _a.$theme;
                  return {
                    verticalAlign: 'text-top',
                  };
                },
              },
            },
          },
        },
      };
    };

    var View$v = React__default['default'].forwardRef(function (props, ref) {
      var overrides = props.overrides,
        rest = __rest(props, ['overrides']);
      return React__default['default'].createElement(
        breadcrumbs.Breadcrumbs,
        __assign(
          {
            ref: ref,
            overrides: overrides ? baseui.mergeOverrides(overrides$p(props), overrides) : overrides$p(props),
          },
          rest
        )
      );
    });

    var Breadcrumbs$1 = React__default['default'].forwardRef(function (props, ref) {
      var _a;
      var initialJsonItems = props.items,
        _b = props.children,
        children = _b === void 0 ? [] : _b,
        _c = props.uncollapsedItems,
        uncollapsedItems = _c === void 0 ? 2 : _c,
        rest = __rest(props, ['items', 'children', 'uncollapsedItems']);
      var _d = __read(React.useState([]), 2),
        displayedItems = _d[0],
        updateDisplayedItems = _d[1];
      var _e = __read(useStyletron(), 2),
        css = _e[0],
        theme = _e[1];
      var onClickExpand = function () {
        if (items) {
          updateDisplayedItems(items);
        }
      };
      var items =
        initialJsonItems ||
        React__default['default'].useMemo(
          function () {
            return React__default['default'].Children.map(children, function (_a) {
              var _b = _a.props,
                props = _b === void 0 ? {} : _b;
              return __assign(__assign({}, props), { label: props.children });
            });
          },
          [children]
        );
      var itemsBeforeEllipsis = React__default['default'].useMemo(
        function () {
          var _a, _b, _c, _d;
          return uncollapsedItems > (((_a = items) === null || _a === void 0 ? void 0 : _a.length) || 0) / 2
            ? ((_b = items) === null || _b === void 0
                ? void 0
                : _b.slice(0, (((_c = items) === null || _c === void 0 ? void 0 : _c.length) - 1) / 2)) || []
            : ((_d = items) === null || _d === void 0 ? void 0 : _d.slice(0, uncollapsedItems)) || [];
        },
        [items, uncollapsedItems]
      );
      var itemsAfterEllipsis = React__default['default'].useMemo(
        function () {
          var _a, _b, _c, _d;
          return uncollapsedItems > (((_a = items) === null || _a === void 0 ? void 0 : _a.length) || 0) / 2
            ? ((_b = items) === null || _b === void 0
                ? void 0
                : _b.slice((((_c = items) === null || _c === void 0 ? void 0 : _c.length) - 1) / 2)) || []
            : ((_d = items) === null || _d === void 0 ? void 0 : _d.slice(items.length - uncollapsedItems)) || [];
        },
        [items, uncollapsedItems]
      );
      React.useEffect(
        function () {
          var newItems = props.collapse
            ? __spread(itemsBeforeEllipsis, [{ ellipsis: true }], itemsAfterEllipsis)
            : items;
          updateDisplayedItems(newItems);
        },
        [props.collapse, items, itemsBeforeEllipsis, itemsAfterEllipsis]
      );
      return React__default['default'].createElement(
        View$v,
        __assign({}, rest, { ref: ref }),
        (_a = displayedItems) === null || _a === void 0
          ? void 0
          : _a.map(function (item, index) {
              var home = item.home,
                itemRest = __rest(item, ['home']);
              var key = item.label + '_' + index;
              if (item.ellipsis) {
                return React__default['default'].createElement(
                  Link$1,
                  { key: key, as: 'button', onClick: onClickExpand },
                  '...'
                );
              }
              if (item.home || item.iconBefore === 'home') {
                return React__default['default'].createElement(
                  Tooltip,
                  { content: 'Homepage', placement: 'bottomLeft' },
                  React__default['default'].createElement(
                    Link$1,
                    __assign({}, itemRest, {
                      key: key,
                      iconBefore: 'home',
                      className: css(breadcrumbsHomeIconStyle(theme)),
                      'aria-label': 'Homepage',
                    })
                  )
                );
              }
              if (displayedItems && index === displayedItems.length) {
                return React__default['default'].createElement('span', { key: key }, item.label);
              }
              if (item.href) {
                return React__default['default'].createElement(
                  Link$1,
                  __assign({ key: key, iconBefore: item.icon }, item),
                  item.label
                );
              }
              return React__default['default'].createElement('span', { key: key }, item.label);
            })
      );
    });

    var NestedList = menu.NestedMenus;

    var tabBaseStyles = {
      ':focus': focusRing,
    };

    //TODO: remove/refactor this component tab-motion render issue without tabs */
    var View$w = React__default['default'].forwardRef(function (props, ref) {
      var children = props.children,
        rest = __rest(props, ['children']);
      return React__default['default'].createElement(
        tabsMotion.Tab,
        __assign({}, rest, {
          // ref={ref}  // TODO : not accepted review on the next version
          overrides: {
            Tab: {
              style: function (_a) {
                var args = __rest(_a, []);
                return __assign(__assign({}, tabBaseStyles), { backgroundColor: 'red !important' });
              },
              // TODO: not working in the current BaseWeb version
              // once it is done remove styles.scss
              component: FunctionalRenderedLink,
            },
          },
        }),
        props.allowed ? children : null
      );
    });

    var EpoTab = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$w, __assign({}, props, { ref: ref }));
    });
    var Tab$1 = EpoTab;

    var tabWrapperStyles = function (props) {
      return {
        position: 'relative',
        marginLeft: props.arrows ? '1px' : '',
      };
    };
    var tabRootStyles = function (reverse, orientation) {
      return {
        flexDirection: reverse ? (orientation === 'horizontal' ? 'column-reverse' : 'row-reverse') : 'inherit',
        display: !reverse && orientation !== 'vertical' ? 'block' : 'flex',
        fontFamily: 'var(--epods--font-base)',
        fontSize: 'var(--epods--font-size-p)',
      };
    };
    var tabHighlightStyles = function (props) {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      var bRadius = 'var(--epods--border-radius) 0 0 var(--epods--border-radius)';
      if (((_a = props) === null || _a === void 0 ? void 0 : _a.orientation) === 'vertical' && props.reverse) {
        bRadius = '0 var(--epods--border-radius) var(--epods--border-radius) 0';
      }
      if (((_b = props) === null || _b === void 0 ? void 0 : _b.orientation) !== 'vertical' && !props.reverse) {
        bRadius = 'var(--epods--border-radius) var(--epods--border-radius) 0 0';
      }
      if (((_c = props) === null || _c === void 0 ? void 0 : _c.orientation) !== 'vertical' && props.reverse) {
        bRadius = '0 0 var(--epods--border-radius) var(--epods--border-radius)';
      }
      return {
        backgroundColor: 'transparent',
        transitionDuration: '0 !important',
        position: 'absolute',
        left: props.reverse && props.orientation === 'vertical' ? '0px' : 'inherit',
        top: props.reverse && props.orientation !== 'vertical' ? '-3px' : 'inherit',
        ':after': __assign(
          __assign(
            {
              content: '""',
              display: 'block',
              maxHeight: '25px',
              height:
                ((_d = props) === null || _d === void 0 ? void 0 : _d.orientation) === 'vertical' ? '100%' : '2px',
              borderRadius: bRadius,
              minWidth:
                ((_e = props) === null || _e === void 0 ? void 0 : _e.orientation) === 'vertical' ? '2px' : '20px',
              maxWidth: 'calc(100% - 40px)',
              width: ((_f = props) === null || _f === void 0 ? void 0 : _f.orientation) === 'vertical' ? '2px' : '100%',
              position: 'absolute',
              backgroundColor: props.noUnderline ? 'transparent' : 'var(--epods--color-bg-primary)',
            },
            marginSize('0', 'auto', '0', 'auto')
          ),
          {
            left:
              ((_g = props) === null || _g === void 0 ? void 0 : _g.orientation) === 'vertical'
                ? props.reverse
                  ? '1px'
                  : 'calc(100% - 1px)'
                : '50%',
            transform: 'translate(-50%, 50%)',
            bottom: ((_h = props) === null || _h === void 0 ? void 0 : _h.orientation) === 'vertical' ? '50%' : '1px',
          }
        ),
      };
    };
    var tabBorderStyles = function (props) {
      var _a, _b, _c, _d, _e;
      if (props.noUnderline) {
        return {
          opacity: 0,
        };
      }
      return {
        height:
          ((_a = props) === null || _a === void 0 ? void 0 : _a.orientation) === 'vertical' &&
          !((_b = props) === null || _b === void 0 ? void 0 : _b.fitTabs)
            ? 'inherit'
            : ((_c = props) === null || _c === void 0 ? void 0 : _c.orientation) !== 'vertical' &&
                ((_d = props) === null || _d === void 0 ? void 0 : _d.fitTabs)
              ? '0px'
              : '1px',
        width: ((_e = props) === null || _e === void 0 ? void 0 : _e.orientation) === 'vertical' ? '1px' : 'inherit',
      };
    };
    var tabListStyles = function (_a) {
      var arrows = _a.arrows,
        headerColor = _a.headerColor,
        fitTabs = _a.fitTabs;
      var base = {
        marginBottom: '0px',
        marginLeft: arrows ? '40px' : '0px',
        marginRight: arrows ? '40px' : '0px',
        overflow: 'hidden',
        justifyContent: 'flex-start',
        paddingBottom: '0px',
        paddingRight: '0px',
        display: fitTabs ? 'inline-flex' : 'flex',
        borderBottom: fitTabs ? '1px solid rgb(226, 226, 226)' : 'inherit',
      };
      if (headerColor) {
        return __assign(__assign({}, base), { backgroundColor: 'var(--epods--color-bg-heading)' });
      } else {
        return base;
      }
    };
    var IconContainerF = function (props, pos) {
      return baseui.styled('div', function (_a) {
        var $theme = _a.$theme;
        var _b, _c, _d;
        var posX = pos == 'left' ? { left: 0 } : { right: 0 };
        var posY = props.reverse ? { bottom: 0 } : { top: 0 };
        return __assign(
          __assign(
            {
              position:
                ((_d =
                  (_c = (_b = $theme) === null || _b === void 0 ? void 0 : _b.tab) === null || _c === void 0
                    ? void 0
                    : _c.icon) === null || _d === void 0
                  ? void 0
                  : _d.position) || 'absolute',
              width: '40px',
              height:
                'calc(var(--epods--line-height-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
              paddingTop: '0',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              zIndex: 9,
            },
            posX
          ),
          posY
        );
      });
    };
    var iconContainerButton = {
      backgroundColor: 'transparent',
      display: 'block',
      cursor: 'pointer',
      borderWidth: 0,
      height: 'calc(var(--epods--line-height-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
      width: '100%',
      paddingLeft: '4px',
    };

    var overrides$q = function (props, orientation) {
      var headerColor = props.headerColor,
        initTab = props.initTab,
        items = props.items,
        renderAll = props.renderAll,
        activateOnFocus = props.activateOnFocus,
        activeKey = props.activeKey,
        $isFocusVisible = props.$isFocusVisible,
        isFocusVisible = props.isFocusVisible,
        reverse = props.reverse,
        noUnderline = props.noUnderline,
        fitTabs = props.fitTabs,
        rest = __rest(props, [
          'headerColor',
          'initTab',
          'items',
          'renderAll',
          'activateOnFocus',
          'activeKey',
          '$isFocusVisible',
          'isFocusVisible',
          'reverse',
          'noUnderline',
          'fitTabs',
        ]);
      return {
        Root: {
          style: function () {
            return __assign({}, tabRootStyles(!!reverse, orientation));
          },
          props: __assign(__assign(__assign({}, rest), getBaseCustomProps(props)), {
            'data-epo': 'epo-tabs-' + version,
            part: 'epo-tabs-' + version,
          }),
        },
        TabBorder: {
          style: tabBorderStyles(props),
        },
        TabHighlight: {
          style: function () {
            return __assign({}, tabHighlightStyles(props));
          },
        },
        TabList: {
          style: function () {
            return __assign({}, tabListStyles(props));
          },
        },
      };
    };

    var View$x = React__default['default'].forwardRef(function (props, ref) {
      var colorIconDefault = 'var(--epods--color-text-button-tertiary)';
      var colorIconActive = 'var(--epods--color-text-button-tertiary-active)';
      var _a = __read(React__default['default'].useState(0), 2),
        activeKey = _a[0],
        setActiveKey = _a[1];
      var _b = __read(React__default['default'].useState(colorIconDefault), 2),
        colorIconLeft = _b[0],
        setColorIconLeft = _b[1];
      var _c = __read(React__default['default'].useState(colorIconDefault), 2),
        colorIconRight = _c[0],
        setColorIconRight = _c[1];
      var _d = props.orientation,
        orientation = _d === void 0 ? 'horizontal' : _d,
        _e = props.fill,
        fill = _e === void 0 ? 'default' : _e,
        initTab = props.initTab,
        reverse = props.reverse,
        _f = props.activateOnFocus,
        activateOnFocus = _f === void 0 ? false : _f,
        overrides = props.overrides,
        rest = __rest(props, ['orientation', 'fill', 'initTab', 'reverse', 'activateOnFocus', 'overrides']);
      var IconRight = IconContainerF(props, 'right');
      var IconLeft = IconContainerF(props, 'left');
      var _g = __read(baseui.useStyletron(), 1),
        css = _g[0];
      // TODO: move to index.tsx, and review the types if they are in the correct interface
      React.useEffect(
        function () {
          var defaultInitTab = 1;
          if (props.items) {
            defaultInitTab = 0;
          }
          setActiveKey(initTab || defaultInitTab);
        },
        [initTab, props.items]
      );
      React.useEffect(
        function () {
          props.initTab && setActiveKey(props.initTab);
        },
        [props.initTab]
      );
      var getMax = function () {
        var max = 0;
        if (props.items) {
          max = props.items.length - 1;
        } else {
          for (var child in props.children) {
            max++;
          }
        }
        return max;
      };
      return React__default['default'].createElement(
        'div',
        { className: css(tabWrapperStyles(props)) + ' ' + props.className, ref: ref },
        orientation === 'vertical'
          ? null
          : props.arrows &&
              React__default['default'].createElement(
                IconLeft,
                null,
                React__default['default'].createElement(
                  'button',
                  {
                    'aria-label': 'Scroll left',
                    tabIndex: 0,
                    onMouseEnter: function () {
                      return setColorIconLeft(colorIconActive);
                    },
                    onMouseLeave: function () {
                      return setColorIconLeft(colorIconDefault);
                    },
                    className: css(iconContainerButton),
                    onClick: function () {
                      setActiveKey(+activeKey === 1 ? getMax() : +activeKey - 1);
                    },
                  },
                  React__default['default'].createElement(MIcon, {
                    size: 'var(--epods--icon-medium)',
                    color: colorIconLeft,
                    icon: 'navigate_before',
                  })
                )
              ),
        React__default['default'].createElement(
          tabsMotion.Tabs,
          // ref={ref}  // TODO : not accepted review on the next version
          __assign(
            {
              // ref={ref}  // TODO : not accepted review on the next version
              activeKey: activeKey,
              onChange: function (_a) {
                var activeKey = _a.activeKey;
                return setActiveKey(activeKey);
              },
              orientation: orientation,
              fill: fill,
              activateOnFocus: activateOnFocus,
            },
            rest,
            {
              overrides: overrides
                ? baseui.mergeOverrides(overrides$q(props, orientation), overrides)
                : overrides$q(props, orientation),
            }
          ),
          props.items &&
            props.items.map(function (item, index) {
              var TabPanelComponentOverride = item.content
                ? {}
                : {
                    component: function () {
                      return React__default['default'].createElement(React__default['default'].Fragment, null);
                    },
                  };
              return React__default['default'].createElement(
                Tab$1,
                {
                  key: index,
                  title: item.title,
                  overrides: {
                    TabPanel: __assign({}, TabPanelComponentOverride),
                    ArtworkContainer: {
                      style: {
                        marginRight: 'var(--epods--space-inset-xs)',
                      },
                    },
                  },
                },
                item.content
              );
            }),
          !props.items && props.children
        ),
        orientation === 'vertical'
          ? null
          : props.arrows &&
              React__default['default'].createElement(
                IconRight,
                { reverse: true },
                React__default['default'].createElement(
                  'button',
                  {
                    'aria-label': 'Scroll right',
                    tabIndex: 0,
                    onMouseEnter: function () {
                      return setColorIconRight(colorIconActive);
                    },
                    onMouseLeave: function () {
                      return setColorIconRight(colorIconDefault);
                    },
                    style: iconContainerButton,
                    onClick: function () {
                      setActiveKey(+activeKey === getMax() ? 1 : +activeKey + 1);
                    },
                  },
                  React__default['default'].createElement(MIcon, {
                    size: 'var(--epods--icon-medium)',
                    color: colorIconRight,
                    icon: 'navigate_next',
                  })
                )
              )
      );
    });

    var Tabs = React__default['default'].forwardRef(function (props, ref) {
      return React__default['default'].createElement(View$x, __assign({}, props, { ref: ref }));
    });

    var backgroundColors$1 = {
      indigo: 'var(--epods--color-bg-tag-indigo)',
      cyan: 'var(--epods--color-bg-tag-cyan)',
      'blue-grey': 'var(--epods--color-bg-tag-bluegrey)',
      outline: 'var(--epods--color-bg-tag-outline)',
    };
    var closableHoverColors = {
      indigo: 'var(--epods--color-bg-tag-indigo-hover)',
      cyan: 'var(--epods--color-bg-tag-cyan-hover)',
      'blue-grey': 'var(--epods--color-bg-tag-bluegrey-hover)',
      outline: 'var(--epods--color-bg-tag-outline-hover)',
    };
    var closableClickColors = {
      indigo: 'var(--epods--color-bg-tag-indigo-active)',
      cyan: 'var(--epods--color-bg-tag-cyan-active)',
      'blue-grey': 'var(--epods--color-bg-tag-bluegrey-active)',
      outline: 'var(--epods--color-bg-tag-outline-active)',
    };
    var getTextColor = function (theme) {
      if (theme === 'outline') return 'var(--epods--color-text-tag-outline)';
      return 'var(--epods--color-text-tag)';
    };
    var getDisabledBackgroundColor = function (theme) {
      if (theme === 'outline') return 'var(--epods--color-bg-tag-outline-disabled)';
      return 'var(--epods--color-bg-tag-disabled)';
    };
    var getDisabledTextColor = function (theme) {
      if (theme === 'outline') return 'var(--epods--color-text-tag-outline-disabled)';
      return 'var(--epods--color-text-tag-disabled)';
    };
    var tagDefaultStyles = function (props) {
      var _a;
      var theme = props.theme;
      var BG = ((_a = props) === null || _a === void 0 ? void 0 : _a.kind)
        ? { backgroundColor: props.customColor }
        : __assign(__assign({}, borderWidth('0px')), {
            backgroundColor: props.disabled
              ? getDisabledBackgroundColor(theme)
              : props.customColor || backgroundColors$1[theme],
            ':hover': {
              boxShadow: 'none',
            },
          });
      return __assign(
        __assign(__assign({}, borderRadius('var(--epods--border-radius-tag)')), {
          height: '24px',
          paddingRight: props.closeable || props.closeable === undefined ? 0 : 'var(--epods--space-inset-s)',
        }),
        BG
      );
    };
    var tagOutlinedStyles = function (props, $theme) {
      var theme = props.theme;
      return __assign(
        __assign(
          __assign({}, borderWidth('1px')),
          borderColor(
            props.disabled
              ? $theme.tag.tagOutlineTextDisabledColor
              : props.customColor || $theme.tag.tagOutlineTextColor
          )
        ),
        {
          backgroundColor: props.disabled
            ? getDisabledBackgroundColor(theme)
            : props.customColor || backgroundColors$1[theme],
        }
      );
    };
    var tagActionStyles = function (props, $variant, $theme, $isFocused) {
      var _a;
      var theme = props.theme; // theme variants
      var BG = ((_a = props) === null || _a === void 0 ? void 0 : _a.kind)
        ? {}
        : {
            backgroundColor: props.disabled
              ? getDisabledBackgroundColor(theme)
              : props.customColor || backgroundColors$1[theme],
            ':hover': {
              backgroundColor: props.disabled
                ? getDisabledBackgroundColor(theme)
                : props.hoverColor || closableHoverColors[theme],
              borderLeftColor: props.disabled ? getDisabledBackgroundColor(theme) : getTextColor(theme),
            },
            ':active': {
              backgroundColor: props.disabled ? getDisabledBackgroundColor(theme) : closableClickColors[theme],
              borderLeftColor: props.disabled ? getDisabledBackgroundColor(theme) : getTextColor(theme),
            },
            ':focus': focusRing,
          };
      return __assign(
        __assign(
          __assign(
            __assign(
              {
                width: '32px',
                height: props.theme === 'outline' ? '22px' : '24px',
                display: 'flex',
                justifyContent: 'center',
              },
              paddingSize('0', '6px', '0', '2px')
            ),
            {
              borderLeftWidth: props.theme === 'outline' ? '1px' : '0',
              borderLeftStyle: props.theme === 'outline' ? 'solid' : 'unset',
              borderLeftColor: props.disabled ? getDisabledBackgroundColor(theme) : backgroundColors$1[theme],
            }
          ),
          BG
        ),
        $isFocused ? focusRing : {}
      );
    };
    var tagTextStyles = function (props, $theme) {
      var theme = props.theme;
      return {
        lineHeight: 'var(--epods--line-height-p)',
        fontSize: 'var(--epods--font-size-p)',
        color: props.disabled ? getDisabledTextColor(theme) : props.textColor || getTextColor(theme),
      };
    };

    var overrides$r = function (props, dataProps, dataAria, theme) {
      return {
        Root: {
          style: function (_a) {
            var $theme = _a.$theme;
            if (props.theme === 'outline') {
              return __assign(__assign({}, tagDefaultStyles(props)), tagOutlinedStyles(props, $theme));
            } else return tagDefaultStyles(props);
          },
          props: __assign(__assign(__assign(__assign({}, getBaseCustomProps(props)), dataProps), dataAria), {
            'data-epo': 'epo-tag-' + version,
            part: 'epo-tag-' + version,
            className: 'tag ' + props.className,
            role: 'button',
            tabIndex: 1,
          }),
        },
        Action: {
          style: function (_a) {
            var $variant = _a.$variant,
              $theme = _a.$theme,
              $isHovered = _a.$isHovered,
              $isFocused = _a.$isFocused;
            return __assign({}, tagActionStyles(props, $variant, $theme, $isFocused));
          },
          props: {
            'data-testid': 'tag-close-button',
          },
        },
        ActionIcon: {
          component: function () {
            return React__default['default'].createElement(
              Tooltip,
              { content: props.disabled ? '' : 'Remove' },
              React__default['default'].createElement(
                'span',
                null,
                React__default['default'].createElement(
                  Button,
                  {
                    theme: 'minimal',
                    'aria-label': 'Remove',
                    disabled: props.disabled,
                    tabIndex: 1,
                    overrides: {
                      BaseButton: {
                        style: __assign(__assign({}, paddingSize('0', '0', '0', '0')), {
                          backgroundColor: 'transparent',
                          height: '18px',
                          cursor: props.disabled ? 'not-allowed' : 'pointer',
                          ':hover': {
                            backgroundColor: 'transparent',
                          },
                        }),
                      },
                    },
                  },
                  React__default['default'].createElement(MIcon, {
                    icon: 'close',
                    'aria-hidden': 'true',
                    style: {
                      cursor: props.disabled ? 'not-allowed' : 'pointer',
                      color: props.disabled
                        ? getDisabledTextColor(props.theme)
                        : props.actionIconColor || getTextColor(props.theme),
                    },
                    size: 'var(--epods--icon-small)',
                  })
                )
              )
            );
          },
        },
        Text: {
          style: function (_a) {
            var $theme = _a.$theme;
            return __assign({}, tagTextStyles(props));
          },
        },
      };
    };

    var View$y = React__default['default'].forwardRef(function (props, ref) {
      var _a = __read(useStyletron(), 2),
        theme = _a[1];
      var hoverColor = props.hoverColor,
        activeColor = props.activeColor,
        actionHoverColor = props.actionHoverColor,
        actionActiveColor = props.actionActiveColor,
        actionIconColor = props.actionIconColor,
        overrides = props.overrides,
        rest = __rest(props, [
          'hoverColor',
          'activeColor',
          'actionHoverColor',
          'actionActiveColor',
          'actionIconColor',
          'overrides',
        ]);
      var HTMLAttrs = getHTMLAttributes(props);
      var _hoverColor = !hoverColor && actionHoverColor ? actionHoverColor : hoverColor;
      var _activeColor = !activeColor && actionActiveColor ? actionActiveColor : activeColor;
      var defaultColors = {
        customColor: props.customColor,
        textColor: props.textColor,
        actionIconColor: props.actionIconColor || props.textColor,
        hoverColor: _hoverColor,
        activeColor: _activeColor,
      };
      return React__default['default'].createElement(
        React__default['default'].Fragment,
        null,
        React__default['default'].createElement(
          tag.Tag,
          __assign(
            {
              ref: ref,
              title: props.title,
              overrides: overrides
                ? baseui.mergeOverrides(
                    overrides$r(__assign(__assign({}, props), defaultColors), HTMLAttrs.dataProps, HTMLAttrs.ariaProps),
                    overrides
                  )
                : overrides$r(__assign(__assign({}, props), defaultColors), HTMLAttrs.dataProps, HTMLAttrs.ariaProps),
            },
            rest
          ),
          props.children
        )
      );
    });

    var Tag = React__default['default'].forwardRef(function (props, ref) {
      var _a = props.theme,
        theme = _a === void 0 ? 'blue-grey' : _a;
      return React__default['default'].createElement(View$y, __assign({}, props, { theme: theme, ref: ref }));
    });

    var baseClassNames = {
      root: 'tree',
      node: 'tree-node',
      branch: 'tree-node__branch',
      branchWrapper: 'tree-branch-wrapper',
      leafListItem: 'tree-leaf-list-item',
      leaf: 'tree-node__leaf',
      nodeGroup: 'tree-node-group',
    };
    var treeTypes = {
      collapse: 'COLLAPSE',
      collapseMany: 'COLLAPSE_MANY',
      expand: 'EXPAND',
      expandMany: 'EXPAND_MANY',
      halfSelect: 'HALF_SELECT',
      select: 'SELECT',
      deselect: 'DESELECT',
      toggle: 'TOGGLE',
      toggleSelect: 'TOGGLE_SELECT',
      changeSelectMany: 'SELECT_MANY',
      exclusiveSelectMany: 'EXCLUSIVE_SELECT_MANY',
      exclusiveChangeSelectMany: 'EXCLUSIVE_CHANGE_SELECT_MANY',
      focus: 'FOCUS',
      blur: 'BLUR',
      disable: 'DISABLE',
      enable: 'ENABLE',
    };
    var clickActions = {
      select: 'SELECT',
      focus: 'FOCUS',
      exclusiveSelect: 'EXCLUSIVE_SELECT',
    };

    var composeHandlers = function () {
      var handlers = [];
      for (var _i = 0; _i < arguments.length; _i++) {
        handlers[_i] = arguments[_i];
      }
      return function (event) {
        var e_1, _a;
        try {
          for (
            var handlers_1 = __values(handlers), handlers_1_1 = handlers_1.next();
            !handlers_1_1.done;
            handlers_1_1 = handlers_1.next()
          ) {
            var handler = handlers_1_1.value;
            handler && handler(event);
            if (event.defaultPrevented) {
              break;
            }
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (handlers_1_1 && !handlers_1_1.done && (_a = handlers_1.return)) _a.call(handlers_1);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
      };
    };
    var difference = function (a, b) {
      var s = new Set();
      a.forEach(function (v) {
        if (!b.has(v)) {
          s.add(v);
        }
      });
      return s;
    };
    var symmetricDifference = function (a, b) {
      //const dAB: Set<[]> = difference(a, b) as Set<[]>
      //return new Set([...difference(a, b), ...difference(b, a)]);
      //console.log('symmetricDifference', a, b, difference(a, b), difference(b, a));
      return new Set(__spread(difference(a, b), difference(b, a)));
      //return new Set([...dAB, ...new Set([]), ...Array.from(difference(b, a))]);
    };
    var usePrevious = function (x) {
      var ref = React.useRef();
      React.useEffect(
        function () {
          ref.current = x;
        },
        [x]
      );
      return ref.current;
    };
    var isBranchNode = function (data, i) {
      return data[i].children != null && data[i].children.length > 0;
    };
    var focusRef = function (ref) {
      if (ref != null && ref.focus) {
        ref.focus();
      }
    };
    var getParent = function (data, id) {
      return data[id].parent;
    };
    var getDescendants = function (data, i, disabledIds) {
      var descendants = [];
      var getDescendantsHelper = function (data, id) {
        var e_2, _a;
        var node = data[id];
        if (node.children == null) return;
        try {
          for (
            var _b = __values(
                node.children.filter(function (x) {
                  return !disabledIds.has(x);
                })
              ),
              _c = _b.next();
            !_c.done;
            _c = _b.next()
          ) {
            var childId = _c.value;
            descendants.push(childId);
            getDescendantsHelper(data, childId);
          }
        } catch (e_2_1) {
          e_2 = { error: e_2_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_2) throw e_2.error;
          }
        }
      };
      getDescendantsHelper(data, i);
      return descendants;
    };
    var getSibling = function (data, id, diff) {
      var parentId = getParent(data, id);
      if (parentId != null) {
        var parent_1 = data[parentId];
        var index = parent_1.children.indexOf(id);
        var siblingIndex = index + diff;
        if (parent_1.children[siblingIndex]) {
          return parent_1.children[siblingIndex];
        }
      }
      return null;
    };
    var getLastAccessible = function (data, id, expandedIds) {
      var node = data[id];
      var isRoot = data[0].id === id;
      if (isRoot) {
        node = data[data[id].children[data[id].children.length - 1]];
      }
      while (expandedIds.has(node.id) && isBranchNode(data, node.id)) {
        node = data[node.children[node.children.length - 1]];
      }
      return node.id;
    };
    var getPreviousAccessible = function (data, id, expandedIds) {
      if (id === data[0].children[0]) {
        return null;
      }
      var previous = getSibling(data, id, -1);
      if (previous == null) {
        return getParent(data, id);
      }
      return getLastAccessible(data, previous, expandedIds);
    };
    var getNextAccessible = function (data, id, expandedIds) {
      var nodeId = data[id].id;
      if (isBranchNode(data, nodeId) && expandedIds.has(nodeId)) {
        return data[nodeId].children[0];
      }
      var keepLooping = true;
      while (keepLooping === true) {
        var next = getSibling(data, nodeId, 1);
        if (next != null) {
          return next;
        }
        nodeId = getParent(data, nodeId);
        //we have reached the root so there is no next accessible node
        if (nodeId == null) {
          return null;
        }
      }
    };
    var propagateSelectChange = function (data, ids, selectedIds, disabledIds) {
      var e_3, _a;
      var changes = { every: new Set(), some: new Set(), none: new Set() };
      try {
        for (var ids_1 = __values(ids), ids_1_1 = ids_1.next(); !ids_1_1.done; ids_1_1 = ids_1.next()) {
          var id = ids_1_1.value;
          var currentId = id;
          var keepLooping = true;
          while (true === keepLooping) {
            var parent_2 = getParent(data, currentId);
            if (parent_2 === 0 || disabledIds.has(parent_2)) break;
            var enabledChildren = data[parent_2].children.filter(function (x) {
              return !disabledIds.has(x);
            });
            if (enabledChildren.length === 0) break;
            var some = enabledChildren.some(function (x) {
              return selectedIds.has(x);
            });
            if (!some) {
              changes.none.add(parent_2);
            } else {
              if (
                enabledChildren.every(function (x) {
                  return selectedIds.has(x);
                })
              ) {
                changes.every.add(parent_2);
              } else {
                changes.some.add(parent_2);
              }
            }
            currentId = parent_2;
          }
        }
      } catch (e_3_1) {
        e_3 = { error: e_3_1 };
      } finally {
        try {
          if (ids_1_1 && !ids_1_1.done && (_a = ids_1.return)) _a.call(ids_1);
        } finally {
          if (e_3) throw e_3.error;
        }
      }
      return changes;
    };
    var getAccessibleRange = function (_a) {
      var data = _a.data,
        expandedIds = _a.expandedIds,
        from = _a.from,
        to = _a.to;
      var range = []; //let
      var max_loop = Object.keys(data).length; //let
      var count = 0;
      var currentId = from;
      range.push(from);
      if (from < to) {
        while (count < max_loop) {
          currentId = getNextAccessible(data, currentId, expandedIds);
          range.push(currentId);
          if (currentId == null || currentId === to) break;
          count += 1;
        }
      } else if (from > to) {
        while (count < max_loop) {
          currentId = getPreviousAccessible(data, currentId, expandedIds);
          range.push(currentId);
          if (currentId == null || currentId === to) break;
          count += 1;
        }
      }
      return range;
    };
    var getAriaSelected = function (_a) {
      var isSelected = _a.isSelected,
        isDisabled = _a.isDisabled,
        multiSelect = _a.multiSelect;
      if (isDisabled) return undefined;
      if (multiSelect) return isSelected;
      return isSelected ? true : undefined;
    };
    var propagatedIds = function (data, ids, disabledIds) {
      return ids.concat.apply(
        ids,
        __spread(
          ids
            .filter(function (id) {
              return isBranchNode(data, id);
            })
            .map(function (id) {
              return getDescendants(data, id, disabledIds);
            })
        )
      );
    };
    var isIE = function () {
      return window.navigator.userAgent.match(/Trident/);
    };
    var onComponentBlur = function (event, treeNode, callback) {
      if (isIE()) {
        setTimeout(function () {
          return !treeNode.contains(document.activeElement) && callback();
        }, 0);
      } else {
        !treeNode.contains(event.nativeEvent.relatedTarget) && callback();
      }
    };

    var NodeGroup = function (props) {
      var data = props.data,
        element = props.element,
        expandedIds = props.expandedIds,
        getClasses = props.getClasses,
        baseClassNames = props.baseClassNames,
        level = props.level,
        rest = __rest(props, ['data', 'element', 'expandedIds', 'getClasses', 'baseClassNames', 'level']);
      return React__default['default'].createElement(
        'ul',
        {
          role: 'group',
          className: getClasses(baseClassNames.nodeGroup),
          style: {
            borderLeft: '1px solid rgb(226, 226, 226)',
            marginLeft: 'var(--epods--treeview-children-ul-margin)',
            paddingLeft: '25px',
            backgroundColor: 'var(--epods--color-bg)',
          },
        },
        expandedIds.has(element.id) &&
          element.children.map(function (x, index) {
            return React__default['default'].createElement(
              Node,
              __assign(
                {
                  data: data,
                  expandedIds: expandedIds,
                  baseClassNames: baseClassNames,
                  key: x,
                  element: data[x],
                  setsize: element.children.length,
                  posinset: index + 1,
                  level: level + 1,
                },
                rest
              )
            );
          })
      );
    };

    var Node = function (props) {
      var element = props.element,
        dispatch = props.dispatch,
        data = props.data,
        selectedIds = props.selectedIds,
        tabbableId = props.tabbableId,
        isFocused = props.isFocused,
        expandedIds = props.expandedIds,
        disabledIds = props.disabledIds,
        halfSelectedIds = props.halfSelectedIds,
        lastUserSelect = props.lastUserSelect,
        nodeRefs = props.nodeRefs,
        baseClassNames = props.baseClassNames,
        nodeRenderer = props.nodeRenderer,
        setsize = props.setsize,
        posinset = props.posinset,
        level = props.level,
        propagateCollapse = props.propagateCollapse,
        propagateSelect = props.propagateSelect,
        multiSelect = props.multiSelect,
        togglableSelect = props.togglableSelect,
        clickAction = props.clickAction,
        state = props.state;
      var handleExpand = function (event) {
        if (event.ctrlKey || event.altKey || event.shiftKey) return;
        if (expandedIds.has(element.id) && propagateCollapse) {
          var ids = __spread([element.id], getDescendants(data, element.id, new Set()));
          dispatch({
            type: treeTypes.collapseMany,
            ids: ids,
            lastInteractedWith: element.id,
          });
        } else {
          dispatch({
            type: treeTypes.toggle,
            id: element.id,
            lastInteractedWith: element.id,
          });
        }
      };
      var handleFocus = function () {
        return dispatch({
          type: treeTypes.focus,
          id: element.id,
          lastInteractedWith: element.id,
        });
      };
      var handleSelect = function (event) {
        if (event.shiftKey) {
          var ids = getAccessibleRange({
            data: data,
            expandedIds: expandedIds,
            from: lastUserSelect,
            to: element.id,
            lastInteractedWith: element.id,
          }).filter(function (id) {
            return !disabledIds.has(id);
          });
          ids = propagateSelect ? propagatedIds(data, ids, disabledIds) : ids;
          dispatch({
            type: treeTypes.exclusiveChangeSelectMany,
            select: true,
            multiSelect: multiSelect,
            ids: ids,
            lastInteractedWith: element.id,
          });
        } else if (event.ctrlKey || clickAction === clickActions.select) {
          //Select
          dispatch({
            type: togglableSelect ? treeTypes.toggleSelect : treeTypes.select,
            id: element.id,
            multiSelect: multiSelect,
            lastInteractedWith: element.id,
          });
          propagateSelect &&
            !disabledIds.has(element.id) &&
            dispatch({
              type: treeTypes.changeSelectMany,
              ids: propagatedIds(data, [element.id], disabledIds),
              select: togglableSelect ? !selectedIds.has(element.id) : true,
              multiSelect: multiSelect,
              lastInteractedWith: element.id,
            });
        } else if (clickAction === clickActions.exclusiveSelect) {
          dispatch({
            type: togglableSelect ? treeTypes.toggleSelect : treeTypes.select,
            id: element.id,
            multiSelect: false,
            lastInteractedWith: element.id,
          });
        } else if (clickAction === clickActions.focus) {
          dispatch({
            type: treeTypes.focus,
            id: element.id,
            lastInteractedWith: element.id,
          });
        }
      };
      var getClasses = function (className) {
        var _return = '';
        if (expandedIds.has(element.id)) {
          _return = _return + (' ' + className + '--expanded');
        }
        if (selectedIds.has(element.id)) {
          _return = _return + (' ' + className + '--selected');
        }
        if (tabbableId === element.id && isFocused) {
          _return = _return + (' ' + className + '--focused');
        }
        if (tabbableId === element.id) {
          _return = _return + (' ' + className + '--last');
        }
        return _return;
      };
      var getLeafProps = function (_a) {
        var onClick = (_a === void 0 ? {} : _a).onClick;
        return __assign(
          {
            role: 'treeitem',
            tabIndex: tabbableId === element.id ? 0 : -1,
            onClick:
              onClick == null ? composeHandlers(handleSelect, handleFocus) : composeHandlers(onClick, handleFocus),
            ref: function (x) {
              return (nodeRefs.current[element.id] = x);
            },
            className: getClasses(baseClassNames.node) + ' ' + baseClassNames.leaf,
            'aria-setsize': setsize,
            'aria-posinset': posinset,
            'aria-level': level,
            'aria-selected': getAriaSelected({
              isSelected: selectedIds.has(element.id),
              isDisabled: disabledIds.has(element.id),
              multiSelect: multiSelect,
            }),
            disabled: disabledIds.has(element.id),
            'aria-disabled': disabledIds.has(element.id),
          },
          { 'data-elementid': element.id, 'data-elementname': element.name }
        );
      };
      var getBranchProps = function (_a) {
        var onClick = (_a === void 0 ? {} : _a).onClick;
        return __assign(
          {
            onClick:
              onClick == null
                ? composeHandlers(handleSelect, handleExpand, handleFocus)
                : composeHandlers(onClick, handleFocus),
            className: getClasses(baseClassNames.node) + ' ' + baseClassNames.branch,
            'data-selected': getAriaSelected({
              isSelected: selectedIds.has(element.id),
              isDisabled: disabledIds.has(element.id),
              multiSelect: multiSelect,
            }),
            disabled: disabledIds.has(element.id),
            'data-disabled': disabledIds.has(element.id),
          },
          { 'data-elementid': element.id, 'data-elementname': element.name }
        );
      };
      return isBranchNode(data, element.id)
        ? React__default['default'].createElement(
            'li',
            __assign(
              {
                style: { listStyle: 'none', backgroundColor: 'var(--epods--color-bg)' },
                role: 'treeitem',
                'aria-expanded': expandedIds.has(element.id),
                'aria-selected': getAriaSelected({
                  isSelected: selectedIds.has(element.id),
                  isDisabled: disabledIds.has(element.id),
                  multiSelect: multiSelect,
                }),
                'aria-setsize': setsize,
                'aria-posinset': posinset,
                'aria-level': level,
              },
              { disabled: disabledIds.has(element.id) },
              {
                'aria-disabled': disabledIds.has(element.id),
                tabIndex: tabbableId === element.id ? 0 : -1,
                ref: function (x) {
                  return (nodeRefs.current[element.id] = x);
                },
                className: baseClassNames.branchWrapper,
              }
            ),
            nodeRenderer({
              element: element,
              isBranch: true,
              isSelected: selectedIds.has(element.id),
              isHalfSelected: halfSelectedIds.has(element.id),
              isExpanded: expandedIds.has(element.id),
              isDisabled: disabledIds.has(element.id),
              dispatch: dispatch,
              getNodeProps: getBranchProps,
              setsize: setsize,
              posinset: posinset,
              level: level,
              handleSelect: handleSelect,
              handleExpand: handleExpand,
              treeState: state,
            }),
            React__default['default'].createElement(NodeGroup, __assign({ getClasses: getClasses }, props)),
            ' '
          )
        : React__default['default'].createElement(
            'li',
            {
              style: { listStyle: 'none', backgroundColor: 'var(--epods--color-bg)' },
              role: 'none',
              className: getClasses(baseClassNames.leafListItem) + '',
            },
            nodeRenderer({
              element: element,
              isBranch: false,
              isSelected: selectedIds.has(element.id),
              isHalfSelected: undefined,
              isExpanded: false,
              isDisabled: disabledIds.has(element.id),
              dispatch: dispatch,
              getNodeProps: getLeafProps,
              setsize: setsize,
              posinset: posinset,
              level: level,
              handleSelect: handleSelect,
              handleExpand: function () {
                return null;
              },
              treeState: state,
            })
          );
    };

    var handleKeyDown = function (_a) {
      var data = _a.data,
        expandedIds = _a.expandedIds,
        selectedIds = _a.selectedIds,
        disabledIds = _a.disabledIds,
        tabbableId = _a.tabbableId,
        dispatch = _a.dispatch,
        propagateCollapse = _a.propagateCollapse,
        propagateSelect = _a.propagateSelect,
        multiSelect = _a.multiSelect,
        expandOnKeyboardSelect = _a.expandOnKeyboardSelect,
        togglableSelect = _a.togglableSelect;
      return function (event) {
        var element = data[tabbableId];
        var id = element.id;
        if (event.ctrlKey) {
          if (event.key === 'a') {
            event.preventDefault();
            var root = data[0],
              dataWithoutRoot = __rest(data, [0]);
            var ids = Object.values(dataWithoutRoot)
              .map(function (x) {
                return x.id;
              })
              .filter(function (id) {
                return !disabledIds.has(id);
              });
            dispatch({
              type: treeTypes.changeSelectMany,
              multiSelect: multiSelect,
              select:
                Array.from(selectedIds).filter(function (id) {
                  return !disabledIds.has(id);
                }).length !== ids.length,
              ids: ids,
              lastInteractedWith: element.id,
            });
          } else if (event.shiftKey && (event.key === 'Home' || event.key === 'End')) {
            var newId = event.key === 'Home' ? data[0].children[0] : getLastAccessible(data, id, expandedIds);
            var range = getAccessibleRange({
              data: data,
              expandedIds: expandedIds,
              from: id,
              to: newId,
            }).filter(function (id) {
              return !disabledIds.has(id);
            });
            dispatch({
              type: treeTypes.changeSelectMany,
              multiSelect: multiSelect,
              select: true,
              ids: propagateSelect ? propagatedIds(data, range, disabledIds) : range,
            });
            dispatch({
              type: treeTypes.focus,
              id: newId,
              lastInteractedWith: newId,
            });
          }
          return;
        }
        if (event.shiftKey) {
          switch (event.key) {
            case 'ArrowUp': {
              event.preventDefault();
              var previous = getPreviousAccessible(data, id, expandedIds);
              if (previous != null || !disabledIds.has(previous)) {
                dispatch({
                  type: treeTypes.changeSelectMany,
                  ids: propagateSelect ? propagatedIds(data, [previous], disabledIds) : [previous],
                  select: true,
                  multiSelect: multiSelect,
                  lastInteractedWith: previous,
                });
                dispatch({
                  type: treeTypes.focus,
                  id: previous,
                  lastInteractedWith: previous,
                });
              }
              return;
            }
            case 'ArrowDown': {
              event.preventDefault();
              var next = getNextAccessible(data, id, expandedIds);
              if (next != null || !disabledIds.has(next)) {
                dispatch({
                  type: treeTypes.changeSelectMany,
                  ids: propagateSelect ? propagatedIds(data, [next], disabledIds) : [next],
                  multiSelect: multiSelect,
                  select: true,
                  lastInteractedWith: next,
                });
                dispatch({
                  type: treeTypes.focus,
                  id: next,
                  lastInteractedWith: next,
                });
              }
              return;
            }
          }
        }
        switch (event.key) {
          case 'ArrowDown': {
            event.preventDefault();
            var next = getNextAccessible(data, id, expandedIds);
            if (next != null) {
              dispatch({
                type: treeTypes.focus,
                id: next,
                lastInteractedWith: next,
              });
            }
            return;
          }
          case 'ArrowUp': {
            event.preventDefault();
            var previous = getPreviousAccessible(data, id, expandedIds);
            if (previous != null) {
              dispatch({
                type: treeTypes.focus,
                id: previous,
                lastInteractedWith: previous,
              });
            }
            return;
          }
          case 'ArrowLeft': {
            event.preventDefault();
            if (isBranchNode(data, id) && expandedIds.has(tabbableId)) {
              if (propagateCollapse) {
                var ids = __spread([id], getDescendants(data, id, new Set()));
                dispatch({
                  type: treeTypes.collapseMany,
                  ids: ids,
                  lastInteractedWith: element.id,
                });
              } else {
                dispatch({
                  type: treeTypes.collapse,
                  id: id,
                  lastInteractedWith: id,
                });
              }
            } else {
              var isRoot = data[0].children.includes(id);
              if (!isRoot) {
                var parentId = getParent(data, id);
                dispatch({
                  type: treeTypes.focus,
                  id: parentId,
                  lastInteractedWith: parentId,
                });
              }
            }
            return;
          }
          case 'ArrowRight': {
            event.preventDefault();
            if (isBranchNode(data, id)) {
              if (expandedIds.has(tabbableId)) {
                dispatch({
                  type: treeTypes.focus,
                  id: element.children[0],
                  lastInteractedWith: element.children[0],
                });
              } else {
                dispatch({ type: treeTypes.expand, id: id, lastInteractedWith: id });
              }
            }
            return;
          }
          case 'Home':
            event.preventDefault();
            dispatch({
              type: treeTypes.focus,
              id: data[0].children[0],
              lastInteractedWith: data[0].children[0],
            });
            break;
          case 'End': {
            event.preventDefault();
            var lastAccessible = getLastAccessible(data, data[0].id, expandedIds);
            dispatch({
              type: treeTypes.focus,
              id: lastAccessible,
              lastInteractedWith: lastAccessible,
            });
            return;
          }
          case '*': {
            event.preventDefault();
            var nodes = data[getParent(data, id)].children.filter(function (x) {
              return isBranchNode(data, x);
            });
            dispatch({
              type: treeTypes.expandMany,
              ids: nodes,
              lastInteractedWith: id,
            });
            return;
          }
          //IE11 uses "Spacebar"
          case 'Enter':
          case ' ':
          case 'Spacebar':
            event.preventDefault();
            dispatch({
              type: togglableSelect ? treeTypes.toggleSelect : treeTypes.select,
              id: id,
              multiSelect: multiSelect,
              lastInteractedWith: id,
            });
            propagateSelect &&
              !disabledIds.has(element.id) &&
              dispatch({
                type: treeTypes.changeSelectMany,
                ids: propagatedIds(data, [id], disabledIds),
                select: togglableSelect ? !selectedIds.has(id) : true,
                multiSelect: multiSelect,
                lastInteractedWith: id,
              });
            expandOnKeyboardSelect && dispatch({ type: treeTypes.toggle, id: id, lastInteractedWith: id });
            return;
          default:
            if (event.key.length === 1) {
              var currentId = getNextAccessible(data, id, expandedIds);
              while (currentId !== id) {
                if (currentId == null) {
                  currentId = data[0].children[0];
                  continue;
                }
                if (data[currentId].name[0].toLowerCase() === event.key.toLowerCase()) {
                  dispatch({
                    type: treeTypes.focus,
                    id: currentId,
                    lastInteractedWith: id,
                  });
                  return;
                }
                currentId = getNextAccessible(data, currentId, expandedIds);
              }
            }
            return;
        }
      };
    };

    var treeReducer = function (state, action) {
      var e_1, _a;
      switch (action.type) {
        case treeTypes.collapse: {
          var expandedIds = new Set(state.expandedIds);
          expandedIds.delete(action.id);
          return __assign(__assign({}, state), {
            expandedIds: expandedIds,
            tabbableId: action.id,
            isFocused: true,
            lastAction: action.type,
            lastInteractedWith: action.lastInteractedWith,
          });
        }
        case treeTypes.collapseMany: {
          var expandedIds = new Set(state.expandedIds);
          try {
            for (var _b = __values(action.ids), _c = _b.next(); !_c.done; _c = _b.next()) {
              var id = _c.value;
              expandedIds.delete(id);
            }
          } catch (e_1_1) {
            e_1 = { error: e_1_1 };
          } finally {
            try {
              if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            } finally {
              if (e_1) throw e_1.error;
            }
          }
          return __assign(__assign({}, state), {
            expandedIds: expandedIds,
            lastAction: action.type,
            lastInteractedWith: action.lastInteractedWith,
          });
        }
        case treeTypes.expand: {
          var expandedIds = new Set(state.expandedIds);
          expandedIds.add(action.id);
          return __assign(__assign({}, state), {
            expandedIds: expandedIds,
            tabbableId: action.id,
            isFocused: true,
            lastAction: action.type,
            lastInteractedWith: action.lastInteractedWith,
          });
        }
        case treeTypes.expandMany: {
          var expandedIds = new Set(__spread(state.expandedIds, action.ids));
          return __assign(__assign({}, state), {
            expandedIds: expandedIds,
            lastAction: action.type,
            lastInteractedWith: action.lastInteractedWith,
          });
        }
        case treeTypes.toggle: {
          var expandedIds = new Set(state.expandedIds);
          if (state.expandedIds.has(action.id)) expandedIds.delete(action.id);
          else expandedIds.add(action.id);
          return __assign(__assign({}, state), {
            expandedIds: expandedIds,
            tabbableId: action.id,
            isFocused: true,
            lastAction: action.type,
            lastInteractedWith: action.lastInteractedWith,
          });
        }
        case treeTypes.halfSelect: {
          if (state.disabledIds.has(action.id)) return state;
          var halfSelectedIds = new Set(state.halfSelectedIds);
          var selectedIds = new Set(state.selectedIds);
          halfSelectedIds.add(action.id);
          selectedIds.delete(action.id);
          return __assign(__assign({}, state), {
            selectedIds: selectedIds,
            halfSelectedIds: halfSelectedIds,
            lastAction: action.type,
            lastInteractedWith: action.lastInteractedWith,
          });
        }
        case treeTypes.select: {
          if (state.disabledIds.has(action.id)) return state;
          var selectedIds = void 0;
          if (action.multiSelect) {
            selectedIds = new Set(state.selectedIds);
            selectedIds.add(action.id);
          } else {
            selectedIds = new Set();
            selectedIds.add(action.id);
          }
          var halfSelectedIds = new Set(state.halfSelectedIds);
          halfSelectedIds.delete(action.id);
          return __assign(__assign({}, state), {
            selectedIds: selectedIds,
            halfSelectedIds: halfSelectedIds,
            tabbableId: action.keepFocus ? state.tabbableId : action.id,
            isFocused: true,
            lastUserSelect: action.NotUserAction ? state.lastUserSelect : action.id,
            lastAction: action.type,
            lastInteractedWith: action.lastInteractedWith,
          });
        }
        case treeTypes.deselect: {
          if (state.disabledIds.has(action.id)) return state;
          var selectedIds = void 0;
          if (action.multiSelect) {
            selectedIds = new Set(state.selectedIds);
            selectedIds.delete(action.id);
          } else {
            selectedIds = new Set();
          }
          var halfSelectedIds = new Set(state.halfSelectedIds);
          halfSelectedIds.delete(action.id);
          return __assign(__assign({}, state), {
            selectedIds: selectedIds,
            halfSelectedIds: halfSelectedIds,
            tabbableId: action.keepFocus ? state.tabbableId : action.id,
            isFocused: true,
            lastUserSelect: action.NotUserAction ? state.lastUserSelect : action.id,
            lastAction: action.type,
            lastInteractedWith: action.lastInteractedWith,
          });
        }
        case treeTypes.toggleSelect: {
          if (state.disabledIds.has(action.id)) return state;
          var selectedIds = void 0;
          var isSelected = state.selectedIds.has(action.id);
          if (action.multiSelect) {
            selectedIds = new Set(state.selectedIds);
            if (isSelected) selectedIds.delete(action.id);
            else selectedIds.add(action.id);
          } else {
            selectedIds = new Set();
            if (!isSelected) selectedIds.add(action.id);
          }
          var halfSelectedIds = new Set(state.halfSelectedIds);
          halfSelectedIds.delete(action.id);
          return __assign(__assign({}, state), {
            selectedIds: selectedIds,
            halfSelectedIds: halfSelectedIds,
            tabbableId: action.id,
            isFocused: true,
            lastUserSelect: action.NotUserAction ? state.lastUserSelect : action.id,
            lastAction: action.type,
            lastInteractedWith: action.lastInteractedWith,
          });
        }
        case treeTypes.changeSelectMany: {
          var selectedIds = void 0;
          var ids = action.ids.filter(function (id) {
            return !state.disabledIds.has(id);
          });
          if (action.multiSelect) {
            if (action.select) {
              var setIds = new Set(ids);
              selectedIds = new Set(__spread(Array.from(state.selectedIds), Array.from(setIds)));
            } else {
              selectedIds = difference(state.selectedIds, new Set(ids));
            }
            var halfSelectedIds = difference(state.halfSelectedIds, selectedIds);
            return __assign(__assign({}, state), {
              selectedIds: selectedIds,
              halfSelectedIds: halfSelectedIds,
              lastAction: action.type,
              lastInteractedWith: action.lastInteractedWith,
            });
          }
          return state;
        }
        case treeTypes.exclusiveChangeSelectMany: {
          var selectedIds = void 0;
          var ids =
            action.ids &&
            action.ids.filter(function (id) {
              return !state.disabledIds.has(id);
            });
          if (action.multiSelect) {
            if (action.select) {
              selectedIds = new Set(ids);
            } else {
              selectedIds = difference(state.selectedIds, new Set(ids));
            }
            var halfSelectedIds = difference(state.halfSelectedIds, selectedIds);
            return __assign(__assign({}, state), {
              selectedIds: selectedIds,
              halfSelectedIds: halfSelectedIds,
              lastAction: action.type,
              lastInteractedWith: action.lastInteractedWith,
            });
          }
          return state;
        }
        case treeTypes.focus:
          return __assign(__assign({}, state), {
            tabbableId: action.id,
            isFocused: true,
            lastAction: action.type,
            lastInteractedWith: action.lastInteractedWith,
          });
        case treeTypes.blur:
          return __assign(__assign({}, state), { isFocused: false });
        case treeTypes.disable: {
          var disabledIds = new Set(state.disabledIds);
          disabledIds.add(action.id);
          return __assign(__assign({}, state), { disabledIds: disabledIds });
        }
        case treeTypes.enable: {
          var disabledIds = new Set(state.disabledIds);
          disabledIds.delete(action.id);
          return __assign(__assign({}, state), { disabledIds: disabledIds });
        }
        default:
          //throw new Error("Invalid action passed to the reducer");
          return {};
      }
    };
    var useTree = function (_a) {
      var data = _a.data,
        defaultExpandedIds = _a.defaultExpandedIds,
        defaultSelectedIds = _a.defaultSelectedIds,
        defaultDisabledIds = _a.defaultDisabledIds,
        nodeRefs = _a.nodeRefs,
        onSelect = _a.onSelect,
        onExpand = _a.onExpand,
        multiSelect = _a.multiSelect,
        propagateSelectUpwards = _a.propagateSelectUpwards;
      var _b = __read(
          React.useReducer(treeReducer, {
            selectedIds: new Set(defaultSelectedIds),
            tabbableId: data[0].children[0],
            isFocused: false,
            expandedIds: new Set(defaultExpandedIds),
            halfSelectedIds: new Set(),
            lastUserSelect: data[0].children[0],
            lastInteractedWith: null,
            disabledIds: new Set(defaultDisabledIds),
          }),
          2
        ),
        state = _b[0],
        dispatch = _b[1];
      var selectedIds = state.selectedIds,
        expandedIds = state.expandedIds,
        disabledIds = state.disabledIds,
        tabbableId = state.tabbableId,
        halfSelectedIds = state.halfSelectedIds,
        lastAction = state.lastAction,
        lastInteractedWith = state.lastInteractedWith;
      var prevSelectedIds = usePrevious(selectedIds) || new Set();
      var toggledIds = symmetricDifference(selectedIds, prevSelectedIds) || [];
      React.useEffect(
        function () {
          var e_2, _a;
          if (onSelect) {
            if (toggledIds) {
              try {
                for (
                  var toggledIds_1 = __values(toggledIds), toggledIds_1_1 = toggledIds_1.next();
                  !toggledIds_1_1.done;
                  toggledIds_1_1 = toggledIds_1.next()
                ) {
                  var toggledId = toggledIds_1_1.value;
                  var isBranch = isBranchNode(data, toggledId);
                  onSelect({
                    element: data[toggledId],
                    isBranch: isBranch,
                    isExpanded: isBranch ? expandedIds.has(toggledId) : undefined,
                    isSelected: selectedIds.has(toggledId),
                    isDisabled: disabledIds.has(toggledId),
                    isHalfSelected: isBranch ? halfSelectedIds.has(toggledId) : undefined,
                    treeState: state,
                  });
                }
              } catch (e_2_1) {
                e_2 = { error: e_2_1 };
              } finally {
                try {
                  if (toggledIds_1_1 && !toggledIds_1_1.done && (_a = toggledIds_1.return)) _a.call(toggledIds_1);
                } finally {
                  if (e_2) throw e_2.error;
                }
              }
            }
          }
        },
        [data, selectedIds, expandedIds, disabledIds, halfSelectedIds, toggledIds, onSelect, state]
      );
      var prevExpandedIds = usePrevious(expandedIds) || new Set();
      React.useEffect(
        function () {
          var e_3, _a;
          var toggledExpandIds = symmetricDifference(expandedIds, prevExpandedIds) || [];
          if (onExpand) {
            try {
              for (
                var toggledExpandIds_1 = __values(toggledExpandIds), toggledExpandIds_1_1 = toggledExpandIds_1.next();
                !toggledExpandIds_1_1.done;
                toggledExpandIds_1_1 = toggledExpandIds_1.next()
              ) {
                var id = toggledExpandIds_1_1.value;
                onExpand({
                  element: data[id],
                  isExpanded: expandedIds.has(id),
                  isSelected: selectedIds.has(id),
                  isDisabled: disabledIds.has(id),
                  isHalfSelected: halfSelectedIds.has(id),
                  treeState: state,
                });
              }
            } catch (e_3_1) {
              e_3 = { error: e_3_1 };
            } finally {
              try {
                if (toggledExpandIds_1_1 && !toggledExpandIds_1_1.done && (_a = toggledExpandIds_1.return))
                  _a.call(toggledExpandIds_1);
              } finally {
                if (e_3) throw e_3.error;
              }
            }
          }
        },
        [data, selectedIds, expandedIds, disabledIds, halfSelectedIds, prevExpandedIds, onExpand, state]
      );
      //Update parent if a child changes
      React.useEffect(
        function () {
          var e_4, _a, e_5, _b, e_6, _c;
          if (propagateSelectUpwards && multiSelect) {
            var idsToUpdate = new Set(toggledIds);
            if (lastInteractedWith) {
              idsToUpdate.add(lastInteractedWith);
            }
            var _d = propagateSelectChange(data, idsToUpdate, selectedIds, disabledIds),
              every = _d.every,
              some = _d.some,
              none = _d.none;
            try {
              for (
                var every_1 = __values(every), every_1_1 = every_1.next();
                !every_1_1.done;
                every_1_1 = every_1.next()
              ) {
                var id = every_1_1.value;
                if (!selectedIds.has(id)) {
                  dispatch({
                    type: treeTypes.select,
                    id: id,
                    multiSelect: multiSelect,
                    keepFocus: true,
                    NotUserAction: true,
                    lastInteractedWith: lastInteractedWith,
                  });
                }
              }
            } catch (e_4_1) {
              e_4 = { error: e_4_1 };
            } finally {
              try {
                if (every_1_1 && !every_1_1.done && (_a = every_1.return)) _a.call(every_1);
              } finally {
                if (e_4) throw e_4.error;
              }
            }
            try {
              for (var some_1 = __values(some), some_1_1 = some_1.next(); !some_1_1.done; some_1_1 = some_1.next()) {
                var id = some_1_1.value;
                if (!halfSelectedIds.has(id))
                  dispatch({
                    type: treeTypes.halfSelect,
                    id: id,
                    multiSelect: multiSelect,
                    keepFocus: true,
                    NotUserAction: true,
                    lastInteractedWith: lastInteractedWith,
                  });
              }
            } catch (e_5_1) {
              e_5 = { error: e_5_1 };
            } finally {
              try {
                if (some_1_1 && !some_1_1.done && (_b = some_1.return)) _b.call(some_1);
              } finally {
                if (e_5) throw e_5.error;
              }
            }
            try {
              for (var none_1 = __values(none), none_1_1 = none_1.next(); !none_1_1.done; none_1_1 = none_1.next()) {
                var id = none_1_1.value;
                if (selectedIds.has(id) || halfSelectedIds.has(id))
                  dispatch({
                    type: treeTypes.deselect,
                    id: id,
                    multiSelect: multiSelect,
                    keepFocus: true,
                    NotUserAction: true,
                    lastInteractedWith: lastInteractedWith,
                  });
              }
            } catch (e_6_1) {
              e_6 = { error: e_6_1 };
            } finally {
              try {
                if (none_1_1 && !none_1_1.done && (_c = none_1.return)) _c.call(none_1);
              } finally {
                if (e_6) throw e_6.error;
              }
            }
          }
        },
        [
          data,
          multiSelect,
          propagateSelectUpwards,
          selectedIds,
          expandedIds,
          disabledIds,
          halfSelectedIds,
          lastAction,
          prevSelectedIds,
          toggledIds,
          lastInteractedWith,
        ]
      );
      //Focus
      React.useEffect(
        function () {
          if (lastInteractedWith == null) return;
          else if (tabbableId != null) {
            var tabbableNode = nodeRefs.current[tabbableId];
            focusRef(tabbableNode);
          }
        },
        [tabbableId, nodeRefs, lastInteractedWith]
      );
      return [state, dispatch];
    };

    var TreeView = React__default['default'].forwardRef(function TreeView(_a, ref) {
      var data = _a.data,
        nodeRenderer = _a.nodeRenderer,
        onSelect = _a.onSelect,
        onExpand = _a.onExpand,
        _b = _a.className,
        className = _b === void 0 ? '' : _b,
        _c = _a.multiSelect,
        multiSelect = _c === void 0 ? false : _c,
        _d = _a.propagateSelect,
        propagateSelect = _d === void 0 ? false : _d,
        _e = _a.propagateSelectUpwards,
        propagateSelectUpwards = _e === void 0 ? false : _e,
        _f = _a.propagateCollapse,
        propagateCollapse = _f === void 0 ? false : _f,
        _g = _a.expandOnKeyboardSelect,
        expandOnKeyboardSelect = _g === void 0 ? false : _g,
        _h = _a.togglableSelect,
        togglableSelect = _h === void 0 ? false : _h,
        _j = _a.defaultExpandedIds,
        defaultExpandedIds = _j === void 0 ? [] : _j,
        _k = _a.defaultSelectedIds,
        defaultSelectedIds = _k === void 0 ? [] : _k,
        _l = _a.defaultDisabledIds,
        defaultDisabledIds = _l === void 0 ? [] : _l,
        clickAction = _a.clickAction,
        onBlur = _a.onBlur,
        other = __rest(_a, [
          'data',
          'nodeRenderer',
          'onSelect',
          'onExpand',
          'className',
          'multiSelect',
          'propagateSelect',
          'propagateSelectUpwards',
          'propagateCollapse',
          'expandOnKeyboardSelect',
          'togglableSelect',
          'defaultExpandedIds',
          'defaultSelectedIds',
          'defaultDisabledIds',
          'clickAction',
          'onBlur',
        ]);
      var nodeRefs = React.useRef({});
      var _m = __read(
          useTree({
            data: data,
            defaultExpandedIds: defaultExpandedIds,
            defaultSelectedIds: defaultSelectedIds,
            defaultDisabledIds: defaultDisabledIds,
            nodeRefs: nodeRefs,
            onSelect: onSelect,
            onExpand: onExpand,
            multiSelect: multiSelect,
            propagateSelect: propagateSelect,
            propagateSelectUpwards: propagateSelectUpwards,
          }),
          2
        ),
        state = _m[0],
        dispatch = _m[1];
      propagateSelect = propagateSelect && multiSelect;
      var innerRef = React.useRef();
      if (ref != null) innerRef = ref;
      return React__default['default'].createElement(
        'ul',
        __assign(
          {
            className: baseClassNames.root + ' ' + className,
            style: { margin: '0', padding: '0' },
            role: 'tree',
            'data-epo': 'epo-treeview-' + version,
          },
          { part: 'epo-treeview-' + version },
          {
            'aria-multiselectable': multiSelect,
            ref: innerRef,
            onBlur: function (event) {
              onComponentBlur(event, innerRef.current, function () {
                onBlur &&
                  onBlur({
                    treeState: state,
                    dispatch: dispatch,
                  });
                dispatch({ type: treeTypes.blur });
              });
            },
            onKeyDown: handleKeyDown({
              data: data,
              tabbableId: state.tabbableId,
              expandedIds: state.expandedIds,
              selectedIds: state.selectedIds,
              disabledIds: state.disabledIds,
              halfSelectedIds: state.halfSelectedIds,
              dispatch: dispatch,
              propagateCollapse: propagateCollapse,
              propagateSelect: propagateSelect,
              multiSelect: multiSelect,
              expandOnKeyboardSelect: expandOnKeyboardSelect,
              togglableSelect: togglableSelect,
            }),
          },
          other
        ),
        data[0].children.map(function (x, index) {
          return React__default['default'].createElement(
            Node,
            __assign(
              { key: x, data: data, element: data[x], setsize: data[0].children.length, posinset: index + 1, level: 1 },
              state,
              {
                state: state,
                dispatch: dispatch,
                nodeRefs: nodeRefs,
                baseClassNames: baseClassNames,
                nodeRenderer: nodeRenderer,
                propagateCollapse: propagateCollapse,
                propagateSelect: propagateSelect,
                propagateSelectUpwards: propagateSelectUpwards,
                multiSelect: multiSelect,
                togglableSelect: togglableSelect,
                clickAction: clickAction || clickActions.select,
              }
            )
          );
        })
      );
    });

    var TreeItem = styled('div', function (_a) {
      var $theme = _a.$theme,
        props = __rest(_a, ['$theme']);
      var isSelected = props['aria-selected'] || props.className.indexOf('tree-node--selected') >= 0;
      return __assign(
        __assign(
          { display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: props.disabled ? 0.5 : 1 },
          paddingSize(
            $theme.treeview.treeviewItemPaddingV,
            $theme.treeview.treeviewItemPaddingH,
            $theme.treeview.treeviewItemPaddingV,
            $theme.treeview.treeviewItemPaddingH
          )
        ),
        {
          fontFamily: 'var(--epods--font-base-semibold)',
          cursor: 'pointer',
          color: isSelected ? 'var(--epods--color-text-primary)' : 'var(--epods--color-text-primary)',
          backgroundColor: isSelected ? 'var(--epods--color-bg-active)' : 'var(--epods--color-bg-transparent)',
          borderRightStyle: $theme.treeview.treeviewBorderStyle,
          borderRightWidth: $theme.treeview.treeviewBorderWidth,
          borderRightColor: isSelected ? 'var(--epods--color-bg-highlight-active)' : 'transparent',
          ':hover': {
            backgroundColor: 'var(--epods--color-bg-hover)',
          },
        }
      );
    });
    var TreeItemElement = styled('div', function (_a) {
      var $theme = _a.$theme,
        props = __rest(_a, ['$theme']);
      return {
        marginRight: 'var(--epods--space-inset-s)',
      };
    });

    var TreeView$1 = TreeView;

    function itemStyles(_a) {
      var isactive = _a.isactive,
        $theme = _a.$theme,
        icononly = _a.icononly;
      return {
        position: 'relative',
        // Override button default styles
        borderRadius: 0,
        borderLeft: 0,
        borderTop: 0,
        borderBottom: 0,
        textAlign: 'left',
        width: '100%',
        //minHeight: '54px',
        paddingTop: 'var(--epods--space-inset-s)',
        paddingBottom: 'var(--epods--space-inset-s)',
        //borderRightStyle: 'solid',
        borderRightWidth: '0px',
        paddingRight: 'var(--epods--space-inset-m)',
        paddingLeft: 'var(--epods--space-inset-m)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        backgroundColor:
          isactive === 'true' ? 'var(--epods--color-bg-toggle-active)' : 'var(--epods--color-bg-tertiary)',
        //borderRightColor: isactive === 'true' ? 'var(--epods--color-bg-primary)' : 'var(--epods--color-bg-tertiary)',
        boxShadow: isactive === 'true' ? '-5px 0px 0px 0px var(--epods--color-bg-primary) inset' : 'none',
        color:
          isactive === 'true' ? 'var(--epods--color-text-primary-action)' : 'var(--epods--color-text-button-tertiary)',
        fontSize: 'var(--epods--font-size-h5)',
        fontFamily: 'var(--epods--font-base-semibold)',
        fontWeight: 'normal',
        lineHeight: 'var(--epods--line-height-h5)',
        textDecoration: 'none',
        ':hover': {
          textDecoration: 'none',
          color:
            isactive === 'true'
              ? 'var(--epods--color-text-button-tertiary)'
              : 'var(--epods--color-text-button-tertiary-hover)',
          boxShadow: isactive === 'true' ? '-5px 0px 0px 0px var(--epods--color-bg-primary) inset' : 'none',
          //borderRightColor: isactive === 'true' ? 'var(--epods--color-bg-primary)' : 'var(--epods--color-bg-toggle-hover)',
          backgroundColor: 'var(--epods--color-bg-toggle-hover)',
        },
        ':focus': __assign(__assign({}, focusRingOutline), {
          outlineOffset: '-2px',
          borderRadius: 'var(--epods--border-radius)',
        }),
      };
    }
    var STYLES = {
      CONTAINER: {
        display: 'flex',
        height: '100%',
        flexDirection: 'column',
        backgroundColor: 'var(--epods--color-bg)',
      },
      SCROLLABLE_CONTAINER: {
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
      },
      GROUP_LIST: {
        // unstyled list
        margin: 0,
        padding: 0,
        listStyle: 'none',
      },
      GROUP: {
        backgroundColor: 'var(--epods--color-bg)',
        // trick to make "fake" borders collapse
        marginTop: '1px',
      },
      LAST_GROUP: {
        marginTop: 'auto',
      },
      ICON: {
        width: Theme.sizing.scale650,
        height: Theme.sizing.scale650,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'inherit',
      },
      ICON_WITH_TEXT: {
        marginRight: Theme.sizing.scale300,
      },
      LABEL: {
        // text overflow ellipsis
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        overflowX: 'hidden',
        fontFamily: 'inherit',
        color: 'inherit',
      },
      COLLAPSE_BUTTON_CONTAINER: {
        // trick to make "fake" borders collapse
        marginTop: '1px',
      },
    };

    var StyledSidebarItem = baseui.styled('a', itemStyles);
    var StyledSidebarItemAsButton = baseui.styled('button', itemStyles);
    var SidebarItem = function (_a) {
      var _b = _a.as,
        as = _b === void 0 ? 'a' : _b,
        _c = _a.hasTooltip,
        hasTooltip = _c === void 0 ? true : _c,
        _d = _a.isCollapsible,
        isCollapsible = _d === void 0 ? true : _d,
        icon = _a.icon,
        isactive = _a.isactive,
        children = _a.children,
        rest = __rest(_a, ['as', 'hasTooltip', 'isCollapsible', 'icon', 'isactive', 'children']);
      var _e = __read(baseui.useStyletron(), 1),
        css = _e[0];
      var isCollapsed = React__default['default'].useContext(SidebarContext).isCollapsed;
      var Component =
        as === 'a' ? StyledSidebarItem : as === 'button' ? StyledSidebarItemAsButton : baseui.styled(as, itemStyles);
      var Item = function (props) {
        var _a;
        return React__default['default'].createElement(
          Component,
          // ref={ref}
          __assign(
            {
              // ref={ref}
              icon: icon,
              isactive: isactive,
              icononly: isCollapsible
                ? (_a = isCollapsible) === null || _a === void 0
                  ? void 0
                  : _a.toString()
                : 'false',
            },
            isactive === 'true' ? { 'aria-current': 'location' } : {},
            { 'data-epo': 'epo-sidebar-item' },
            props,
            rest
          ),
          icon
            ? React__default['default'].createElement(MIcon, {
                icon: icon,
                size: 'small',
                className: css(__assign(__assign({}, STYLES.ICON), isCollapsed ? {} : STYLES.ICON_WITH_TEXT)),
              })
            : null,
          React__default['default'].createElement(
            'span',
            {
              className: css(__assign(__assign({}, STYLES.LABEL), { color: 'inherit' })),
              hidden: isCollapsible ? isCollapsed : false,
            },
            children
          )
        );
      };
      if (hasTooltip && isCollapsed) {
        return React__default['default'].createElement(
          StatefulTooltip$1,
          {
            ignoreBoundary: true,
            content: children,
            autoFocus: false,
            focusLock: false,
            returnFocus: false,
            placement: 'right',
          },
          React__default['default'].createElement('div', null, React__default['default'].createElement(Item, null))
        );
      }
      return React__default['default'].createElement(Item, null);
    };
    var SidebarContext = React__default['default'].createContext({
      isCollapsed: false,
    });
    function useDidUpdateEffect(fn, inputs) {
      var didMountRef = React__default['default'].useRef(false);
      React__default['default'].useEffect(
        function () {
          if (didMountRef.current) fn();
          else didMountRef.current = true;
        },
        [fn]
      );
    }
    var CustomSidebar = function (_a) {
      var _b, _c;
      var _d = _a.defaultIsCollapsed,
        defaultIsCollapsed = _d === void 0 ? true : _d,
        bottomGroup = _a.bottomGroup,
        children = _a.children,
        onIsCollapsedChange = _a.onIsCollapsedChange,
        _e = _a.widthExpanded,
        widthExpanded = _e === void 0 ? '380px' : _e,
        _f = _a.collapseButtonPlacement,
        collapseButtonPlacement = _f === void 0 ? 'bottom' : _f,
        _g = _a.hideCollapseButton,
        hideCollapseButton = _g === void 0 ? false : _g,
        _h = _a.asOverlay,
        asOverlay = _h === void 0 ? false : _h,
        rest = __rest(_a, [
          'defaultIsCollapsed',
          'bottomGroup',
          'children',
          'onIsCollapsedChange',
          'widthExpanded',
          'collapseButtonPlacement',
          'hideCollapseButton',
          'asOverlay',
        ]);
      var _j = __read(baseui.useStyletron(), 1),
        css = _j[0];
      var className = rest.className,
        restWithoutClassName = __rest(rest, ['className']);
      var _k = __read(React__default['default'].useState(defaultIsCollapsed), 2),
        isCollapsed = _k[0],
        setIsCollapsed = _k[1];
      var _l = __read(React__default['default'].useState(asOverlay), 2),
        isHoverActive = _l[0],
        setIsHoverActive = _l[1];
      var _m = __read(React__default['default'].useState(!asOverlay), 2),
        isContentPushed = _m[0],
        setIsContentPushed = _m[1];
      var collapseButton = React__default['default'].useRef();
      if (!children && !bottomGroup) {
        throw new Error('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
      }
      var onClickPinButton = function () {
        /**
         * When hover is not active then content is pushed and the sidebar stays
         */
        var collapseState = isHoverActive ? false : !isCollapsed;
        setIsCollapsed(collapseState);
        setIsHoverActive(false);
        /**
         * Needed only when content is pushed. e.g. You don't need to push if you don't
         * have overlay active. Content is pushed by default
         */
        if (asOverlay) {
          setIsContentPushed(!isContentPushed);
        }
      };
      var onMouseEnter = function () {
        if (!isContentPushed) {
          setIsCollapsed(false);
          setIsHoverActive(true);
        }
      };
      var onMouseLeave = function () {
        if (!isContentPushed) {
          setIsCollapsed(true);
          setIsHoverActive(false);
        }
      };
      useDidUpdateEffect(function () {
        var _a;
        if (collapseButton.current) {
          // @ts-ignore
          (_a = Array.from(collapseButton.current.childNodes)[0]) === null || _a === void 0 ? void 0 : _a.focus();
        }
        onIsCollapsedChange && onIsCollapsedChange(isCollapsed);
      });
      /**
       * To create space for Pin button
       */
      var sidebarContainerHeight = {
        height: asOverlay ? 'calc(100% - 33px)' : '100%',
      };
      var parentClassName = isContentPushed
        ? css(sidebarContainerHeight)
        : css(__assign({ position: 'relative', width: '52px' }, sidebarContainerHeight));
      var OverlayButton = StyledSidebarItemAsButton;
      var overShadow = function () {
        console.log(isCollapsed);
        return isContentPushed ? 'none' : asOverlay && !isCollapsed ? 'var(--epods--box-shadow-fifth-right)' : 'none';
      };
      return React__default['default'].createElement(
        SidebarContext.Provider,
        {
          value: {
            isCollapsed: isCollapsed,
          },
        },
        React__default['default'].createElement(
          FocusManager,
          { direction: ArrowDirection.UpDown, whitelistSelector: "[data-epo='epo-sidebar-item']" },
          React__default['default'].createElement(
            'div',
            { 'data-epo': 'epo-sidebar', className: parentClassName },
            React__default['default'].createElement(
              'div',
              __assign(
                {
                  className:
                    css(
                      __assign(
                        __assign(
                          __assign(
                            __assign(
                              __assign(__assign({}, STYLES.CONTAINER), {
                                width: isCollapsed ? 'auto' : widthExpanded,
                                position: 'relative',
                                overflow: 'visible',
                              }),
                              borderColor('var(--epods--color-border-light)')
                            ),
                            { borderStyle: 'solid' }
                          ),
                          borderWidth('var(--epods--border-width)')
                        ),
                        {
                          /* boxShadow:
                                isCollapsed && isHoverActive ? '0px 16px 32px rgba(69, 90, 100, 0.3)' : 'none', */
                          //boxShadow: asOverlay ? 'var(--epods--box-shadow-fifth-right)' : 'none',
                          //':hover': { boxShadow: overShadow() },
                          boxShadow: overShadow(),
                        }
                      )
                    ) +
                    (' ' + (className || '') + '\t'),
                  onMouseEnter: onMouseEnter,
                  onMouseLeave: onMouseLeave,
                },
                restWithoutClassName
              ),
              !asOverlay &&
                !hideCollapseButton &&
                collapseButtonPlacement === 'top' &&
                React__default['default'].createElement(
                  'div',
                  { ref: collapseButton, className: css(STYLES.COLLAPSE_BUTTON_CONTAINER) },
                  React__default['default'].createElement(
                    SidebarItem,
                    {
                      as: 'button',
                      icon: isCollapsed && isHoverActive ? 'navigate_next' : 'navigate_before',
                      icononly: (_b = isCollapsed) === null || _b === void 0 ? void 0 : _b.toString(),
                      onClick: function () {
                        setIsCollapsed(!isCollapsed);
                        setIsHoverActive(false);
                      },
                      'aria-pressed': isCollapsed,
                      'aria-label': 'collapse',
                      'data-epo': 'epo-sidebar-collapse',
                    },
                    isCollapsed && isHoverActive ? 'Expand' : 'Collapse'
                  )
                ),
              React__default['default'].createElement('div', { className: css(STYLES.SCROLLABLE_CONTAINER) }, children),
              React__default['default'].createElement(
                'div',
                { className: css(STYLES.LAST_GROUP) },
                bottomGroup,
                !asOverlay &&
                  !hideCollapseButton &&
                  collapseButtonPlacement === 'bottom' &&
                  React__default['default'].createElement(
                    'div',
                    { ref: collapseButton, className: css(STYLES.COLLAPSE_BUTTON_CONTAINER) },
                    React__default['default'].createElement(
                      SidebarItem,
                      {
                        as: 'button',
                        icon: isHoverActive || isCollapsed ? 'navigate_next' : 'navigate_before',
                        icononly: (_c = isCollapsed) === null || _c === void 0 ? void 0 : _c.toString(),
                        onClick: onClickPinButton,
                        'aria-pressed': isCollapsed,
                        'aria-label': 'collapse',
                        'data-epo': 'epo-sidebar-collapse',
                      },
                      isCollapsed ? 'Expand' : 'Collapse'
                    )
                  )
              )
            )
          ),
          asOverlay
            ? React__default['default'].createElement(
                OverlayButton,
                {
                  className: 'border border-light border-top-0 ' + css({ justifyContent: 'flex-end' }),
                  onClick: onClickPinButton,
                  onMouseEnter: onMouseEnter,
                  onMouseLeave: onMouseLeave,
                },
                React__default['default'].createElement(MIcon, {
                  icon: isContentPushed ? 'keyboard_arrow_left' : 'keyboard_arrow_right',
                  color: 'var(--epods--color-text-primary)',
                  size: 'small',
                })
              )
            : React__default['default'].createElement('span', null)
        )
      );
    };

    var Sidebar = CustomSidebar;

    var sidebarWrapperCollapsed = function (hasSubItems) {
      return {
        display: 'flex',
        flexFlow: 'column nowrap',
        justifyContent: 'space-between',
        backgroundColor: 'var(--epods--color-white)',
        width: hasSubItems ? 'inherit' : null,
        height: '100%',
      };
    };
    var sidebarTitle = {
      flexGrow: 0,
    };
    var sidebarTopItems = {
      flexGrow: 1,
      maxHeight: '100%',
      overflowX: 'hidden',
      overflowY: 'auto',
    };
    var sidebarTopList = function () {
      return {
        minHeight: '100%',
        maxHeight: '100%',
      };
    };
    var sidebarBottomItems = {
      flexGrow: 0,
      borderTop: '1px solid #f2f2f2',
    };
    var sidbarCollapse = {
      borderTop: '1px solid #f2f2f2',
    };
    var sidebarWrapperExpanded = function (alignItems) {
      return {
        display: 'flex',
        flexFlow: 'column nowrap',
        backgroundColor: 'var(--epods--color-white)',
        width: '100%',
        height: '100%',
        textAlign: alignItems,
      };
    };
    var sidebarItem = function (collapsed) {
      return {
        borderRight: '4px solid transparent',
        height: 'var(--epods--sidebar-item-height)',
        display: 'flex',
        justifyContent: collapsed ? 'flex-start' : 'center',
        alignItems: 'center',
        position: 'relative',
        ':hover': {
          backgroundColor: 'var(--epods--item-hover)',
          borderRight: 'var(--epods--item-hover)',
        },
      };
    };
    var sidebarItemSelected = function (collapsed) {
      return {
        backgroundColor: 'var(--epods--color-sidebar-selected-border-left) !important',
        borderRight: '4px solid var(--epods--color-sidebar-selected-border-right)',
        height: 'var(--epods--sidebar-item-height)',
        display: 'flex',
        justifyContent: collapsed ? '' : 'center',
        alignItems: 'center',
        position: 'relative',
        ':hover': {
          backgroundColor: 'var(--epods--color-sidebar-selected-border-left) !important',
          borderRight: '4px solid var(--epods--color-sidebar-selected-border-right) !important',
        },
      };
    };
    var title = {
      color: 'var(--epods--color-text-brand-dark)',
      margin: 'var(--epods--space-inset-m) var(--epods--space-inset-m)',
    };
    var separator = function (collapsed) {
      return {
        width: collapsed ? '100%' : 'calc(100% - 2 * var(--epods--space-inset-s))',
        border: 'solid 1px #9daab1',
        margin: collapsed ? '0px 0px' : '0px 0px 0px calc(var(--epods--space-inset-s))',
        borderWidth: '1px 0 0 0',
      };
    };

    var linkContainer = { display: 'flex' };
    var linkBaseStyle = function (props) {
      return {
        fontFamily: props.bold ? 'var(--epods--font-base-semibold)' : 'var(--epods--font-base)',
        textDecoration: props.removeUnderline ? 'none' : 'inherit',
        fontSize: 'var(--epods--font-size-p)',
        lineSize: 'var(--epods--line-height-h3)',
        color: 'var(--epods--color-text-primary-action)',
        ':hover': {
          lineSize: 'var(--epods--line-height-breadcrumbs)',
          cursor: 'pointer',
          color: 'var(--epods--color-background-btn-primary-active)',
          textDecoration: 'underline',
        },
        ':visited': {
          color: 'var(--epods--color-text-primary-action)',
          ':hover': {
            cursor: 'var(--epods--property-pointer)',
            color: 'var(--epods--color-background-btn-primary-active)',
            textDecoration: 'underline',
          },
        },
      };
    };
    var linkBaseStyleDisabled = {
      fontFamily: 'var(--epods--font-base)',
      fontSize: 'var(--epods--font-size-p)',
      lineSize: 'var(--epods--line-height-h3)',
      color: 'var(--epods--color-btn-primary-disabled)',
      pointerEvents: 'none',
      ':hover': {
        lineSize: 'var(--epods--line-height-breadcrumbs)',
        cursor: 'default',
        color: 'var(--epods--color-btn-primary-disabled)',
        textDecoration: 'underline',
      },
      ':visited': {
        color: 'var(--epods--color-text-primary-action)',
        ':hover': {
          cursor: 'default',
          color: 'var(--epods--color-btn-primary-disabled)',
          textDecoration: 'underline',
        },
      },
    };
    var linkSideBarStyle = {
      paddingTop: 'var(--epods--space-inset-s)',
      paddingBottom: 'var(--epods--space-inset-s)',
      fontFamily: 'var(--epods--font-base-semibold)',
      fontSize: 'var(--epods--font-size-p)',
      lineSize: 'var(--epods--line-height-h3)',
      color: 'var(--epods--color-black)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      textDecoration: 'none',
      ':hover': {
        lineSize: 'var(--epods--line-height-breadcrumbs)',
        cursor: 'pointer',
        color: 'var(--epods--color-black)',
        textDecoration: 'none',
      },
      ':visited': {
        color: 'var(--epods--color-black)',
        ':hover': {
          cursor: 'var(--epods--property-pointer)',
          color: 'var(--epods--color-black)',
          textDecoration: 'none',
        },
      },
    };
    var itemContainer = function (collapsed) {
      return collapsed ? { flex: '1', minWidth: '0', display: 'flex', alignItems: 'center', position: 'relative' } : {};
    };
    var labelLinkSidebar = function (labelEnded) {
      return {
        whiteSpace: 'nowrap',
        lineHeight: 'var(--epods--font-size-h4)',
        paddingRight: labelEnded ? 'var(--epods--space-inset-xs)' : 0,
      };
    };
    var iconBeforeStyles$1 = function (htmlFor, label, iconAfter) {
      if (htmlFor === void 0) {
        htmlFor = '';
      }
      if (label === void 0) {
        label = '';
      }
      return htmlFor === 'sideBar' && !label && iconAfter
        ? { paddingRight: 0, paddingLeft: 0, display: 'flex', alignItems: 'center' }
        : { paddingTop: 0, paddingBottom: 0, display: 'flex', alignItems: 'center' };
    };
    var indentFromWrapper = '-15px';
    var iconAfterContainer = function (_a) {
      var $itemHasLabel = _a.$itemHasLabel;
      return $itemHasLabel
        ? // has label - icon right after the label
          { marginLeft: 'auto' }
        : // no label - icon has fixed position
          { position: 'absolute', right: indentFromWrapper, top: '50%', transform: 'translateY(-50%)' };
    };

    var sizes$1 = {
      'x-small': 'var(--epods--icon-x-small)',
      small: 'var(--epods--icon-small)',
      medium: 'var(--epods--icon-medium)',
      large: 'var(--epods--icon-large)',
      'x-large': 'var(--epods--icon-x-large)',
    };
    var colors$1 = {
      validated: 'var(--epods--color-signal-success-icon)',
      error: 'var(--epods--color-signal-error-icon)',
      warning: 'var(--epods--color-signal-warning-icon)',
      information: 'var(--epods--color-signal-info-icon)',
    };
    var iconBaseStyle = {
      display: 'flex',
      alignItem: 'center',
    };
    var cleanIconStyle = {
      paddingTop: '0',
      paddingBottom: '0',
      paddingLeft: '0',
      paddingRight: '0',
      display: 'flex',
      alignItem: 'center',
    };
    var sidebarIconStyle = {
      paddingTop: 'var(--epods--space-inset-xxs)',
      paddingBottom: 'var(--epods--space-inset-xxs)',
      paddingLeft: 'var(--epods--space-inset-s)',
      paddingRight: 'var(--epods--space-inset-s)',
    };
    var tagIconStyle = {
      lineHeight: '100%',
      verticalAlign: 'sub',
      paddingTop: '0',
      paddingBottom: '0',
      paddingLeft: '0',
      paddingRight: '0',
      marginTop: '-1px',
    };
    var buttonIconStyleBefore = {
      verticalAlign: 'middle',
      paddingTop: '0',
      paddingBottom: '0',
      paddingLeft: 'var(--epods--space-inset-xs)',
      paddingRight: 'var(--epods--space-inset-s)',
    };
    var buttonIconStyleAfter = {
      verticalAlign: 'middle',
      paddingTop: '0',
      paddingBottom: '0',
      paddingLeft: 'var(--epods--space-inset-s)',
      paddingRight: 'var(--epods--space-inset-xs)',
    };
    var buttonOnlyIconStyle = {
      paddingTop: '0',
      paddingBottom: '0',
      paddingLeft: '0',
      paddingRight: '0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };
    var notificationIconStyle = {
      lineHeight: '50px',
    };
    var dialogIconStyle = {
      verticalAlign: 'middle',
      paddingTop: '0px',
      paddingBottom: '0px',
      paddingLeft: '0',
      paddingRight: 'var(--epods--space-inset-m)',
      margin: '0',
      lineHeight: 'var(--epods--line-height-h3)',
    };
    var svgStyles = function (props) {
      var iconStyles;
      var iconSize;
      var iconColor = 'var(--epods--color-black)';
      switch (props.for) {
        case 'tag':
          iconStyles = tagIconStyle;
          iconSize = 'var(--epods--icon-x-small)';
          break;
        case 'buttonBefore':
          iconStyles = buttonIconStyleBefore;
          iconSize = 'var(--epods--icon-small)';
          break;
        case 'buttonAfter':
          iconStyles = buttonIconStyleAfter;
          iconSize = 'var(--epods--icon-small)';
          break;
        case 'onlyIconButton':
        case 'checkboxInset':
          iconStyles = buttonOnlyIconStyle;
          iconSize = 'var(--epods--icon-small)';
          break;
        case 'notification':
          iconStyles = notificationIconStyle;
          iconSize = 'var(--epods--icon-x-large)';
          break;
        case 'dialog':
          iconStyles = dialogIconStyle;
          iconSize = 'var(--epods--icon-large)';
          iconColor = 'var(--epods--color-brand-grey)';
          break;
        case 'sideBar':
          iconStyles = sidebarIconStyle;
          iconSize = 'var(--epods--icon-small)';
          break;
        case 'clean':
          iconStyles = cleanIconStyle;
          iconSize = 'var(--epods--icon-small)';
          break;
        default:
          iconStyles = iconBaseStyle;
          iconSize = 'var(--epods--icon-small)';
          break;
      }
      return {
        iconStyles: __assign(__assign({}, iconStyles), props.style),
        iconSize: iconSize,
        iconColor: iconColor,
      };
    };

    /* eslint-disable @typescript-eslint/camelcase */
    var ICONS = {
      '3d_rotation':
        'M256 512c134 0 244 -103 255 -234h-32c-7 80 -57 147 -127 180l-29 -28l-81 81zM353 260c0 34.9356 -13.6691 57 -47 57h-20v-123h19c25.6434 0 40.2719 13.9518 46 34c2 7 2 15 2 24v8zM306 341c38.1819 0 60.9327 -19.3318 72 -47c4 -10 5 -22 5 -34v-8c0 -26.4057 -7.57104 -45.571 -21 -59c-13.4122 -13.4122 -30.5519 -22 -57 -22h-49v170h50zM207 258c15.3033 -6.12131 28 -18.2465 28 -39c0 -8 -2 -14 -5 -20s-6 -12 -11 -16c-9.37815 -7.50252 -23.5479 -12 -40 -12c-31.0959 0 -54 15.7441 -54 47h27c0 -15.4518 11.6022 -25 27 -25c17.8699 0 28 8.53939 28 27c0 18.8434 -12.3951 27 -31 27h-16v22h16c17.3039 0 29 8.03066 29 25c0 16.5246 -8.84017 25 -26 25c-14.4441 0 -25 -8.58131 -25 -23h-28c0 14.8936 7.55163 24.5516 15 32c9.92709 7.94167 20.8987 13 38 13c25.6475 0 40.3859 -9.7718 49 -27c3 -6 4 -12 4 -20c0 -18.1878 -12.3353 -29.6677 -25 -36zM160 54l29 28l81 -81l-14 -1c-134 0 -244 104 -255 235h32c8 -80 57 -148 127 -181z',
      ac_unit:
        'M469 277v-42h-89l69 -69l-30 -31l-99 100h-43v-43l100 -99l-31 -30l-69 69v-89h-42v89l-69 -69l-31 30l100 99v43h-43l-99 -100l-30 31l69 69h-89v42h89l-69 69l30 31l99 -100h43v43l-100 99l31 30l69 -69v89h42v-89l69 69l31 -30l-100 -99v-43h43l99 100l30 -31l-69 -69h89z',
      access_alarm:
        'M256 85c83 0 149 67 149 150s-66 149 -149 149s-149 -66 -149 -149s66 -150 149 -150zM256 427c106 0 192 -86 192 -192s-86 -192 -192 -192s-192 86 -192 192s86 192 192 192zM267 341v-112l85 -50l-16 -26l-101 60v128h32zM168 440l-98 -82l-27 32l98 82zM469 390l-27 -33l-98 83l27 32z',
      access_alarms:
        'M256 85c83 0 149 67 149 150s-66 149 -149 149s-149 -66 -149 -149s66 -150 149 -150zM256 427c107 0 192 -85 192 -192s-85 -192 -192 -192s-192 85 -192 192s85 192 192 192zM267 341v-113l85 -51l-17 -26l-100 62v128h32zM169 439l-99 -81l-27 32l98 81zM469 390l-27 -32l-99 84l28 32z',
      access_time:
        'M267 363v-112l96 -57l-16 -27l-112 68v128h32zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      accessibility:
        'M448 320h-128v-277h-43v128h-42v-128h-43v277h-128v43h384v-43zM256 469c23 0 43 -19 43 -42s-20 -43 -43 -43s-43 20 -43 43s20 42 43 42z',
      accessible:
        'M274 128h44c-10 -49 -53 -85 -105 -85c-59 0 -106 47 -106 106c0 52 36 95 85 105v-44c-25 -9 -43 -33 -43 -61c0 -35 29 -64 64 -64c28 0 52 18 61 43zM213 318c0 29.9891 33.3578 56.5098 64 39h1v-1c5 -2 9 -5 13 -9l28 -31c21 -23 53 -39 86 -39v-42c-37 0 -78 18 -106 41v-73h64c23 0 42 -20 42 -43v-117h-42v106h-107c-23 0 -43 20 -43 43v126zM213 427c0 24 19 42 43 42s43 -18 43 -42s-19 -43 -43 -43s-43 19 -43 43z',
      account_balance:
        'M245 491l203 -107v-43h-405v43zM341 299h64v-150h-64v150zM43 43v64h405v-64h-405zM213 299h64v-150h-64v150zM85 299h64v-150h-64v150z',
      account_balance_wallet:
        'M341 224c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM256 171v170h213v-170h-213zM448 128v-21c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h298c23 0 43 -20 43 -43v-21h-192c-24 0 -43 -20 -43 -43v-170c0 -23 19 -43 43 -43h192z',
      account_box:
        'M128 149v-21h256v21c0 43 -85 66 -128 66s-128 -23 -128 -66zM320 320c0 35 -29 64 -64 64s-64 -29 -64 -64s29 -64 64 -64s64 29 64 64zM64 405c0 23 19 43 43 43h298c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298z',
      account_circle:
        'M256 102c53 0 100 28 128 69c-1 42 -86 66 -128 66c-43 0 -127 -24 -128 -66c28 -41 75 -69 128 -69zM256 405c-35 0 -64 -29 -64 -64s29 -64 64 -64s64 29 64 64s-29 64 -64 64zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      adb: 'M320 320c12 0 21 9 21 21s-9 22 -21 22s-21 -10 -21 -22s9 -21 21 -21zM192 320c12 0 21 9 21 21s-9 22 -21 22s-21 -10 -21 -22s9 -21 21 -21zM344 419c37 -27 61 -71 61 -120v-22h-298v22c0 49 24 93 61 120l-45 45l18 17l49 -49c20 10 42 16 66 16s46 -6 66 -16l49 49l18 -17zM107 171v85h298v-85c0 -83 -66 -150 -149 -150s-149 67 -149 150z',
      add: 'M405 235h-128v-128h-42v128h-128v42h128v128h42v-128h128v-42z',
      add_a_photo:
        'M209 213c0 38 30 69 68 69s69 -31 69 -69s-31 -68 -69 -68s-68 30 -68 68zM277 107c59 0 107 47 107 106s-48 107 -107 107s-106 -48 -106 -107s47 -106 106 -106zM128 299v64h64v64h149l39 -43h68c23 0 43 -20 43 -43v-256c0 -23 -20 -42 -43 -42h-341c-23 0 -43 19 -43 42v214h64zM64 427v64h43v-64h64v-43h-64v-64h-43v64h-64v43h64z',
      add_alarm:
        'M277 320v-64h64v-43h-64v-64h-42v64h-64v43h64v64h42zM256 85c83 0 149 67 149 150s-66 149 -149 149s-149 -66 -149 -149s66 -150 149 -150zM256 427c106 0 192 -86 192 -192s-86 -192 -192 -192s-192 86 -192 192s86 192 192 192zM469 390l-27 -33l-98 83l27 32zM168 440l-98 -82l-27 32l98 82z',
      add_alert:
        'M341 234v43h-64v64h-42v-64h-64v-43h64v-64h42v64h64zM403 153l45 -45v-23h-384v23l45 45v124c0 69 48 128 113 143v15c0 19 15 34 34 34s34 -15 34 -34v-15c65 -15 113 -74 113 -143v-124zM214 64h84c0 -23 -19 -43 -42 -43s-42 20 -42 43z',
      add_box:
        'M363 235v42h-86v86h-42v-86h-86v-42h86v-86h42v86h86zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h298z',
      add_circle:
        'M363 235v42h-86v86h-42v-86h-86v-42h86v-86h42v86h86zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      add_circle_outline:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM277 363v-86h86v-42h-86v-86h-42v86h-86v42h86v86h42z',
      add_location:
        'M341 299v42h-64v64h-42v-64h-64v-42h64v-64h42v64h64zM256 469c82 0 149 -67 149 -149c0 -112 -149 -277 -149 -277s-149 165 -149 277c0 82 67 149 149 149z',
      add_shopping_cart:
        'M153 197c0 -3 2 -5 5 -5h247v-43h-256c-23 0 -42 20 -42 43c0 7 2 14 5 20l29 53l-77 162h-43v42h70c13.5017 -28.165 26.8327 -56.5006 40 -85c17.0313 -35.6353 33.8016 -71.5317 51 -107h150c27.393 49.9404 55.2665 99.4002 82 150l37 -21l-82 -149c-7 -13 -21 -22 -37 -22h-159l-19 -35zM363 128c23 0 42 -20 42 -43s-19 -42 -42 -42s-43 19 -43 42s20 43 43 43zM149 128c23 0 43 -20 43 -43s-20 -42 -43 -42s-42 19 -42 42s19 43 42 43zM235 320v64h-64v43h64v64h42v-64h64v-43h-64v-64h-42z',
      add_to_photos:
        'M405 277v43h-85v85h-43v-85h-85v-43h85v-85h43v85h85zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h256zM85 384v-299h299v-42h-299c-23 0 -42 19 -42 42v299h42z',
      add_to_queue:
        'M341 299v-43h-64v-64h-42v64h-64v43h64v64h42v-64h64zM448 149v256h-384v-256h384zM448 448c23 0 43 -19 43 -43l-1 -256c0 -23 -19 -42 -42 -42h-107v-43h-170v43h-107c-24 0 -43 19 -43 42v256c0 24 19 43 43 43h384z',
      adjust:
        'M320 256c0 -35 -29 -64 -64 -64s-64 29 -64 64s29 64 64 64s64 -29 64 -64zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      airline_seat_flat:
        'M152 254c-25 -25 -65 -26 -90 -1s-26 65 -1 90s65 26 90 1s26 -65 1 -90zM43 213h426v-42h-128v-43h-170v43h-128v42zM469 277v-42h-277v128h192c47 0 85 -39 85 -86z',
      airline_seat_flat_angled:
        'M156 294c-32 -15 -71 -2 -86 30s-2 71 30 86s71 2 86 -30s2 -71 -30 -86zM32 253l15 40l405 -146l-14 -40l-97 34v-34h-170v96zM475 207l-15 -40l-264 95l45 121l182 -66c45 -16 68 -65 52 -110z',
      airline_seat_individual_suite:
        'M405 363c47 0 86 -39 86 -86v-128h-470v214h43v-150h171v150h170zM149 235c-35 0 -64 29 -64 64s29 64 64 64s64 -29 64 -64s-29 -64 -64 -64z',
      airline_seat_legroom_extra:
        'M487 144c9 -16 1 -36 -15 -44l-79 -36l-73 149h-149c-35 0 -64 29 -64 64v171h128v-128h75c16 0 31 -9 38 -24l72 -149l24 11c16 7 35 1 43 -14zM85 256c0 -35 29 -64 64 -64h128v-43h-128c-59 0 -106 48 -106 107v192h42v-192z',
      airline_seat_legroom_normal:
        'M437 128c18 0 32 -14 32 -32s-14 -32 -32 -32h-96v149h-149c-35 0 -64 29 -64 64v171h128v-128h107c23 0 42 -20 42 -43v-149h32zM107 256c0 -35 29 -64 64 -64h128v-43h-128c-59 0 -107 48 -107 107v192h43v-192z',
      airline_seat_legroom_reduced:
        'M107 256c0 -35 29 -64 64 -64h85v-43h-85c-59 0 -107 48 -107 107v192h43v-192zM426 102c4 -20 -11 -38 -31 -38h-96v64l21 85h-128c-35 0 -64 29 -64 64v171h128v-128h107c23 0 42 -20 42 -43l-42 -149h30c16 0 30 -11 33 -26z',
      airline_seat_recline_extra:
        'M346 192l123 -96l-32 -32l-81 64h-146c-31 0 -57 22 -63 52l-29 126c-4 26 13 51 39 56h1c15.1794 2.16848 28.3139 -2.05108 37 -9l35 -27c27 -21 65 -34 100 -27v-46c-40 -7 -76 7 -110 26l22 -87h104zM341 107v-43h-150c-53 0 -98 38 -106 90l-42 209h42l42 -202c5 -31 32 -54 64 -54h150zM114 392c-19 14 -23 40 -10 59s40 24 59 11c19 -14 24 -41 11 -60c-14 -19 -41 -23 -60 -10z',
      airline_seat_recline_normal:
        'M427 84l-31 -31l-75 75h-108c-35 0 -64 29 -64 64v123c0 26 22 48 48 48h1c14.8367 0 27.399 -8.39902 35 -16l30 -33c23 -25 65 -43 100 -43v-47c-41 0 -88 22 -118 47v-79h74zM128 171c0 -35 29 -64 64 -64h128v-43h-128c-59 0 -107 48 -107 107v192h43v-192zM162 397c-17 17 -17 43 0 60s43 17 60 0s17 -43 0 -60s-43 -17 -60 0z',
      airplanemode_active:
        'M217 320zM448 171l-171 53v-117l43 -32v-32l-75 21l-74 -21v32l42 32v117l-170 -53v42l170 107v117c0 18 14 32 32 32s32 -14 32 -32v-117l171 -107v-42z',
      airplanemode_inactive:
        'M64 400l27 27l336 -336l-27 -27l-123 122v-79l43 -32v-32l-75 21l-74 -21v32l42 32v117l-170 -53v42l127 80zM277 320l171 -107v-42l-68 21l-167 167v78c0 18 14 32 32 32s32 -14 32 -32v-117z',
      airplay:
        'M448 448c23 0 43 -20 43 -43v-256c0 -23 -20 -42 -43 -42h-85v42h85v256h-384v-256h85v-42h-85c-23 0 -43 19 -43 42v256c0 23 20 43 43 43h384zM128 43l128 128l128 -128h-256z',
      airport_shuttle:
        'M320 277h107l-86 86h-21v-86zM373 139c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM277 277v86h-85v-86h85zM128 139c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM64 277h85v86h-85v-86zM363 405l128 -128v-106h-54c0 -35 -29 -64 -64 -64s-64 29 -64 64h-117c0 -35 -29 -64 -64 -64s-64 29 -64 64h-43v192c0 24 20 42 43 42h299z',
      alarm:
        'M256 85c83 0 149 67 149 150s-66 149 -149 149s-149 -66 -149 -149s66 -150 149 -150zM256 427c106 0 192 -86 192 -192s-86 -192 -192 -192s-192 86 -192 192s86 192 192 192zM267 341v-112l85 -50l-16 -26l-101 60v128h32zM168 440l-98 -82l-27 32l98 82zM469 390l-27 -33l-98 83l27 32z',
      alarm_add:
        'M277 320v-64h64v-43h-64v-64h-42v64h-64v43h64v64h42zM256 85c83 0 149 67 149 150s-66 149 -149 149s-149 -66 -149 -149s66 -150 149 -150zM256 427c106 0 192 -86 192 -192s-86 -192 -192 -192s-192 86 -192 192s86 192 192 192zM469 390l-27 -33l-98 83l27 32zM168 440l-98 -82l-27 32l98 82z',
      alarm_off:
        'M171 442l-18 -15l-31 30l19 15zM351 120l-210 210c-21 -26 -34 -59 -34 -95c0 -83 66 -150 149 -150c36 0 69 14 95 35zM62 463c131.276 -131.057 262.677 -261.99 394 -393l-27 -27l-47 47c-34 -29 -78 -47 -126 -47c-106 0 -192 86 -192 192c0 48 18 91 47 125l-17 17l-24 -20l-30 31l24 19l-29 29zM469 390l-27 -33l-98 83l27 32zM256 384c-18 0 -35 -3 -51 -9l-33 32c25 12 54 20 84 20c106 0 192 -86 192 -192c0 -30 -7 -59 -19 -84l-33 32c6 16 9 34 9 52c0 83 -66 149 -149 149z',
      alarm_on:
        'M225 202l105 106l23 -23l-128 -128l-68 68l22 22zM256 85c83 0 149 67 149 150s-66 149 -149 149s-149 -66 -149 -149s66 -150 149 -150zM256 427c106 0 192 -86 192 -192s-86 -192 -192 -192s-192 86 -192 192s86 192 192 192zM168 440l-98 -82l-27 32l98 82zM469 390l-27 -33l-98 83l27 32z',
      album:
        'M256 277c12 0 21 -9 21 -21s-9 -21 -21 -21s-21 9 -21 21s9 21 21 21zM256 160c53 0 96 43 96 96s-43 96 -96 96s-96 -43 -96 -96s43 -96 96 -96zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      all_inclusive:
        'M397 371c64 0 115 -52 115 -115s-51 -115 -115 -115c-31 0 -60 12 -82 34l-27 24l32 28l25 -21c15 -15 33 -22 52 -22c40 0 72 32 72 72s-32 72 -72 72c-19 0 -37 -7 -51 -21c-30.1331 -26.5336 -60.4726 -52.8608 -90 -80l-60 -53c-21 -21 -50 -33 -81 -33c-64 0 -115 52 -115 115s51 115 115 115c31 0 60 -12 82 -34l27 -24l-33 -28l-24 21c-15 15 -33 22 -52 22c-40 0 -72 -32 -72 -72s32 -72 72 -72c19 0 37 7 51 21c30.1331 26.5336 60.4726 52.8608 90 80l60 53c21 21 50 33 81 33z',
      all_out:
        'M343 170c45 45 45 120 0 165s-120 45 -165 0s-45 -120 0 -165s120 -45 165 0zM366 358c58 -58 58 -153 0 -211s-153 -58 -211 0s-58 153 0 211s153 58 211 0zM90 338v85h85zM175 82h-85v85zM431 167v-85h-85zM346 423h85v-85z',
      android:
        'M320 405v22h-21v-22h21zM213 405v22h-21v-22h21zM331 466c32 -23 53 -61 53 -103h-256c0 42 20 80 52 103l-28 28c-4 4 -4 11 0 15s11 4 15 0l32 -32c17 9 37 14 57 14s39 -5 56 -14l32 32c4 4 11 4 15 0s4 -11 0 -15zM437 341c18 0 32 -14 32 -32v-149c0 -18 -14 -32 -32 -32s-32 14 -32 32v149c0 18 14 32 32 32zM75 341c18 0 32 -14 32 -32v-149c0 -18 -14 -32 -32 -32s-32 14 -32 32v149c0 18 14 32 32 32zM128 128v213h256v-213c0 -12 -9 -21 -21 -21h-22v-75c0 -18 -14 -32 -32 -32s-32 14 -32 32v75h-42v-75c0 -18 -14 -32 -32 -32s-32 14 -32 32v75h-22c-12 0 -21 9 -21 21z',
      announcement:
        'M277 192v43h-42v-43h42zM277 277v128h-42v-128h42zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      apps: 'M341 85v86h86v-86h-86zM341 213v86h86v-86h-86zM213 341v86h86v-86h-86zM341 427h86v-86h-86v86zM213 213v86h86v-86h-86zM85 213v86h86v-86h-86zM85 85v86h86v-86h-86zM213 85v86h86v-86h-86zM85 341v86h86v-86h-86z',
      archive:
        'M109 405h294l-20 22h-256zM256 139l117 117h-74v43h-86v-43h-74zM438 400c6 -7 10 -17 10 -27v-266c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v266c0 10 4 20 10 27l29 36c6 7 15 12 25 12h256c10 0 19 -5 25 -12z',
      arrow_back: 'M427 277v-42h-260l119 -120l-30 -30l-171 171l171 171l30 -30l-119 -120h260z',
      arrow_downward: 'M427 256l-171 -171l-171 171l31 30l119 -119v260h42v-260l120 119z',
      arrow_drop_down: 'M149 299h214l-107 -107z',
      arrow_drop_down_circle:
        'M256 213l85 86h-170zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      arrow_drop_up: 'M149 213l107 107l107 -107h-214z',
      arrow_forward: 'M256 427l171 -171l-171 -171l-30 30l119 120h-260v42h260l-119 120z',
      arrow_upward: 'M85 256l171 171l171 -171l-31 -30l-119 119v-260h-42v260l-120 -119z',
      art_track:
        'M224 192l-48 64l-37 -48l-27 32l-37 -48h149zM256 320v-128c0 -23 -20 -43 -43 -43h-128c-23 0 -42 20 -42 43v128c0 23 19 43 42 43h128c23 0 43 -20 43 -43zM299 149v43h170v-43h-170zM469 363v-43h-170v43h170zM469 235h-170v42h170v-42z',
      aspect_ratio:
        'M448 106v300h-384v-300h384zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384zM149 320v-64h-42v107h106v-43h-64zM405 256v-107h-106v43h64v64h42z',
      assessment:
        'M363 149v86h-43v-86h43zM277 149v214h-42v-214h42zM192 149v150h-43v-150h43zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      assignment:
        'M363 320v43h-214v-43h214zM363 235v42h-214v-42h214zM299 149v43h-150v-43h150zM256 448c-12 0 -21 -9 -21 -21s9 -22 21 -22s21 10 21 22s-9 21 -21 21zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h89c9 25 32 43 60 43s51 -18 60 -43h89z',
      assignment_ind:
        'M384 107v30c0 43 -85 66 -128 66s-128 -23 -128 -66v-30h256zM256 363c-35 0 -64 -29 -64 -64s29 -64 64 -64s64 29 64 64s-29 64 -64 64zM256 448c-12 0 -21 -9 -21 -21s9 -22 21 -22s21 10 21 22s-9 21 -21 21zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h89c9 25 32 43 60 43s51 -18 60 -43h89z',
      assignment_late:
        'M256 405c12 0 21 10 21 22s-9 21 -21 21s-21 -9 -21 -21s9 -22 21 -22zM277 213v128h-42v-128h42zM277 128v43h-42v-43h42zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h89c9 25 32 43 60 43s51 -18 60 -43h89z',
      assignment_return:
        'M341 192v85h-85v64l-107 -106l107 -107v64h85zM256 448c-12 0 -21 -9 -21 -21s9 -22 21 -22s21 10 21 22s-9 21 -21 21zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h89c9 25 32 43 60 43s51 -18 60 -43h89z',
      assignment_returned:
        'M256 128l107 107h-64v85h-86v-85h-64zM256 448c-12 0 -21 -9 -21 -21s9 -22 21 -22s21 10 21 22s-9 21 -21 21zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h89c9 25 32 43 60 43s51 -18 60 -43h89z',
      assignment_turned_in:
        'M213 149l171 171l-30 30l-141 -140l-55 55l-30 -30zM256 448c-12 0 -21 -9 -21 -21s9 -22 21 -22s21 10 21 22s-9 21 -21 21zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h89c9 25 32 43 60 43s51 -18 60 -43h89z',
      assistant:
        'M296 237l88 40l-88 40l-40 88l-40 -88l-88 -40l88 -40l40 -88zM405 469c23 0 43 -19 43 -42v-299c0 -23 -20 -43 -43 -43h-85l-64 -64l-64 64h-85c-23 0 -43 20 -43 43v299c0 23 20 42 43 42h298z',
      assistant_photo: 'M307 384h120v-213h-150l-8 42h-120v-149h-42v363h192z',
      attach_file:
        'M352 384h32v-245c0 -65 -52 -118 -117 -118s-118 53 -118 118v266c0 47 39 86 86 86s85 -39 85 -86v-224c0 -29 -24 -53 -53 -53s-54 24 -54 53v203h32v-203c0 -12 10 -21 22 -21s21 9 21 21v224c0 29 -24 54 -53 54s-54 -25 -54 -54v-266c0 -47 39 -86 86 -86s85 39 85 86v245z',
      attach_money:
        'M252 279c48 -13 100 -32 100 -93c0 -44 -33 -68 -75 -76v-46h-64v46c-41 9 -75 35 -78 82h47c2 -25 19 -45 63 -45c47 0 58 23 58 38c0 20 -11 39 -64 52c-60 14 -100 39 -100 88c0 41 33 68 74 77v46h64v-47c45 -11 68 -44 69 -81h-47c-1 27 -16 45 -54 45c-36 0 -57 -17 -57 -40c0 -20 16 -33 64 -46z',
      attachment:
        'M43 245c0 65 52 118 117 118h224c47 0 85 -39 85 -86s-38 -85 -85 -85h-181c-29 0 -54 24 -54 53s25 54 54 54h160v-43h-162c-12 0 -12 -21 0 -21h183c23 0 43 19 43 42s-20 43 -43 43h-224c-41 0 -75 -34 -75 -75s34 -74 75 -74h203v-43h-203c-65 0 -117 52 -117 117z',
      audiotrack:
        'M256 448h149v-64h-85v-235h-1c-5 -48 -46 -85 -95 -85c-53 0 -96 43 -96 96s43 96 96 96c11 0 22 -2 32 -6v198z',
      autorenew:
        'M400 347c17 -26 27 -58 27 -91c0 -94 -77 -171 -171 -171v-64l-85 86l85 85v-64c71 0 128 57 128 128c0 22 -6 42 -15 60zM256 384c-71 0 -128 -57 -128 -128c0 -22 5 -42 15 -60l-31 -31c-17 26 -27 58 -27 91c0 94 77 171 171 171v64l85 -86l-85 -85v64z',
      av_timer:
        'M128 256c0 12 9 21 21 21s22 -9 22 -21s-10 -21 -22 -21s-21 9 -21 21zM384 256c0 -12 -9 -21 -21 -21s-22 9 -22 21s10 21 22 21s21 -9 21 -21zM235 448h21c106 0 192 -86 192 -192s-86 -192 -192 -192s-192 86 -192 192c0 63 30 118 77 153v1l145 -145l-30 -30l-116 115c-21 -26 -33 -58 -33 -94c0 -83 66 -149 149 -149s149 66 149 149c0 75 -56 138 -128 148v-41h-42v85zM235 149c0 12 9 22 21 22s21 -10 21 -22s-9 -21 -21 -21s-21 9 -21 21z',
      backspace:
        'M405 179l-76 77l76 77l-30 30l-76 -77l-77 77l-30 -30l77 -77l-77 -77l30 -30l77 77l76 -77zM469 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-320c-15 0 -26 8 -34 19l-115 173l115 173c8 11 19 19 34 19h320z',
      backup:
        'M299 235h64l-107 106l-107 -106h64v-86h86v86zM413 298c55 -4 99 -50 99 -106c0 -59 -48 -107 -107 -107h-277c-71 0 -128 57 -128 128c0 66 50 120 114 127c27 51 80 87 142 87c78 0 142 -55 157 -129z',
      battery_alert:
        'M277 213v107h-42v-107h42zM277 128v43h-42v-43h42zM334 427c16 0 29 -13 29 -29v-327c0 -16 -13 -28 -29 -28h-156c-16 0 -29 12 -29 28v327c0 16 13 29 29 29h35v42h86v-42h35z',
      battery_charging_full:
        'M235 85l85 160h-43v118l-85 -160h43v-118zM334 427c16 0 29 -13 29 -29v-327c0 -16 -13 -28 -29 -28h-156c-16 0 -29 12 -29 28v327c0 16 13 29 29 29h35v42h86v-42h35z',
      battery_full:
        'M334 427c16 0 29 -13 29 -29v-327c0 -16 -13 -28 -29 -28h-156c-16 0 -29 12 -29 28v327c0 16 13 29 29 29h35v42h86v-42h35z',
      battery_std:
        'M334 427c16 0 29 -13 29 -29v-327c0 -16 -13 -28 -29 -28h-156c-16 0 -29 12 -29 28v327c0 16 13 29 29 29h35v42h86v-42h35z',
      battery_unknown:
        'M305 241c9 9 15 22 15 36c0 35 -29 64 -64 64s-64 -29 -64 -64h32c0 18 14 32 32 32s32 -14 32 -32c0 -9 -3 -16 -9 -22l-20 -20c-10 -10 -20 -25 -20 -43h34c0 10 8 24 18 34c6 6 14 15 14 15zM276 129v41h-40v-41h40zM334 427c16 0 29 -13 29 -29v-327c0 -16 -13 -28 -29 -28h-156c-16 0 -29 12 -29 28v327c0 16 13 29 29 29h35v42h86v-42h35z',
      beach_access:
        'M372 324c-66.8504 66.8504 -159.585 88.9016 -243.437 61.1868c63.7841 7.27512 145.981 -25.7308 212.437 -92.1868l-122 -122c-66.456 66.456 -99.4619 148.653 -92.1868 212.437c-27.7148 -83.8524 -5.66368 -176.587 61.1868 -243.437l-61 -61c-83.9541 83.9541 -84 220.85 -0.137673 304.862c0.129398 1.10582 0.166618 1.14572 1.27547 1.27547c84.012 83.8623 220.908 83.8164 304.862 -0.137673zM280 201l31 31l137 -138l-31 -30z',
      beenhere:
        'M213 171l192 192l-30 30l-162 -162l-76 76l-30 -30zM405 491c23 0 43 -20 43 -43v-276c0 -15 -8 -27 -19 -35l-173 -116l-173 116c-11 8 -19 20 -19 35v276c0 23 20 43 43 43h298z',
      block:
        'M256 85c94 0 171 77 171 171c0 39 -13 76 -36 105l-240 -240c29 -23 66 -36 105 -36zM85 256c0 -39 13 -76 36 -105l240 240c-29 23 -66 36 -105 36c-94 0 -171 -77 -171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      bluetooth:
        'M317 164l-40 41v-81zM277 388v-81l40 41zM378 348l-92 -92l92 -92l-122 -121h-21v162l-98 -98l-30 30l119 119l-119 119l30 30l98 -98v162h21z',
      bluetooth_audio:
        'M275 164l-40 41v-81zM235 388v-81l40 41zM335 348l-92 -92l92 -92l-122 -121h-21v162l-98 -98l-30 30l119 119l-119 119l30 30l98 -98v162h21zM417 369c20 -32 31 -71 31 -111c0 -42 -12 -80 -33 -113l-25 25c13 26 21 55 21 86s-8 60 -21 86zM304 256l49 49c6 -15 10 -32 10 -49s-4 -35 -10 -50z',
      bluetooth_connected:
        'M405 299l43 -43l-43 -43l-42 43zM317 164l-40 41v-81zM277 388v-81l40 41zM378 348l-92 -92l92 -92l-122 -121h-21v162l-98 -98l-30 30l119 119l-119 119l30 30l98 -98v162h21zM149 256l-42 -43l-43 43l43 43z',
      bluetooth_disabled:
        'M277 124l40 40l-40 41v-81zM115 427l312 -312l-30 -30l-49 49l-92 -91h-21v162l-98 -98l-30 30l119 119l-141 141zM277 388v-69l-42 43v107h21l122 -121l-65 -65l-30 30l34 35z',
      bluetooth_searching:
        'M275 164l-40 41v-81zM235 388v-81l40 41zM335 348l-92 -92l92 -92l-122 -121h-21v162l-98 -98l-30 30l119 119l-119 119l30 30l98 -98v162h21zM417 369c20 -32 31 -71 31 -111c0 -42 -12 -80 -33 -113l-25 25c13 26 21 55 21 86s-8 60 -21 86zM304 256l49 49c6 -15 10 -32 10 -49s-4 -35 -10 -50z',
      blur_circular:
        'M299 235c12 0 21 -10 21 -22s-9 -21 -21 -21s-22 9 -22 21s10 22 22 22zM299 160c6 0 10 -5 10 -11s-4 -10 -10 -10s-11 4 -11 10s5 11 11 11zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM363 309c6 0 10 -4 10 -10s-4 -11 -10 -11s-11 5 -11 11s5 10 11 10zM363 224c6 0 10 -5 10 -11s-4 -10 -10 -10s-11 4 -11 10s5 11 11 11zM299 352c-6 0 -11 5 -11 11s5 10 11 10s10 -4 10 -10s-4 -11 -10 -11zM299 320c12 0 21 -9 21 -21s-9 -22 -21 -22s-22 10 -22 22s10 21 22 21zM213 352c-6 0 -10 5 -10 11s4 10 10 10s11 -4 11 -10s-5 -11 -11 -11zM149 224c6 0 11 -5 11 -11s-5 -10 -11 -10s-10 4 -10 10s4 11 10 11zM213 160c6 0 11 -5 11 -11s-5 -10 -11 -10s-10 4 -10 10s4 11 10 11zM149 309c6 0 11 -4 11 -10s-5 -11 -11 -11s-10 5 -10 11s4 10 10 10zM213 235c12 0 22 -10 22 -22s-10 -21 -22 -21s-21 9 -21 21s9 22 21 22zM213 320c12 0 22 -9 22 -21s-10 -22 -22 -22s-21 10 -21 22s9 21 21 21z',
      blur_linear:
        'M277 149c-12 0 -21 10 -21 22s9 21 21 21s22 -9 22 -21s-10 -22 -22 -22zM277 235c-12 0 -21 9 -21 21s9 21 21 21s22 -9 22 -21s-10 -21 -22 -21zM277 320c-12 0 -21 9 -21 21s9 22 21 22s22 -10 22 -22s-10 -21 -22 -21zM363 245c-6 0 -11 5 -11 11s5 11 11 11s10 -5 10 -11s-4 -11 -10 -11zM363 331c-6 0 -11 4 -11 10s5 11 11 11s10 -5 10 -11s-4 -10 -10 -10zM64 448h384v-43h-384v43zM363 160c-6 0 -11 5 -11 11s5 10 11 10s10 -4 10 -10s-4 -11 -10 -11zM192 149c-12 0 -21 10 -21 22s9 21 21 21s21 -9 21 -21s-9 -22 -21 -22zM107 224c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM107 309c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM64 64v43h384v-43h-384zM192 320c-12 0 -21 9 -21 21s9 22 21 22s21 -10 21 -22s-9 -21 -21 -21zM192 235c-12 0 -21 9 -21 21s9 21 21 21s21 -9 21 -21s-9 -21 -21 -21zM107 139c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32z',
      blur_off:
        'M64 224c6 0 11 -5 11 -11s-5 -10 -11 -10s-11 4 -11 10s5 11 11 11zM128 149c12 0 21 -9 21 -21s-9 -21 -21 -21s-21 9 -21 21s9 21 21 21zM213 75c6 0 11 -5 11 -11s-5 -11 -11 -11s-10 5 -10 11s4 11 10 11zM64 309c6 0 11 -4 11 -10s-5 -11 -11 -11s-11 5 -11 11s5 10 11 10zM128 235c12 0 21 -10 21 -22s-9 -21 -21 -21s-21 9 -21 21s9 22 21 22zM448 224c6 0 11 -5 11 -11s-5 -10 -11 -10s-11 4 -11 10s5 11 11 11zM213 149c12 0 22 -9 22 -21s-10 -21 -22 -21s-21 9 -21 21s9 21 21 21zM53 400l27 27l347 -347l-28 -27l-80 81c1 -2 1 -4 1 -6c0 -12 -9 -21 -21 -21s-22 9 -22 21s10 21 22 21c2 0 4 0 6 -1l-60 60c-2 -15 -16 -27 -32 -27c-18 0 -32 14 -32 32c0 16 12 30 27 32l-60 60c1 -2 1 -4 1 -6c0 -12 -9 -22 -21 -22s-21 10 -21 22s9 21 21 21l6 -1zM299 75c6 0 10 -5 10 -11s-4 -11 -10 -11s-11 5 -11 11s5 11 11 11zM384 363c-12 0 -21 9 -21 21s9 21 21 21s21 -9 21 -21s-9 -21 -21 -21zM384 277c-12 0 -21 10 -21 22s9 21 21 21s21 -9 21 -21s-9 -22 -21 -22zM384 192c-12 0 -21 9 -21 21s9 22 21 22s21 -10 21 -22s-9 -21 -21 -21zM213 363c-12 0 -21 9 -21 21s9 21 21 21s22 -9 22 -21s-10 -21 -22 -21zM448 288c-6 0 -11 5 -11 11s5 10 11 10s11 -4 11 -10s-5 -11 -11 -11zM213 437c-6 0 -10 5 -10 11s4 11 10 11s11 -5 11 -11s-5 -11 -11 -11zM299 437c-6 0 -11 5 -11 11s5 11 11 11s10 -5 10 -11s-4 -11 -10 -11zM294 267c-14 2 -25 13 -27 27v5c0 18 14 32 32 32s32 -14 32 -32s-14 -32 -32 -32h-5zM299 363c-12 0 -22 9 -22 21s10 21 22 21s21 -9 21 -21s-9 -21 -21 -21z',
      blur_on:
        'M299 331c18 0 32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32s14 32 32 32zM299 245c18 0 32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32s14 32 32 32zM213 149c12 0 22 -9 22 -21s-10 -21 -22 -21s-21 9 -21 21s9 21 21 21zM213 331c18 0 32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32s14 32 32 32zM299 75c6 0 10 -5 10 -11s-4 -11 -10 -11s-11 5 -11 11s5 11 11 11zM299 149c12 0 21 -9 21 -21s-9 -21 -21 -21s-22 9 -22 21s10 21 22 21zM448 224c6 0 11 -5 11 -11s-5 -10 -11 -10s-11 4 -11 10s5 11 11 11zM384 405c12 0 21 -9 21 -21s-9 -21 -21 -21s-21 9 -21 21s9 21 21 21zM384 320c12 0 21 -9 21 -21s-9 -22 -21 -22s-21 10 -21 22s9 21 21 21zM384 149c12 0 21 -9 21 -21s-9 -21 -21 -21s-21 9 -21 21s9 21 21 21zM384 235c12 0 21 -10 21 -22s-9 -21 -21 -21s-21 9 -21 21s9 22 21 22zM213 245c18 0 32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32s14 32 32 32zM213 363c-12 0 -21 9 -21 21s9 21 21 21s22 -9 22 -21s-10 -21 -22 -21zM213 437c-6 0 -10 5 -10 11s4 11 10 11s11 -5 11 -11s-5 -11 -11 -11zM213 75c6 0 11 -5 11 -11s-5 -11 -11 -11s-10 5 -10 11s4 11 10 11zM64 224c6 0 11 -5 11 -11s-5 -10 -11 -10s-11 4 -11 10s5 11 11 11zM299 437c-6 0 -11 5 -11 11s5 11 11 11s10 -5 10 -11s-4 -11 -10 -11zM299 363c-12 0 -22 9 -22 21s10 21 22 21s21 -9 21 -21s-9 -21 -21 -21zM448 288c-6 0 -11 5 -11 11s5 10 11 10s11 -4 11 -10s-5 -11 -11 -11zM128 405c12 0 21 -9 21 -21s-9 -21 -21 -21s-21 9 -21 21s9 21 21 21zM64 309c6 0 11 -4 11 -10s-5 -11 -11 -11s-11 5 -11 11s5 10 11 10zM128 320c12 0 21 -9 21 -21s-9 -22 -21 -22s-21 10 -21 22s9 21 21 21zM128 149c12 0 21 -9 21 -21s-9 -21 -21 -21s-21 9 -21 21s9 21 21 21zM128 235c12 0 21 -10 21 -22s-9 -21 -21 -21s-21 9 -21 21s9 22 21 22z',
      book: 'M128 427v-171l53 32l54 -32v171h-107zM384 469c23 0 43 -19 43 -42v-342c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42v342c0 23 20 42 43 42h256z',
      bookmark: 'M363 448c23 0 42 -20 42 -43v-341l-149 64l-149 -64v341c0 23 19 43 42 43h214z',
      bookmark_border:
        'M363 128v277h-214v-277l107 47zM363 448c23 0 42 -20 42 -43v-341l-149 64l-149 -64v341c0 23 19 43 42 43h214z',
      border_all:
        'M405 277v128h-128v-128h128zM405 107v128h-128v-128h128zM235 277v128h-128v-128h128zM235 107v128h-128v-128h128zM64 448h384v-384h-384v384z',
      border_bottom:
        'M107 192v-43h-43v43h43zM64 64v43h384v-43h-384zM107 277v-42h-43v42h43zM405 320v43h43v-43h-43zM405 448h43v-43h-43v43zM107 363v-43h-43v43h43zM405 149v43h43v-43h-43zM405 235v42h43v-42h-43zM363 448v-43h-43v43h43zM277 448v-43h-42v43h42zM363 277v-42h-43v42h43zM277 363v-43h-42v43h42zM107 448v-43h-43v43h43zM277 277v-42h-42v42h42zM192 448v-43h-43v43h43zM277 192v-43h-42v43h42zM192 277v-42h-43v42h43z',
      border_clear:
        'M320 405v43h43v-43h-43zM320 235v42h43v-42h-43zM320 64v43h43v-43h-43zM235 405v43h42v-43h-42zM405 448h43v-43h-43v43zM235 320v43h42v-43h-42zM405 320v43h43v-43h-43zM405 64v43h43v-43h-43zM405 235v42h43v-42h-43zM405 149v43h43v-43h-43zM235 235v42h42v-42h-42zM64 405v43h43v-43h-43zM64 320v43h43v-43h-43zM64 235v42h43v-42h-43zM64 149v43h43v-43h-43zM64 64v43h43v-43h-43zM235 64v43h42v-43h-42zM235 149v43h42v-43h-42zM149 64v43h43v-43h-43zM149 235v42h43v-42h-43zM149 405v43h43v-43h-43z',
      border_color:
        'M0 85h512v-85h-512v85zM442 426l-42 -42l-80 80l42 42c8 8 22 8 30 0l50 -50c8 -8 8 -22 0 -30zM379 363l-214 -214h-80v80l214 214z',
      border_horizontal:
        'M405 64v43h43v-43h-43zM320 64v43h43v-43h-43zM235 149v43h42v-43h-42zM405 320v43h43v-43h-43zM405 448h43v-43h-43v43zM64 235v42h384v-42h-384zM235 64v43h42v-43h-42zM405 149v43h43v-43h-43zM277 448v-43h-42v43h42zM277 363v-43h-42v43h42zM363 448v-43h-43v43h43zM192 448v-43h-43v43h43zM107 448v-43h-43v43h43zM149 64v43h43v-43h-43zM64 149v43h43v-43h-43zM107 363v-43h-43v43h43zM64 64v43h43v-43h-43z',
      border_inner:
        'M405 149v43h43v-43h-43zM405 64v43h43v-43h-43zM277 448v-171h171v-42h-171v-171h-42v171h-171v42h171v171h42zM320 64v43h43v-43h-43zM405 448h43v-43h-43v43zM405 320v43h43v-43h-43zM363 448v-43h-43v43h43zM107 448v-43h-43v43h43zM192 448v-43h-43v43h43zM64 149v43h43v-43h-43zM107 363v-43h-43v43h43zM149 64v43h43v-43h-43zM64 64v43h43v-43h-43z',
      border_left:
        'M320 405v43h43v-43h-43zM320 235v42h43v-42h-43zM405 64v43h43v-43h-43zM405 235v42h43v-42h-43zM405 448h43v-43h-43v43zM405 149v43h43v-43h-43zM320 64v43h43v-43h-43zM405 320v43h43v-43h-43zM64 64v384h43v-384h-43zM149 235v42h43v-42h-43zM149 405v43h43v-43h-43zM149 64v43h43v-43h-43zM235 235v42h42v-42h-42zM235 320v43h42v-43h-42zM235 405v43h42v-43h-42zM235 149v43h42v-43h-42zM235 64v43h42v-43h-42z',
      border_outer:
        'M192 277v-42h-43v42h43zM277 192v-43h-42v43h42zM405 107v298h-298v-298h298zM64 448h384v-384h-384v384zM363 277v-42h-43v42h43zM277 277v-42h-42v42h42zM277 363v-43h-42v43h42z',
      border_right:
        'M235 320v43h42v-43h-42zM235 405v43h42v-43h-42zM235 235v42h42v-42h-42zM320 405v43h43v-43h-43zM320 64v43h43v-43h-43zM405 448h43v-384h-43v384zM320 235v42h43v-42h-43zM235 149v43h42v-43h-42zM64 320v43h43v-43h-43zM64 149v43h43v-43h-43zM64 235v42h43v-42h-43zM235 64v43h42v-43h-42zM64 64v43h43v-43h-43zM149 235v42h43v-42h-43zM149 405v43h43v-43h-43zM64 405v43h43v-43h-43zM149 64v43h43v-43h-43z',
      border_style:
        'M405 320v43h43v-43h-43zM64 448h384v-43h-341v-341h-43v384zM405 235v42h43v-42h-43zM405 149v43h43v-43h-43zM235 64v43h42v-43h-42zM149 64v43h43v-43h-43zM405 64v43h43v-43h-43zM320 64v43h43v-43h-43z',
      border_top:
        'M320 235v42h43v-42h-43zM405 64v43h43v-43h-43zM235 320v43h42v-43h-42zM320 64v43h43v-43h-43zM405 149v43h43v-43h-43zM64 448h384v-43h-384v43zM405 235v42h43v-42h-43zM405 320v43h43v-43h-43zM235 149v43h42v-43h-42zM64 320v43h43v-43h-43zM64 235v42h43v-42h-43zM64 64v43h43v-43h-43zM64 149v43h43v-43h-43zM235 64v43h42v-43h-42zM235 235v42h42v-42h-42zM149 235v42h43v-42h-43zM149 64v43h43v-43h-43z',
      border_vertical:
        'M320 235v42h43v-42h-43zM320 64v43h43v-43h-43zM320 405v43h43v-43h-43zM405 320v43h43v-43h-43zM405 448h43v-43h-43v43zM405 235v42h43v-42h-43zM405 64v43h43v-43h-43zM235 64v384h42v-384h-42zM405 149v43h43v-43h-43zM149 405v43h43v-43h-43zM64 149v43h43v-43h-43zM64 64v43h43v-43h-43zM64 235v42h43v-42h-43zM149 235v42h43v-42h-43zM149 64v43h43v-43h-43zM64 405v43h43v-43h-43zM64 320v43h43v-43h-43z',
      branding_watermark:
        'M448 107v128h-192v-128h192zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384z',
      brightness_1: 'M43 256c0 118 95 213 213 213s213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213z',
      brightness_2:
        'M213 469c118 0 214 -95 214 -213s-96 -213 -214 -213c-39 0 -75 10 -106 28c64 37 106 106 106 185s-42 148 -106 185c31 18 67 28 106 28z',
      brightness_3:
        'M192 469c118 0 213 -95 213 -213s-95 -213 -213 -213c-22 0 -44 3 -64 9c87 27 149 108 149 204s-62 177 -149 204c20 6 42 9 64 9z',
      brightness_4:
        'M256 128c71 0 128 57 128 128s-57 128 -128 128c-19 0 -37 -5 -53 -12c44 -20 74 -64 74 -116s-30 -96 -74 -116c16 -7 34 -12 53 -12zM427 327l70 -71l-70 -71v-100h-100l-71 -70l-71 70h-100v100l-70 71l70 71v100h100l71 70l71 -70h100v-100z',
      brightness_5:
        'M256 128c71 0 128 57 128 128s-57 128 -128 128s-128 -57 -128 -128s57 -128 128 -128zM427 185v-100h-100l-71 -70l-71 70h-100v100l-70 71l70 71v100h100l71 70l71 -70h100v-100l70 -71z',
      brightness_6:
        'M256 128c71 0 128 57 128 128s-57 128 -128 128v-256zM427 185v-100h-100l-71 -70l-71 70h-100v100l-70 71l70 71v100h100l71 70l71 -70h100v-100l70 -71z',
      brightness_7:
        'M256 341c47 0 85 -38 85 -85s-38 -85 -85 -85s-85 38 -85 85s38 85 85 85zM256 128c71 0 128 57 128 128s-57 128 -128 128s-128 -57 -128 -128s57 -128 128 -128zM427 327l70 -71l-70 -71v-100h-100l-71 -70l-71 70h-100v100l-70 71l70 71v100h100l71 70l71 -70h100v-100z',
      brightness_auto:
        'M305 171h41l-69 192h-42l-69 -192h41l15 42h68zM427 327l70 -71l-70 -71v-100h-100l-71 -70l-71 70h-100v100l-70 71l70 71v100h100l71 70l71 -70h100v-100zM231 242l25 78l25 -78h-50z',
      brightness_high:
        'M256 341c47 0 85 -38 85 -85s-38 -85 -85 -85s-85 38 -85 85s38 85 85 85zM256 128c71 0 128 57 128 128s-57 128 -128 128s-128 -57 -128 -128s57 -128 128 -128zM427 327l70 -71l-70 -71v-100h-100l-71 -70l-71 70h-100v100l-70 71l70 71v100h100l71 70l71 -70h100v-100z',
      brightness_low:
        'M256 128c71 0 128 57 128 128s-57 128 -128 128s-128 -57 -128 -128s57 -128 128 -128zM427 185v-100h-100l-71 -70l-71 70h-100v100l-70 71l70 71v100h100l71 70l71 -70h100v-100l70 -71z',
      brightness_medium:
        'M256 128c71 0 128 57 128 128s-57 128 -128 128v-256zM427 185v-100h-100l-71 -70l-71 70h-100v100l-70 71l70 71v100h100l71 70l71 -70h100v-100l70 -71z',
      broken_image:
        'M384 268l64 -64v-97c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v140l64 -64l85 86l86 -86zM448 405v-140l-64 64l-85 -86l-86 86l-85 -86l-64 65v97c0 23 20 43 43 43h298c23 0 43 -20 43 -43z',
      brush:
        'M442 413c8 -8 8 -22 0 -30l-191 -191l-59 59l191 191c8 8 22 8 30 0zM149 213c35 0 64 -29 64 -64c0 -47 -38 -85 -85 -85c-32 0 -65 17 -85 43c18 0 42 14 42 42c0 35 29 64 64 64z',
      bubble_chart:
        'M222 324c0 57 45 103 102 103s103 -46 103 -103s-46 -102 -103 -102s-102 45 -102 102zM273 128c0 24 19 43 43 43s42 -19 42 -43s-18 -43 -42 -43s-43 19 -43 43zM85 205c0 38 31 68 69 68s68 -30 68 -68s-30 -68 -68 -68s-69 30 -69 68z',
      bug_report:
        'M299 256v43h-86v-43h86zM299 171v42h-86v-42h86zM427 341v-42h-45c1 -7 2 -15 2 -22v-21h43v-43h-43v-21c0 -7 -1 -14 -2 -21h45v-43h-60c-22 -38 -64 -64 -111 -64s-89 26 -111 64h-60v43h45c-1 7 -2 14 -2 21v21h-43v43h43v21c0 7 1 15 2 22h-45v42h60c10 17 23 31 39 42l-35 35l30 30l47 -46c10 2 20 3 30 3s20 -1 30 -3l47 46l30 -30l-35 -35c16 -11 29 -25 39 -42h60z',
      build:
        'M484 107c9 -6 9 -21 -2 -30l-49 -49c-9 -9 -21 -9 -30 0l-194 194c-49 -19 -106 -9 -147 32c-43 43 -54 107 -28 158l94 -92l64 64l-92 92c51 23 115 15 158 -28c41 -41 51 -98 32 -147z',
      burst_mode:
        'M235 149h213l-68 90l-54 -68l-38 46zM469 405c12 0 22 -9 22 -21v-256c0 -12 -10 -21 -22 -21h-256c-12 0 -21 9 -21 21v256c0 12 9 21 21 21h256zM107 405h42v-298h-42v298zM21 405h43v-298h-43v298z',
      business:
        'M384 192v-43h-43v43h43zM384 277v-42h-43v42h43zM427 107v213h-171v-43h43v-42h-43v-43h43v-43h-43v-42h171zM213 363v42h-42v-42h42zM213 277v43h-42v-43h42zM213 192v43h-42v-43h42zM213 107v42h-42v-42h42zM128 363v42h-43v-42h43zM128 277v43h-43v-43h43zM128 192v43h-43v-43h43zM128 107v42h-43v-42h43zM256 363h213v-299h-426v384h213v-85z',
      business_center:
        'M299 363v42h-86v-42h86zM427 363c23 0 42 -20 42 -43v-64c0 -23 -19 -43 -42 -43h-128v43h-86v-43h-128c-24 0 -42 19 -42 43v64c0 23 19 43 42 43h85v42l43 43h85l43 -43v-42h86zM213 171h86v21h149v-85c0 -24 -19 -43 -43 -43h-298c-24 0 -43 19 -43 43v85h149v-21z',
      cached:
        'M128 256h64l-85 -85l-86 85h64c0 94 77 171 171 171c33 0 65 -10 91 -27l-31 -31c-18 10 -38 15 -60 15c-71 0 -128 -57 -128 -128zM405 341l86 -85h-64c0 -94 -77 -171 -171 -171c-33 0 -65 10 -91 27l31 31c18 -10 38 -15 60 -15c71 0 128 57 128 128h-64z',
      cake: 'M384 320c35 0 64 -29 64 -64v-33c0 -23 -19 -42 -42 -42c-11 0 -21 4 -29 12l-46 46l-46 -46c-16 -16 -43 -16 -59 0l-45 46l-46 -46c-8 -8 -18 -12 -29 -12c-23 0 -42 19 -42 42v33c0 35 29 64 64 64h107v43h42v-43h107zM354 171c14 -14 32 -22 52 -22c16 0 30 5 42 13v-98c0 -12 -9 -21 -21 -21h-342c-12 0 -21 9 -21 21v98c12 -8 26 -13 42 -13c20 0 38 8 52 22l23 23l23 -23c28 -28 76 -28 104 0l23 23zM256 384c-23 0 -43 20 -43 43c0 8 3 16 7 22l36 63l36 -63c4 -6 7 -14 7 -22c0 -23 -19 -43 -43 -43z',
      call: 'M141 282c31 -60 81 -110 141 -141l47 47c6 6 15 8 22 5c24 -8 50 -12 76 -12c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22z',
      call_end:
        'M256 320c-34 0 -67 -5 -98 -15v-66c0 -8 -5 -17 -12 -20c-21 -10 -40 -23 -57 -39c-4 -4 -9 -6 -15 -6s-11 2 -15 6l-53 53c-4 4 -6 9 -6 15s2 11 6 15c65 62 153 100 250 100s185 -38 250 -100c4 -4 6 -9 6 -15s-2 -11 -6 -15l-53 -53c-4 -4 -9 -6 -15 -6s-11 2 -15 6c-17 16 -36 29 -57 39c-7 3 -12 10 -12 19v66c-31 10 -64 16 -98 16z',
      call_made: 'M192 405h213v-213h-42v141l-248 -248l-30 30l248 248h-141v42z',
      call_merge: 'M160 341l96 96l96 -96h-75v-136l-128 -128l-30 30l116 115v119h-75zM363 77l-73 72l30 30l73 -72z',
      call_missed: 'M418 363l30 -30l-192 -192l-149 149v-98h-43v171h171v-43h-98l119 -119z',
      call_missed_outgoing: 'M64 333l30 30l162 -162l119 119h-98v43h171v-171h-43v98l-149 -149z',
      call_received: 'M427 397l-248 -248h141v-42h-213v213h42v-141l248 248z',
      call_split:
        'M213 427l-49 -49l113 -113v-180h-42v162l-101 101l-49 -49v128h128zM299 427h128v-128l-49 49l-62 -62l-30 30l62 62z',
      call_to_action:
        'M448 107v64h-384v-64h384zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384z',
      camera:
        'M210 48c34.3543 59.3123 68.2469 119.086 103 178l78 -135c-37 -30 -84 -48 -135 -48c-16 0 -31 2 -46 5zM52 192h207l-79 -135c-61 23 -108 73 -128 135zM99 400c35.9996 -62.3337 71.7933 -124.873 108 -187h-160c-3 14 -4 28 -4 43c0 56 21 106 56 144zM465 299c3 -14 4 -28 4 -43c0 -56 -21 -106 -56 -144l-102 176l-6 11h160zM460 320h-207l79 135c61 -23 108 -73 128 -135zM201 288l-2 -2l-78 135c37 30 84 48 135 48c16 0 31 -2 46 -5z',
      camera_alt:
        'M256 149c59 0 107 48 107 107s-48 107 -107 107s-107 -48 -107 -107s48 -107 107 -107zM192 469h128l39 -42h68c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h68zM188 256c0 38 30 68 68 68s68 -30 68 -68s-30 -68 -68 -68s-68 30 -68 68z',
      camera_enhance:
        'M256 149l-27 59l-58 27l58 26l27 59l27 -59l58 -26l-58 -27zM256 128c59 0 107 48 107 107s-48 106 -107 106s-107 -47 -107 -106s48 -107 107 -107zM192 448h128l39 -43h68c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 42 42 42h68z',
      camera_front:
        'M149 469v-224c0 36 71 54 107 54s107 -18 107 -54v224h-214zM363 512c23 0 42 -20 42 -43v-298c0 -23 -19 -43 -42 -43h-150l64 -64l-64 -64v43h-106v42h106v43h-64c-23 0 -42 20 -42 43v298c0 23 19 43 42 43h214zM256 341c-23 0 -42 20 -42 43s19 43 42 43s43 -20 43 -43s-20 -43 -43 -43zM299 85h106v-42h-106v42z',
      camera_rear:
        'M256 384c23 0 42 20 42 43s-19 42 -42 42s-43 -19 -43 -42s19 -43 43 -43zM363 512c23 0 42 -20 42 -43v-298c0 -23 -19 -43 -42 -43h-150l64 -64l-64 -64v43h-106v42h106v43h-64c-23 0 -42 20 -42 43v298c0 23 19 43 42 43h214zM299 85h106v-42h-106v42z',
      camera_roll:
        'M427 320v43h-43v-43h43zM427 128v43h-43v-43h43zM341 320v43h-42v-43h42zM341 128v43h-42v-43h42zM256 320v43h-43v-43h43zM256 128v43h-43v-43h43zM299 405h170v-320h-170c0 -23 -20 -42 -43 -42h-171c-23 0 -42 19 -42 42v320c0 23 19 43 42 43h22v21c0 12 9 22 21 22h85c12 0 22 -10 22 -22v-21h21c23 0 43 -20 43 -43z',
      cancel:
        'M363 179l-77 77l77 77l-30 30l-77 -77l-77 77l-30 -30l77 -77l-77 -77l30 -30l77 77l77 -77zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      card_giftcard:
        'M427 213v128h-109l45 -60l-35 -25c-24.0378 32.6288 -48.3187 65.0147 -72 98c-23.6829 -32.9837 -47.9614 -65.3719 -72 -98l-35 25l45 60h-109v-128h342zM427 107v42h-342v-42h342zM192 427c-12 0 -21 -10 -21 -22s9 -21 21 -21s21 9 21 21s-9 22 -21 22zM320 427c-12 0 -21 -10 -21 -22s9 -21 21 -21s21 9 21 21s-9 22 -21 22zM427 384c24 0 42 -19 42 -43v-234c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v234c0 24 18 43 42 43h47c-2 7 -4 14 -4 21c0 35 29 64 64 64c22 0 41 -11 53 -28l11 -15l11 15c12 17 31 28 53 28c35 0 64 -29 64 -64c0 -7 -2 -14 -4 -21h47z',
      card_membership:
        'M427 299v128h-342v-128h342zM427 192v43h-342v-43h342zM427 469c24 0 42 -18 42 -42v-235c0 -24 -18 -43 -42 -43h-86v-106l-85 42l-85 -42v106h-86c-24 0 -42 19 -42 43v235c0 24 18 42 42 42h342z',
      card_travel:
        'M427 213v128h-64v-42h-43v42h-128v-42h-43v42h-64v-128h342zM427 107v42h-342v-42h342zM192 427v-43h128v43h-128zM427 384c24 0 42 -19 42 -43v-234c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v234c0 24 18 43 42 43h64v43c0 24 19 42 43 42h128c24 0 43 -18 43 -42v-43h64z',
      casino:
        'M352 320c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM352 128c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM256 224c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM160 320c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM160 128c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      cast: 'M21 299c129 0 235 -105 235 -235h-43c0 106 -86 192 -192 192v43zM21 213c83 0 150 -66 150 -149h-43c0 59 -48 107 -107 107v42zM21 128c35 0 64 -29 64 -64h-64v64zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-149v43h149v298h-384v-64h-43v64c0 23 20 43 43 43h384z',
      cast_connected:
        'M448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-149v43h149v298h-384v-64h-43v64c0 23 20 43 43 43h384zM21 299c129 0 235 -105 235 -235h-43c0 106 -86 192 -192 192v43zM405 363v-214h-120c-27 84 -94 152 -178 179v35h298zM21 213c83 0 150 -66 150 -149h-43c0 59 -48 107 -107 107v42zM21 128c35 0 64 -29 64 -64h-64v64z',
      center_focus_strong:
        'M405 107v85h43v-85c0 -23 -20 -43 -43 -43h-85v43h85zM405 448c23 0 43 -20 43 -43v-85h-43v85h-85v43h85zM107 405v-85h-43v85c0 23 20 43 43 43h85v-43h-85zM107 192v-85h85v-43h-85c-23 0 -43 20 -43 43v85h43zM256 341c47 0 85 -38 85 -85s-38 -85 -85 -85s-85 38 -85 85s38 85 85 85z',
      center_focus_weak:
        'M256 213c23 0 43 20 43 43s-20 43 -43 43s-43 -20 -43 -43s20 -43 43 -43zM256 341c47 0 85 -38 85 -85s-38 -85 -85 -85s-85 38 -85 85s38 85 85 85zM405 107v85h43v-85c0 -23 -20 -43 -43 -43h-85v43h85zM405 448c23 0 43 -20 43 -43v-85h-43v85h-85v43h85zM107 405v-85h-43v85c0 23 20 43 43 43h85v-43h-85zM107 192v-85h85v-43h-85c-23 0 -43 20 -43 43v85h43z',
      change_history: 'M256 427l213 -342h-426zM256 346l-136 -218h272z',
      chat: 'M384 341v43h-256v-43h256zM299 213v43h-171v-43h171zM128 320v-43h256v43h-256zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      chat_bubble: 'M427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      chat_bubble_outline:
        'M427 171v256h-342v-299l43 43h299zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      check: 'M192 167l226 226l30 -30l-256 -256l-119 119l30 30z',
      check_box:
        'M213 149l192 192l-30 31l-162 -162l-76 76l-30 -30zM405 448c24 0 43 -20 43 -43v-298c0 -23 -19 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h298z',
      check_box_outline_blank:
        'M405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298zM405 405h-298v-298h298v298z',
      check_circle:
        'M213 149l192 192l-30 31l-162 -162l-76 76l-30 -30zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      chevron_left: 'M329 354l-98 -98l98 -98l-30 -30l-128 128l128 128z',
      chevron_right: 'M213 384l128 -128l-128 -128l-30 30l98 98l-98 98z',
      child_care:
        'M160 213h192c-16 -38 -53 -64 -96 -64s-80 26 -96 64zM256 107c68.0018 0 125.232 44.8128 143 107c2 0 4 -1 6 -1c23 0 43 20 43 43s-20 43 -43 43c-2 0 -4 -1 -6 -1c-17.7643 62.1749 -74.9972 107 -143 107c-68.0018 0 -125.232 -44.8128 -143 -107c-2 0 -4 1 -6 1c-23 0 -43 -20 -43 -43s20 -43 43 -43c2 0 4 1 6 1c17.7643 -62.1749 74.9972 -107 143 -107zM489 242c-5 -32 -28 -59 -59 -68c-28.2678 -59.1055 -94.8338 -110 -174 -110c-78.8834 0 -145.522 50.0487 -173 110c-31 9 -55 36 -60 68c-1 4 -2 9 -2 14s1 10 2 14c5 32 29 59 60 68c11 24 26 45 46 62c34 30 78 48 127 48c80.292 0 145.109 -49.147 173 -110c31 -9 55 -36 60 -68c1 -4 2 -9 2 -14s-1 -10 -2 -14zM176 288c0 15 12 27 27 27s26 -12 26 -27s-11 -27 -26 -27s-27 12 -27 27zM283 288c0 15 11 27 26 27s27 -12 27 -27s-12 -27 -27 -27s-26 12 -26 27z',
      child_friendly:
        'M363 85c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM171 85c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM412 173c15 -14 25 -34 25 -56c0 -41 -33 -74 -74 -74c-38 0 -69 28 -74 64h-45c-5 -36 -35 -64 -73 -64c-41 0 -75 33 -75 74c0 28 16 53 39 66c-5 7 -45 94 -45 94h-47v43h74l20 -43h311c0 -39 -14 -75 -36 -104zM277 469c94 0 171 -76 171 -170h-171v170z',
      chrome_reader_mode:
        'M448 107v277h-192v-277h192zM448 427c23 0 43 -20 43 -43v-277c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v277c0 23 20 43 43 43h384zM277 203h150v-32h-150v32zM277 309h150v-32h-150v32zM277 256h150v-32h-150v32z',
      class:
        'M128 427v-171l53 32l54 -32v171h-107zM384 469c23 0 43 -19 43 -42v-342c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42v342c0 23 20 42 43 42h256z',
      clear: 'M405 375l-119 -119l119 -119l-30 -30l-119 119l-119 -119l-30 30l119 119l-119 119l30 30l119 -119l119 119z',
      clear_all: 'M149 363h299v-43h-299v43zM64 149v43h299v-43h-299zM107 235v42h298v-42h-298z',
      close: 'M405 375l-119 -119l119 -119l-30 -30l-119 119l-119 -119l-30 30l119 119l-119 119l30 30l119 -119l119 119z',
      closed_caption:
        'M384 277v22c0 12 -9 21 -21 21h-64c-12 0 -22 -9 -22 -21v-86c0 -12 10 -21 22 -21h64c12 0 21 9 21 21v22h-32v-11h-43v64h43v-11h32zM235 277v22c0 12 -10 21 -22 21h-64c-12 0 -21 -9 -21 -21v-86c0 -12 9 -21 21 -21h64c12 0 22 9 22 21v22h-32v-11h-43v64h43v-11h32zM405 427c23 0 43 -20 43 -43v-256c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v256c0 23 19 43 43 43h298z',
      cloud:
        'M413 298c55 -4 99 -50 99 -106c0 -59 -48 -107 -107 -107h-277c-71 0 -128 57 -128 128c0 66 50 120 114 127c27 51 80 87 142 87c78 0 142 -55 157 -129z',
      cloud_circle:
        'M352 171c29 0 53 24 53 53s-24 53 -53 53h-11c0 47 -38 86 -85 86c-40 0 -73 -28 -82 -65l-3 1c-35 0 -64 -29 -64 -64s29 -64 64 -64h181zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      cloud_done:
        'M213 149l141 141l-30 30l-111 -110l-44 44l-30 -30zM413 298c55 -4 99 -50 99 -106c0 -59 -48 -107 -107 -107h-277c-71 0 -128 57 -128 128c0 66 50 120 114 127c27 51 80 87 142 87c78 0 142 -55 157 -129z',
      cloud_download:
        'M363 235h-64v85h-86v-85h-64l107 -107zM413 298c55 -4 99 -50 99 -106c0 -59 -48 -107 -107 -107h-277c-71 0 -128 57 -128 128c0 66 50 120 114 127c27 51 80 87 142 87c78 0 142 -55 157 -129z',
      cloud_off:
        'M165 299h-37c-47 0 -85 -39 -85 -86s38 -85 85 -85h208zM64 400l27 27l357 -357l-27 -27l-43 42h-250c-71 0 -128 57 -128 128c0 69 55 125 123 128zM413 298c55 -4 99 -50 99 -106c0 -36 -18 -68 -45 -87l-31 31c20 11 33 32 33 56c0 35 -29 64 -64 64h-32v11c0 65 -52 117 -117 117c-20 0 -38 -4 -54 -13l-32 31c25 16 54 25 86 25c78 0 142 -55 157 -129z',
      cloud_queue:
        'M405 128c35 0 64 29 64 64s-29 64 -64 64h-32v11c0 65 -52 117 -117 117c-54 0 -99 -36 -113 -85h-15c-47 0 -85 -39 -85 -86s38 -85 85 -85h277zM413 298c55 -4 99 -50 99 -106c0 -59 -48 -107 -107 -107h-277c-71 0 -128 57 -128 128c0 66 50 120 114 127c27 51 80 87 142 87c78 0 142 -55 157 -129z',
      cloud_upload:
        'M299 235h64l-107 106l-107 -106h64v-86h86v86zM413 298c55 -4 99 -50 99 -106c0 -59 -48 -107 -107 -107h-277c-71 0 -128 57 -128 128c0 66 50 120 114 127c27 51 80 87 142 87c78 0 142 -55 157 -129z',
      code: 'M311 158l99 98l-99 98l30 30l128 -128l-128 -128zM201 158l-30 -30l-128 128l128 128l30 -30l-99 -98z',
      collections:
        'M43 384h42v-299h299v-42h-299c-23 0 -42 19 -42 42v299zM235 256l-64 -85h256l-86 106l-63 -79zM469 171c0 -23 -19 -43 -42 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h256c23 0 42 -19 42 -42v-256z',
      collections_bookmark:
        'M427 256v171h-107v-171l53 32zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h256zM85 384v-299h299v-42h-299c-23 0 -42 19 -42 42v299h42z',
      color_lens:
        'M373 256c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM309 341c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM203 341c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM139 256c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM256 448c106 0 192 -77 192 -171c0 -59 -48 -106 -107 -106h-37c-18 0 -32 -14 -32 -32c0 -8 3 -15 8 -21s8 -14 8 -22c0 -18 -14 -32 -32 -32c-106 0 -192 86 -192 192s86 192 192 192z',
      colorize:
        'M148 107l172 172l-41 41l-172 -172zM442 392c8 -8 9 -21 0 -30l-67 -67l41 -41l-30 -30l-30 30l-191 -190h-101v101l190 191l-30 30l30 30l41 -41l67 67c8 8 22 8 30 0z',
      comment:
        'M384 341v43h-256v-43h256zM384 277v43h-256v-43h256zM384 213v43h-256v-43h256zM469 427v-384l-85 85h-299c-23 0 -42 20 -42 43v256c0 23 19 42 42 42h342c23 0 42 -19 42 -42z',
      compare:
        'M405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-106v192l106 -128v277h-106v43h106zM213 128v128l-106 -128h106zM213 448v43h43v-470h-43v43h-106c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h106z',
      compare_arrows: 'M320 235l-85 85l85 85v-64h149v-42h-149v-64zM192 213v64l85 -85l-85 -85v64h-149v42h149z',
      computer:
        'M85 384v-213h342v213h-342zM427 128h85v-43h-512v43h85c-23 0 -42 20 -42 43v213c0 23 19 43 42 43h342c23 0 42 -20 42 -43v-213c0 -23 -19 -43 -42 -43z',
      confirmation_number:
        'M277 331v42h-42v-42h42zM277 235v42h-42v-42h42zM277 139v42h-42v-42h42zM469 299c-23 0 -42 -20 -42 -43s19 -43 42 -43v-85c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v85c24 0 42 20 42 43s-19 43 -42 43v85c0 24 19 43 42 43h342c23 0 42 -19 42 -43v-85z',
      contact_mail:
        'M469 256v128h-170v-128h170zM299 128v21c0 43 -85 66 -128 66s-128 -23 -128 -66v-21h256zM171 384c-35 0 -64 -29 -64 -64s29 -64 64 -64s64 29 64 64s-29 64 -64 64zM469 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-426c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h426zM448 341l-64 -42l-64 42v22l64 -43l64 43v-22z',
      contact_phone:
        'M381 213c-5 13 -8 28 -8 43s3 30 8 43h35l32 42l-42 43c-28 -21 -49 -50 -59 -85c-4 -14 -6 -28 -6 -43s2 -29 6 -43c10 -34 31 -64 59 -85l42 43l-32 42h-35zM299 128v21c0 43 -85 66 -128 66s-128 -23 -128 -66v-21h256zM171 384c-35 0 -64 -29 -64 -64s29 -64 64 -64s64 29 64 64s-29 64 -64 64zM469 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-426c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h426z',
      contacts:
        'M363 149v32c0 36 -71 54 -107 54s-107 -18 -107 -54v-32h214zM256 368c-26 0 -48 -22 -48 -48s22 -48 48 -48s48 22 48 48s-22 48 -48 48zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342zM85 0v43h342v-43h-342zM427 512v-43h-342v43h342z',
      content_copy:
        'M405 64v299h-234v-299h234zM405 405c23 0 43 -19 43 -42v-299c0 -23 -20 -43 -43 -43h-234c-23 0 -43 20 -43 43v299c0 23 20 42 43 42h234zM341 491v-43h-256v-299h-42v299c0 23 19 43 42 43h256z',
      content_cut:
        'M405 448h64v-21l-149 -150l-43 43zM256 245c6 0 11 5 11 11s-5 11 -11 11s-11 -5 -11 -11s5 -11 11 -11zM128 85c23 0 43 19 43 43s-20 43 -43 43s-43 -19 -43 -43s20 -43 43 -43zM128 341c23 0 43 19 43 43s-20 43 -43 43s-43 -19 -43 -43s20 -43 43 -43zM206 349l263 -264v-21h-64l-149 149l-50 -50c5 -11 7 -22 7 -35c0 -47 -38 -85 -85 -85s-85 38 -85 85s38 85 85 85c13 0 24 -2 35 -7l50 50l-50 50c-11 -5 -22 -7 -35 -7c-47 0 -85 38 -85 85s38 85 85 85s85 -38 85 -85c0 -13 -2 -24 -7 -35z',
      content_paste:
        'M405 85v342h-42v-64h-214v64h-42v-342h298zM256 469c-12 0 -21 -9 -21 -21s9 -21 21 -21s21 9 21 21s-9 21 -21 21zM405 469c23 0 43 -19 43 -42v-342c0 -23 -20 -42 -43 -42h-298c-23 0 -43 19 -43 42v342c0 23 20 42 43 42h89c9 25 32 43 60 43s51 -18 60 -43h89z',
      control_point:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM277 363v-86h86v-42h-86v-86h-42v86h-86v42h86v86h42z',
      control_point_duplicate:
        'M320 107c82 0 149 67 149 149s-67 149 -149 149s-149 -67 -149 -149s67 -149 149 -149zM320 448c106 0 192 -86 192 -192s-86 -192 -192 -192s-192 86 -192 192s86 192 192 192zM43 256c0 -60 34 -111 85 -135v-46c-74 26 -128 98 -128 181s54 155 128 181v-46c-51 -24 -85 -75 -85 -135zM341 341v-64h64v-42h-64v-64h-42v64h-64v42h64v64h42z',
      copyright:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM253 317c-30.7612 0 -40 -27.2286 -40 -58v-6c0 -30.7691 9.25381 -58 40 -58c18.7788 0 35 11.4624 35 30h38c0 -19.5209 -10.5691 -34.2021 -22 -44c-12.8931 -11.0512 -27.9049 -18 -51 -18c-54.5845 0 -82 36.0734 -82 90v6c0 25.8562 7.26023 49.4403 20 64c13.1991 15.0847 34.3422 27 62 27c22.1368 0 40.6281 -7.62806 52 -19c11.0024 -11.0024 21 -27.9871 21 -49h-38c0 5 -1 9 -3 13s-4 9 -7 12c-5.41728 5.41728 -14.6761 10 -25 10z',
      create:
        'M442 362l-39 -39l-80 80l39 39c8 8 22 8 30 0l50 -50c8 -8 8 -22 0 -30zM64 144l236 236l80 -80l-236 -236h-80v80z',
      create_new_folder:
        'M405 213v43h-64v64h-42v-64h-64v-43h64v-64h42v64h64zM427 384c24 0 42 -19 42 -43v-213c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v256c0 24 18 43 42 43h128l43 -43h171z',
      credit_card:
        'M427 341v43h-342v-43h342zM427 128v128h-342v-128h342zM427 427c24 0 42 -19 42 -43v-256c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v256c0 24 18 43 42 43h342z',
      crop: 'M149 149h342v-42h-86v-86h-42v86h-214c-23 0 -42 19 -42 42v214h-86v42h86v86h42v-342zM363 192v171h-171v42h171c23 0 42 -19 42 -42v-171h-42z',
      crop_16_9:
        'M405 171v170h-298v-170h298zM405 384c23 0 43 -20 43 -43v-170c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v170c0 23 20 43 43 43h298z',
      crop_3_2:
        'M405 128v256h-298v-256h298zM405 427c23 0 43 -20 43 -43v-256c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v256c0 23 20 43 43 43h298z',
      crop_5_4:
        'M405 149v214h-298v-214h298zM405 405c23 0 43 -19 43 -42v-214c0 -23 -20 -42 -43 -42h-298c-23 0 -43 19 -43 42v214c0 23 20 42 43 42h298z',
      crop_7_5:
        'M405 192v128h-298v-128h298zM405 363c23 0 43 -20 43 -43v-128c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v128c0 23 20 43 43 43h298z',
      crop_din:
        'M405 107v298h-298v-298h298zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      crop_free:
        'M405 448c23 0 43 -20 43 -43v-85h-43v85h-85v43h85zM405 107v85h43v-85c0 -23 -20 -43 -43 -43h-85v43h85zM107 192v-85h85v-43h-85c-23 0 -43 20 -43 43v85h43zM64 405c0 23 20 43 43 43h85v-43h-85v-85h-43v85z',
      crop_landscape:
        'M405 149v214h-298v-214h298zM405 405c23 0 43 -19 43 -42v-214c0 -23 -20 -42 -43 -42h-298c-23 0 -43 19 -43 42v214c0 23 20 42 43 42h298z',
      crop_original:
        'M298 250l75 -101h-234l58 76l42 -51zM405 107v298h-298v-298h298zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      crop_portrait:
        'M363 107v298h-214v-298h214zM363 448c23 0 42 -20 42 -43v-298c0 -23 -19 -43 -42 -43h-214c-23 0 -42 20 -42 43v298c0 23 19 43 42 43h214z',
      crop_rotate:
        'M171 171h256v-43h-43v-43h-43v43h-170c-24 0 -43 20 -43 43v170h-43v43h43v43h43v-256zM341 213v128h-128v43h128c23 0 43 -19 43 -43v-128h-43zM257 512c134 0 244 -104 255 -235h-32c-8 80 -57 148 -127 181l-29 -28l-81 81c5 0 9 1 14 1zM159 54l29 28l81 -81c-5 0 -9 -1 -14 -1c-134 0 -244 104 -255 235h32c8 -80 57 -148 127 -181z',
      crop_square:
        'M384 128v256h-256v-256h256zM384 427c23 0 43 -20 43 -43v-256c0 -23 -20 -43 -43 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 43 43 43h256z',
      dashboard:
        'M277 448h171v-128h-171v128zM277 64v213h171v-213h-171zM64 64v128h171v-128h-171zM64 235v213h171v-213h-171z',
      data_usage:
        'M256 107c47 0 89 22 116 56l56 -33c-39 -53 -101 -87 -172 -87c-118 0 -213 95 -213 213c0 111 84 201 192 212v-64c-72 -10 -128 -73 -128 -148c0 -83 66 -149 149 -149zM277 468c108 -11 192 -101 192 -212c0 -31 -6 -61 -18 -87l-56 33c6 17 10 35 10 54c0 75 -56 138 -128 148v64z',
      date_range:
        'M405 85v235h-298v-235h298zM405 427c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-298c-24 0 -43 19 -43 42v299c0 23 19 43 43 43h21v42h43v-42h170v42h43v-42h21zM363 277v-42h-43v42h43zM277 277v-42h-42v42h42zM192 277v-42h-43v42h43z',
      dehaze: 'M43 395h426v-43h-426v43zM43 288h426v-43h-426v43zM43 181h426v-42h-426v42z',
      delete:
        'M405 427v-43h-298v43h74l22 21h106l22 -21h74zM128 107v256h256v-256c0 -23 -20 -43 -43 -43h-170c-23 0 -43 20 -43 43z',
      delete_forever:
        'M331 427h74v-43h-298v43h74l22 21h106zM180 259l46 -46l-45 -45l30 -30l45 45l45 -45l30 30l-45 45l45 46l-30 30l-45 -46l-45 46zM128 107v256h256v-256c0 -23 -20 -43 -43 -43h-170c-23 0 -43 20 -43 43z',
      delete_sweep:
        'M299 405v-42h-256v42h64l21 22h85l22 -22h64zM64 128v213h213v-213c0 -23 -19 -43 -42 -43h-128c-23 0 -43 20 -43 43zM320 256h128v-43h-128v43zM320 341h149v-42h-149v42zM320 171h85v-43h-85v43z',
      description:
        'M277 320h118l-118 117v-117zM341 213v43h-170v-43h170zM341 128v43h-170v-43h170zM299 469l128 -128v-256c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42l1 342c0 23 19 42 42 42h171z',
      desktop_mac:
        'M448 213v214h-384v-214h384zM448 469c23 0 43 -19 43 -42v-256c0 -23 -20 -43 -43 -43h-149l42 -64v-21h-170v21l42 64h-149c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h384z',
      desktop_windows:
        'M448 171v256h-384v-256h384zM448 469c23 0 43 -19 43 -42v-256c0 -23 -20 -43 -43 -43h-149v-43h42v-42h-170v42h42v43h-149c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h384z',
      details: 'M136 384l120 -213l120 213h-240zM64 427h384l-192 -342z',
      developer_board:
        'M256 277h85v-128h-85v128zM128 363h107v-107h-107v107zM256 363h85v-64h-85v64zM128 235h107v-86h-107v86zM384 107v298h-299v-298h299zM469 320h-42v-43h42v-42h-42v-43h42v-43h-42v-42c0 -23 -20 -43 -43 -43h-299c-23 0 -42 20 -42 43v298c0 23 19 43 42 43h299c23 0 43 -20 43 -43v-42h42v-43z',
      developer_mode:
        'M363 107v42h42v-85c0 -23 -19 -43 -42 -43h-214c-23 0 -42 20 -42 43v85h42v-42h214zM213 188l-30 -30l-98 98l98 98l30 -30l-67 -68zM329 158l-30 30l67 68l-67 68l30 30l98 -98zM149 405v-42h-42v85c0 23 19 43 42 43l214 -1c23 0 42 -19 42 -42v-85h-42v42h-214z',
      device_hub:
        'M363 171h85v-107h-107v65l-85 90l-85 -90v-65h-107v107h85l86 85v68c-25 9 -43 32 -43 60c0 35 29 64 64 64s64 -29 64 -64c0 -28 -18 -51 -43 -60v-68z',
      devices:
        'M469 149v150h-85v-150h85zM491 341c12 0 21 -9 21 -21v-213c0 -12 -9 -22 -21 -22h-128c-12 0 -22 10 -22 22v213c0 12 10 21 22 21h128zM85 384v-235h214v-64h-299v64h43v235c0 23 19 43 42 43h384v-43h-384z',
      devices_other:
        'M448 128v171h-85v-171h85zM469 341c11 0 22 -10 22 -21v-213c0 -11 -11 -22 -22 -22h-128c-11 0 -21 11 -21 22v213c0 11 10 21 21 21h128zM235 139c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM277 256v-38c13 -12 22 -28 22 -47s-9 -36 -22 -48v-38h-85v38c-13 12 -21 29 -21 48s8 35 21 47v38h85zM64 384v-256h85v-43h-85c-23 0 -43 20 -43 43v256c0 23 20 43 43 43h384v-43h-384z',
      dialer_sip:
        'M427 181c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22l-47 -47c31 -61 81 -110 141 -141l47 47c6 6 15 7 22 5c24 -8 49 -12 76 -12zM427 405v22h-22v-22h22zM384 448h64v-64h-43v-43h-21v107zM320 405v-64h-64v22h43v21h-43v64h64v-21h-43v-22h43zM363 448v-107h-22v107h22z',
      dialpad:
        'M256 491c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM256 363c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM384 363c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM384 235c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM256 235c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM384 405c-23 0 -43 20 -43 43s20 43 43 43s43 -20 43 -43s-20 -43 -43 -43zM128 235c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM128 363c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM128 491c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM256 107c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43z',
      directions:
        'M299 203l74 74l-74 75v-53h-107c-12 0 -21 -10 -21 -22v-85h42v64h86v-53zM463 271c8 -9 8 -22 0 -30l-192 -192c-8 -8 -22 -8 -30 0l-192 192c-8 8 -8 22 0 30l192 192c8 8 22 8 30 0z',
      directions_bike:
        'M405 75c41 0 75 33 75 74s-34 75 -75 75s-74 -34 -74 -75s33 -74 74 -74zM405 256c60 0 107 -47 107 -107s-47 -106 -107 -106s-106 46 -106 106s46 107 106 107zM230 288l47 -49v-132h-42v106l-69 60c-9 6 -12 17 -12 30c0 11 3 21 12 30l60 60c6 9 17 12 30 12s23 -3 34 -12l41 -41c19 -19 44 -32 76 -32v-43c-45 0 -80 17 -108 45l-17 17zM107 75c41 0 74 33 74 74s-33 75 -74 75s-75 -34 -75 -75s34 -74 75 -74zM107 256c60 0 106 -47 106 -107s-46 -106 -106 -106s-107 46 -107 106s47 107 107 107zM331 395c-23 0 -43 19 -43 42s20 43 43 43s42 -20 42 -43s-19 -42 -42 -42z',
      directions_boat:
        'M128 384v-85l128 42l128 -42v85h-256zM84 107l-40 142c-4.78212 14.3464 3.99001 23.6633 14 27l27 9v99c0 23 20 43 43 43h64v64h128v-64h64c23 0 43 -20 43 -43v-99l27 -9c10.0202 -3.34008 18.7871 -12.6386 14 -27l-40 -142h-1c-34 0 -65 18 -86 42c-21 -24 -51 -42 -85 -42s-64 18 -85 42c-21 -24 -52 -42 -86 -42h-1zM427 64h42v-43h-42c-29 0 -59 7 -86 21c-54 -28 -116 -28 -170 0c-27 -14 -57 -21 -86 -21h-42v43h42c30 0 60 10 86 28c52 -36 118 -36 170 0c26 -18 56 -28 86 -28z',
      directions_bus:
        'M384 277v107h-256v-107h256zM352 149c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM160 149c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM85 171v213c0 75 77 85 171 85s171 -10 171 -85v-213c0 -19 -9 -36 -22 -48v-38c0 -12 -9 -21 -21 -21h-21c-12 0 -22 9 -22 21v22h-170v-22c0 -12 -10 -21 -22 -21h-21c-12 0 -21 9 -21 21v38c-13 12 -22 29 -22 48z',
      directions_car:
        'M107 277h298l-32 96h-234zM373 171c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM139 171c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM404 384l44 -128v-171c0 -12 -9 -21 -21 -21h-22c-12 0 -21 9 -21 21v22h-256v-22c0 -12 -9 -21 -21 -21h-22c-12 0 -21 9 -21 21v171l44 128c4 13 17 21 31 21h234c14 0 27 -8 31 -21z',
      directions_railway:
        'M384 299v106h-256v-106h256zM256 149c23 0 43 20 43 43s-20 43 -43 43s-43 -20 -43 -43s20 -43 43 -43zM85 181v224c0 75 77 86 171 86s171 -11 171 -86v-224c0 -41 -34 -74 -75 -74l32 -32v-11h-256v11l32 32c-41 0 -75 33 -75 74z',
      directions_run:
        'M211 99l-149 29l8 43l105 -21l34 173l-39 -15v-73h-42v100l111 47c6 0 11 2 17 2c15 0 27 -8 36 -21l21 -34c17 -30 51 -51 92 -51v-43c-47 0 -89 21 -117 53l-13 -64l45 -42v-160h-43v128l-45 42zM288 395c-23 0 -43 20 -43 43s20 42 43 42s42 -19 42 -42s-19 -43 -42 -43z',
      directions_subway:
        'M384 277v107h-107v-107h107zM352 149c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM235 277v107h-107v-107h107zM160 149c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM256 469c94 0 171 -10 171 -85v-203c0 -41 -34 -74 -75 -74l32 -32v-11h-256v11l32 32c-41 0 -75 33 -75 74v203c0 75 77 85 171 85z',
      directions_transit:
        'M384 277v107h-107v-107h107zM352 149c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM235 277v107h-107v-107h107zM160 149c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM256 469c94 0 171 -10 171 -85v-203c0 -41 -34 -74 -75 -74l32 -32v-11h-256v11l32 32c-41 0 -75 33 -75 74v203c0 75 77 85 171 85z',
      directions_walk:
        'M209 322l-60 -301h45l39 171l44 -43v-128h43v160l-45 43l13 64c28 -32 70 -53 117 -53v42c-41 0 -74 22 -91 52l-22 34c-9 13 -21 21 -36 21c-6 0 -11 -2 -17 -2l-111 -47v-100h43v72l38 15zM288 395c-23 0 -43 19 -43 42s20 43 43 43s43 -20 43 -43s-20 -42 -43 -42z',
      disc_full:
        'M213 213c23 0 43 20 43 43s-20 43 -43 43s-42 -20 -42 -43s19 -43 42 -43zM213 427c94 0 171 -77 171 -171s-77 -171 -171 -171s-170 77 -170 171s76 171 170 171zM427 363h42v-107h-42v107zM427 171v42h42v-42h-42z',
      dns: 'M149 320c23 0 43 20 43 43s-20 42 -43 42s-42 -19 -42 -42s19 -43 42 -43zM427 448c12 0 21 -9 21 -21v-128c0 -12 -9 -22 -21 -22h-342c-12 0 -21 10 -21 22v128c0 12 9 21 21 21h342zM149 107c23 0 43 19 43 42s-20 43 -43 43s-42 -20 -42 -43s19 -42 42 -42zM427 235c12 0 21 -10 21 -22v-128c0 -12 -9 -21 -21 -21h-342c-12 0 -21 9 -21 21v128c0 12 9 22 21 22h342z',
      do_not_disturb:
        'M391 151c23 29 36 66 36 105c0 94 -77 171 -171 171c-39 0 -76 -13 -105 -36zM256 85c39 0 76 13 105 36l-240 240c-23 -29 -36 -66 -36 -105c0 -94 77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      do_not_disturb_alt:
        'M256 85c94 0 171 77 171 171c0 38 -14 75 -37 105l-239 -239c30 -23 67 -37 105 -37zM85 256c0 -38 14 -75 37 -105l239 239c-30 23 -67 37 -105 37c-94 0 -171 -77 -171 -171zM256 469c117 0 213 -96 213 -213s-96 -213 -213 -213s-213 96 -213 213s96 213 213 213z',
      do_not_disturb_off:
        'M149 235h74l-43 42h-31v-42zM48 464l416 -416l-28 -27l-59 60c-34 -24 -76 -38 -121 -38c-118 0 -213 95 -213 213c0 45 14 87 38 121l-60 59zM363 277h-74l-154 154c34 24 76 38 121 38c118 0 213 -95 213 -213c0 -45 -14 -87 -38 -121l-99 100h31v42z',
      do_not_disturb_on:
        'M363 235v42h-214v-42h214zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      dock: 'M341 192v213h-170v-213h170zM341 490c23 0 43 -19 43 -42v-299c0 -23 -20 -42 -43 -42h-170c-23 0 -43 19 -43 42v299c0 23 20 43 43 43zM171 21v43h170v-43h-170z',
      domain:
        'M384 192v-43h-43v43h43zM384 277v-42h-43v42h43zM427 107v213h-171v-43h43v-42h-43v-43h43v-43h-43v-42h171zM213 363v42h-42v-42h42zM213 277v43h-42v-43h42zM213 192v43h-42v-43h42zM213 107v42h-42v-42h42zM128 363v42h-43v-42h43zM128 277v43h-43v-43h43zM128 192v43h-43v-43h43zM128 107v42h-43v-42h43zM256 363h213v-299h-426v384h213v-85z',
      done: 'M192 166l226 227l30 -30l-256 -256l-119 119l29 30z',
      done_all:
        'M9 226l30 30l119 -119l-30 -30zM474 393l31 -30l-256 -256l-120 119l31 30l89 -89zM384 363l-135 -136l-30 30l135 136z',
      donut_large:
        'M277 108c64 9 119 63 128 127h64c-10 -107 -85 -182 -192 -192v65zM405 277c-9 64 -64 118 -128 127v65c107 -10 182 -85 192 -192h-64zM235 404c-64 -10 -128 -73 -128 -148s64 -138 128 -148v-65c-107 11 -192 102 -192 213s85 202 192 213v-65z',
      donut_small:
        'M277 195c21 6 33 22 40 40h152c-10 -101 -85 -182 -192 -192v152zM317 277c-7 18 -19 34 -40 40v152c107 -10 182 -91 192 -192h-152zM235 317c-21 -9 -43 -33 -43 -61s22 -52 43 -61v-152c-107 11 -192 102 -192 213s85 202 192 213v-152z',
      drafts:
        'M256 235l176 110l-176 103l-176 -103zM469 341v-213c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v213c0 15 8 30 20 37l193 113l193 -113c12 -7 20 -22 20 -37z',
      drag_handle: 'M85 192v43h342v-43h-342zM427 320v-43h-342v43h342z',
      drive_eta:
        'M107 299h298l-32 96h-234zM373 192c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM139 192c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM404 405l44 -128v-170c0 -12 -9 -22 -21 -22h-22c-12 0 -21 10 -21 22v21h-256v-21c0 -12 -9 -22 -21 -22h-22c-12 0 -21 10 -21 22v170l44 128c4 13 17 22 31 22h234c14 0 27 -9 31 -22z',
      dvr: 'M149 256v-43h-42v43h42zM149 341v-42h-42v42h42zM405 256v-43h-234v43h234zM405 341v-42h-234v42h234zM448 149v256h-384v-256h384zM448 448c23 0 43 -20 43 -43l-1 -256c0 -23 -19 -42 -42 -42h-107v-43h-170v43h-107c-23 0 -43 19 -43 42v256c0 23 20 43 43 43h384z',
      edit: 'M442 362l-39 -39l-80 80l39 39c8 8 22 8 30 0l50 -50c8 -8 8 -22 0 -30zM64 144l236 236l80 -80l-236 -236h-80v80z',
      edit_location:
        'M318 351c3 3 3 8 0 11l-20 20c-3 3 -8 3 -11 0l-15 -15l31 -31zM223 256l71 71l-31 31l-71 -71v-31h31zM256 469c82 0 149 -67 149 -149c0 -112 -149 -277 -149 -277s-149 165 -149 277c0 82 67 149 149 149z',
      eject: 'M256 405l142 -213h-284zM107 149h298v-42h-298v42z',
      email:
        'M427 341v43l-171 -107l-171 107v-43l171 -106zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342z',
      enhanced_encryption:
        'M341 171v42h-64v64h-42v-64h-64v-42h64v-64h42v64h64zM190 384v-43h132v43c0 36 -30 66 -66 66s-66 -30 -66 -66zM384 341c23 0 43 -19 43 -42v-214c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42v214c0 23 20 42 43 42h21v43c0 59 48 107 107 107s107 -48 107 -107v-43h21z',
      equalizer: 'M341 320h86v-235h-86v235zM85 85v171h86v-171h-86zM213 85v342h86v-342h-86z',
      error:
        'M277 235v128h-42v-128h42zM277 149v43h-42v-43h42zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      error_outline:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM235 363h42v-128h-42v128zM235 192h42v-43h-42v43z',
      euro_symbol:
        'M320 117c35 0 66 13 90 34l38 -38c-34 -31 -79 -49 -128 -49c-84 0 -155 54 -181 128h-75v43h65c-1 7 -1 14 -1 21s0 14 1 21h-65v43h75c26 74 97 128 181 128c49 0 94 -18 128 -49l-38 -38c-24 21 -56 34 -90 34c-53 0 -100 -31 -123 -75h123v-43h-137c-1 -7 -2 -14 -2 -21s1 -14 2 -21h137v-43h-123c23 -44 69 -75 123 -75z',
      ev_station:
        'M171 128l85 149h-43v107l-85 -160h43v-96zM384 299c12 0 21 9 21 21s-9 21 -21 21s-21 -9 -21 -21s9 -21 21 -21zM422 358c10 -10 15 -23 15 -38v-203c0 -29 -24 -53 -53 -53s-53 24 -53 53v107h-32v-160h-214v341c0 23 20 43 43 43h128c23 0 43 -20 43 -43v-149h21c23 0 43 -20 43 -43v-96c0 -12 9 -21 21 -21s21 9 21 21v154c-7 -3 -13 -4 -21 -4c-29 0 -53 24 -53 53c0 23 14 42 34 50l-45 45l23 22z',
      event:
        'M405 107v234h-298v-234h298zM341 491h43v-43h21c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h21v43h43v-43h170v43zM363 256v-107h-107v107h107z',
      event_available:
        'M405 107v234h-298v-234h298zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h21v43h43v-43h170v43h43v-43h21zM353 276l-127 -127l-68 68l23 23l45 -45l104 104z',
      event_busy:
        'M405 107v234h-298v-234h298zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h21v43h43v-43h170v43h43v-43h21zM199 149l-23 23l52 52l-52 52l23 23l52 -52l52 52l22 -23l-52 -52l52 -52l-22 -23l-52 52z',
      event_note:
        'M299 213v-42h-150v42h150zM405 107v234h-298v-234h298zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h21v43h43v-43h170v43h43v-43h21zM363 299v-43h-214v43h214z',
      event_seat:
        'M363 235h-214v170c0 23 20 43 43 43h128c23 0 43 -20 43 -43v-170zM43 299h64v-64h-64v64zM405 299h64v-64h-64v64zM85 64v128h342v-128h-64v64h-214v-64h-64z',
      exit_to_app:
        'M405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v85h43v-85h298v298h-298v-85h-43v85c0 23 19 43 43 43h298zM215 179l55 56h-206v42h206l-55 56l30 30l107 -107l-107 -107z',
      expand_less: 'M256 341l128 -128l-30 -30l-98 98l-98 -98l-30 30z',
      expand_more: 'M354 329l30 -30l-128 -128l-128 128l30 30l98 -98z',
      explicit:
        'M320 320v43h-128v-214h128v43h-85v43h85v42h-85v43h85zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      explore:
        'M303 209l81 175l-175 -81l-81 -175zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM256 279c13 0 23 -10 23 -23s-10 -23 -23 -23s-23 10 -23 23s10 23 23 23z',
      exposure:
        'M427 85v342l-342 -342h342zM107 405v-42h128v42h-128zM427 469c23 0 42 -19 42 -42v-342c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v342c0 23 19 42 42 42h342zM320 149h-43v43h43v43h43v-43h42v-43h-42v-42h-43v42z',
      exposure_neg_1: 'M405 128h-42v227l-64 -22v36l100 36h6v-277zM85 277h171v-42h-171v42z',
      exposure_neg_2:
        'M43 277h170v-42h-170v42zM351 405c51.6805 0 86 -23.4377 86 -75c0 -8 -1 -17 -4 -25s-6 -17 -11 -25c-10.9564 -17.5303 -25.11 -35.11 -40 -50l-61 -66h127v-36h-184v32l89 97c13.5256 13.5256 22.2329 25.3882 31 40c5.07755 8.46258 7 15.5272 7 28c0 6 0 13 -2 18c-5.9589 14.8973 -17.1504 26 -38 26c-30.4379 0 -46 -18.4676 -46 -49h-46c0 25.6678 10.3448 46.3448 24 60c15.6925 15.6925 36.8462 25 68 25z',
      exposure_plus_1: 'M427 128h-43v227l-64 -22v36l100 36h7v-277zM213 363v-86h86v-42h-86v-86h-42v86h-86v42h86v86h42z',
      exposure_plus_2:
        'M171 363v-86h85v-42h-85v-86h-43v86h-85v42h85v86h43zM342 164h127v-36h-184v32l89 97c13.5256 13.5256 22.2329 25.3882 31 40c4.82857 8.04762 8 16.6883 8 28c0 13.988 -4.98597 22.9813 -11 31c-6.38798 8.51731 -15.0381 13 -30 13c-15.4008 0 -27.3364 -6.33642 -35 -14c-6.99604 -6.99604 -11 -21.7099 -11 -35h-46c0 25.6678 10.3448 46.3448 24 60c8 8 17 15 29 19s25 6 40 6c14 0 25 -2 36 -5c10 -4 20 -8 27 -15c13.4025 -11.4878 23 -30.9925 23 -55c0 -20.2222 -7.3586 -36.1738 -16 -50c-5 -8 -10 -17 -17 -25s-15 -17 -23 -25z',
      exposure_zero:
        'M299 296c0 25.8021 -1.44348 42.6652 -11 57c-4 6 -9 9 -14 12s-11 4 -18 4s-13 -1 -18 -4s-10 -6 -14 -12c-9.53524 -14.3029 -11 -31.2267 -11 -57v-57c0 -34.3202 4.66098 -58.7966 25 -71c5 -3 11 -4 18 -4c16.7682 0 24.8052 6.20777 32 17c8.87006 13.3051 12 34.4084 12 58v57h-1zM168 289c0 68.5293 21.3782 116 88 116c46.5088 0 71.845 -23.9186 82 -62c4 -15 7 -32 7 -54v-44h-1c0 -39.7402 -7.68654 -69.0255 -24 -90c-8 -9 -17 -17 -28 -21s-23 -6 -36 -6s-25 2 -36 6s-20 12 -28 21c-17.4464 19.6272 -24 51.2554 -24 90v44z',
      extension:
        'M437 277c29 0 54 -24 54 -53s-25 -53 -54 -53h-32v-86c0 -23 -19 -42 -42 -42h-81v32c0 32 -26 57 -58 57s-58 -25 -58 -57v-32h-81c-23 0 -42 19 -42 42v81h32c32 0 57 26 57 58s-25 58 -57 58h-32v81c0 23 19 42 42 42h86v32c0 29 24 54 53 54s53 -25 53 -54v-32h86c23 0 42 -19 42 -42v-86h32z',
      face: 'M256 85c94 0 171 77 171 171c0 17 -3 33 -7 48c-15 -4 -31 -5 -48 -5c-72 0 -135 35 -174 90c-21 -51 -62 -93 -112 -115c-1 -6 -1 -12 -1 -18c0 -94 77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM320 261c15 0 27 -11 27 -26s-12 -27 -27 -27s-27 12 -27 27s12 26 27 26zM192 261c15 0 27 -11 27 -26s-12 -27 -27 -27s-27 12 -27 27s12 26 27 26z',
      fast_forward: 'M277 384l182 -128l-182 -128v256zM85 128v256l182 -128z',
      fast_rewind: 'M245 256l182 128v-256zM235 128l-182 128l182 128v-256z',
      favorite:
        'M256 57l-31 28c-110 100 -182 165 -182 246c0 66 51 117 117 117c37 0 73 -18 96 -45c23 27 59 45 96 45c66 0 117 -51 117 -117c0 -81 -72 -147 -182 -247z',
      favorite_border:
        'M258 116c102 92 169 153 169 215c0 43 -32 74 -75 74c-33 0 -65 -21 -76 -50h-40c-11 29 -43 50 -76 50c-43 0 -75 -31 -75 -74c0 -62 67 -123 169 -215l2 -2zM352 448c66 0 117 -51 117 -117c0 -81 -72 -146 -182 -246l-31 -28l-31 27c-110 100 -182 166 -182 247c0 66 51 117 117 117c37 0 73 -18 96 -45c23 27 59 45 96 45z',
      featured_play_list:
        'M256 363v42h-192v-42h192zM256 277v43h-192v-43h192zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384z',
      featured_video:
        'M256 256v149h-192v-149h192zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384z',
      feedback:
        'M277 299v85h-42v-85h42zM277 213v43h-42v-43h42zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      fiber_dvr:
        'M448 267v21c0 18 -14 32 -32 32h-75v-128h32v43h25l18 -43h32l-19 45c11 5 19 17 19 30zM269 192l38 128h-32l-22 -73l-21 73h-32l37 -128h32zM171 224v64c0 18 -14 32 -32 32h-75v-128h75c18 0 32 14 32 32zM448 448c24 0 43 -19 43 -43v-298c0 -23 -19 -43 -43 -43h-384c-24 0 -43 20 -43 43v298c0 24 19 43 43 43h384zM96 288h43v-64h-43v64zM373 288h43v-21h-43v21z',
      fiber_manual_record: 'M85 256c0 94 77 171 171 171s171 -77 171 -171s-77 -171 -171 -171s-171 77 -171 171z',
      fiber_new:
        'M437 213v107h-26v-96h-24v75h-27v-75h-24v96h-27v-107c0 -12 10 -21 22 -21h85c12 0 21 9 21 21zM288 293v27h-85v-128h85v27h-53v23h53v27h-53v24h53zM181 192v128h-26v-75l-54 75h-26v-128h26v75l55 -75h25zM427 427c24 0 42 -19 42 -43v-256c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v256c0 24 18 43 42 43h342z',
      fiber_pin:
        'M427 192v128h-27v-75l-53 75h-27v-128h27v75l54 -75h26zM267 192v128h-32v-128h32zM192 267v21c0 18 -14 32 -32 32h-75v-128h32v43h43c18 0 32 14 32 32zM427 427c24 0 42 -19 42 -43v-256c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v256c0 24 18 43 42 43h342zM117 288h43v-21h-43v21z',
      fiber_smart_record:
        'M363 421c74 -19 128 -85 128 -165s-54 -146 -128 -165v44c50 17 85 65 85 121s-35 104 -85 121v44zM21 256c0 94 77 171 171 171s171 -77 171 -171s-77 -171 -171 -171s-171 77 -171 171z',
      file_download: 'M107 128h298v-43h-298v43zM405 320l-149 -149l-149 149h85v128h128v-128h85z',
      file_upload: 'M107 128h298v-43h-298v43zM192 171v128h-85l149 149l149 -149h-85v-128h-128z',
      filter_base:
        'M448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43zM340 292l76 -100h-235l59 75l42 -50z',
      filter_1:
        'M448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299zM299 192v171h-43v42h85v-213h-42zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43z',
      filter_2:
        'M363 235v-43h-128v85c0 24 19 43 42 43h43v43h-85v42h85c23 0 43 -18 43 -42v-43c0 -24 -20 -43 -43 -43h-43v-42h86zM448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43z',
      filter_3:
        'M363 235c0 -24 -20 -43 -43 -43h-85v43h85v42h-43v43h43v43h-85v42h85c23 0 43 -18 43 -42v-32c0 -18 -14 -32 -32 -32c18 0 32 -14 32 -32v-32zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43zM448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299z',
      filter_4:
        'M448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299zM320 192v85h-85v128h42v-85h43v85h43v-213h-43zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43z',
      filter_5:
        'M363 235c0 -24 -20 -43 -43 -43h-85v43h85v42h-85v128h128v-42h-86v-43h43c23 0 43 -19 43 -43v-42zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43zM448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299z',
      filter_6:
        'M277 277v-42h43v42h-43zM277 192c-23 0 -42 19 -42 43v128c0 24 19 42 42 42h86v-42h-86v-43h43c23 0 43 -19 43 -43v-42c0 -24 -20 -43 -43 -43h-43zM448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43z',
      filter_7:
        'M277 192h-42l85 171h-85v42h128v-42zM448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43z',
      filter_8:
        'M277 277v-42h43v42h-43zM277 363v-43h43v43h-43zM277 192c-23 0 -42 19 -42 43v32c0 18 14 32 32 32c-18 0 -32 14 -32 32v32c0 24 19 42 42 42h43c23 0 43 -18 43 -42v-32c0 -18 -14 -32 -32 -32c18 0 32 -14 32 -32v-32c0 -24 -20 -43 -43 -43h-43zM448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43z',
      filter_9:
        'M320 320v43h-43v-43h43zM320 405c23 0 43 -18 43 -42v-128c0 -24 -20 -43 -43 -43h-85v43h85v42h-43c-23 0 -42 19 -42 43v43c0 24 19 42 42 42h43zM448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43z',
      filter_9_plus:
        'M448 320v128h-299v-299h299v128h-43v-42h-42v42h-43v43h43v43h42v-43h43zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299zM235 320h21v21h-21v-21zM299 256c0 -24 -20 -43 -43 -43h-64v43h64v21h-21c-23 0 -43 19 -43 43v21c0 24 20 43 43 43h21c23 0 43 -19 43 -43v-85zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43z',
      filter_b_and_w:
        'M405 107v298h-149v-128zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298zM256 277l-149 -170h149v170z',
      filter_center_focus:
        'M256 320c35 0 64 -29 64 -64s-29 -64 -64 -64s-64 29 -64 64s29 64 64 64zM405 107v85h43v-85c0 -23 -20 -43 -43 -43h-85v43h85zM405 448c23 0 43 -20 43 -43v-85h-43v85h-85v43h85zM107 405v-85h-43v85c0 23 20 43 43 43h85v-43h-85zM107 192v-85h85v-43h-85c-23 0 -43 20 -43 43v85h43z',
      filter_drama:
        'M405 128c35 0 64 29 64 64s-29 64 -64 64h-32v11c0 65 -52 117 -117 117c-38 0 -72 -18 -94 -47c54 -15 94 -65 94 -124h-43c0 47 -38 86 -85 86s-85 -39 -85 -86s38 -85 85 -85h277zM413 298c55 -4 99 -50 99 -106c0 -59 -48 -107 -107 -107h-277c-71 0 -128 57 -128 128c0 66 50 120 114 127c27 51 80 87 142 87c78 0 142 -55 157 -129z',
      filter_frames:
        'M384 341h-256v-213h256zM427 85v299h-96l-74 75l-75 -75h-97v-299h342zM427 427c23 0 42 -20 42 -43v-299c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h86l85 85l85 -85h86z',
      filter_hdr: 'M299 384l192 -256h-470l128 171l96 -128l34 25l-60 81z',
      filter_list: 'M128 235v42h256v-42h-256zM64 384h384v-43h-384v43zM213 128v43h86v-43h-86z',
      filter_none:
        'M448 149v299h-299v-299h299zM448 491c23 0 43 -20 43 -43v-299c0 -23 -20 -42 -43 -42h-299c-23 0 -42 19 -42 42v299c0 23 19 43 42 43h299zM64 405v-341h341v-43h-341c-23 0 -43 20 -43 43v341h43z',
      filter_tilt_shift:
        'M121 91l30 30c24 -18 53 -30 84 -34v-43c-43 4 -82 21 -114 47zM277 87c31 4 60 16 83 34l31 -30c-32 -26 -71 -43 -114 -47v43zM391 151c18 24 30 52 34 83h43c-4 -43 -21 -81 -47 -113zM320 256c0 -35 -29 -64 -64 -64s-64 29 -64 64s29 64 64 64s64 -29 64 -64zM87 235c4 -31 16 -60 34 -83l-30 -31c-26 32 -43 71 -47 114h43zM121 361c-18 -24 -30 -53 -34 -84h-43c4 43 21 82 47 114zM425 277c-4 31 -16 60 -34 84l30 30c26 -32 43 -71 47 -114h-43zM391 421l-30 -30c-24 18 -53 30 -84 34v43c43 -4 82 -21 114 -47zM235 425c-31 -4 -60 -16 -84 -34l-30 30c32 26 71 43 114 47v-43z',
      filter_vintage:
        'M256 171c47 0 85 38 85 85s-38 85 -85 85s-85 -38 -85 -85s38 -85 85 -85zM49 137c0 49.2164 31.3621 102.121 82 119c-6 2 -12 6 -18 9c-41 24 -64 66 -64 110c38 22 87 24 128 0c6 -3 12 -7 17 -11c-1 7 -2 13 -2 20c0 47 26 89 64 111c38 -22 64 -64 64 -111c0 -7 -1 -13 -2 -20c5 4 11 8 17 11c41 24 90 22 128 0c0 -44 -23 -86 -64 -110c-6 -3 -12 -7 -18 -9c6 -2 12 -6 18 -9c41 -24 64 -66 64 -110c-38 -22 -87 -24 -128 0c-6 3 -12 7 -17 11c1 -7 2 -13 2 -20c0 -47 -26 -89 -64 -111c-38 22 -64 64 -64 111c0 7 1 13 2 20c-5 -4 -11 -8 -17 -11c-41 -24 -90 -22 -128 0z',
      find_in_page:
        'M192 235c0 35 29 64 64 64s64 -29 64 -64s-29 -64 -64 -64s-64 29 -64 64zM427 94l-82 82c11 17 18 37 18 59c0 59 -48 106 -107 106s-107 -47 -107 -106s48 -107 107 -107c22 0 42 7 59 18l94 -95c-7 -5 -15 -8 -25 -8h-256c-23 0 -43 19 -43 42l1 342c0 23 19 42 42 42h171l128 -128v-247z',
      find_replace:
        'M355 189l103 -104l-31 -31l-104 103c-25 -18 -55 -29 -88 -29c-41 0 -79 17 -106 44l-44 -44v128h128l-54 -54c19 -19 47 -31 76 -31c52 0 94 36 104 85h43c-3 -25 -13 -48 -27 -67zM235 384c-52 0 -95 -36 -105 -85h-43c10 72 73 128 148 128c41 0 78 -17 105 -44l44 44v-128h-128l54 54c-19 19 -46 31 -75 31z',
      fingerprint:
        'M318 43h-3c-34 9 -56 22 -79 45c-30 30 -46 69 -46 111c0 35 29 63 65 63s66 -28 66 -63c0 -23 19 -41 44 -41s45 18 45 41c0 80 -70 146 -155 146c-61 0 -116 -34 -141 -86c-8 -17 -12 -38 -12 -60c0 -17 1 -43 14 -77c4.57857 -13.7357 -15.4693 -18.3268 -20 -7c-10 28 -16 55 -16 84c0 26 5 49 15 69c28 60 91 99 160 99c97 0 176 -76 176 -168c0 -35 -30 -62 -66 -62s-65 27 -65 62c0 23 -20 42 -45 42s-44 -19 -44 -42c0 -36 14 -70 40 -96c20 -20 40 -31 70 -39c6 -1 8 -7 7 -13c-1 -5 -6 -8 -10 -8zM265 199c0 -48.7573 40.2888 -91 96 -91c9.9641 0 32.7732 7.36098 35 -6c1 -6 -3 -12 -9 -13c-12 -2 -23 -2 -26 -2c-25 0 -48 6 -66 19c-32 22 -51 56 -51 93c0 6 5 11 11 11s10 -5 10 -11zM208 47c-3 0 -5 1 -7 3c-19 19 -29 31 -43 57c-15 26 -23 58 -23 92c0 63 54 115 121 115s121 -52 121 -115c0 -6 -5 -10 -11 -10s-11 4 -11 10c0 52 -44 94 -99 94s-99 -42 -99 -94c0 -31 6 -59 19 -82c14 -25 24 -35 40 -52c4 -4 4 -11 0 -15c-2 -2 -5 -3 -8 -3zM75 305c-8.81177 0 -13.8926 7.8456 -9 16c21 30 48 54 80 70c67 35 153 35 220 0c32 -16 59 -39 80 -69c3 -5 2 -12 -3 -15s-12 -2 -15 3c-19 27 -43 47 -72 62c-61 31 -139 32 -200 0c-29 -15 -54 -36 -73 -63c-2 -3 -5 -4 -8 -4zM380 417c-2 0 -4 0 -5 1c-41 21 -77 30 -119 30s-83 -10 -119 -30c-11.6907 -7.0144 -21.6392 12.0165 -10 19c40 22 83 32 129 32c45 0 85 -10 129 -32c9.10556 -5.46333 5.20303 -20 -5 -20z',
      first_page: 'M128 384h43v-256h-43v256zM393 158l-30 -30l-128 128l128 128l30 -30l-98 -98z',
      fitness_center:
        'M439 195l30 -31l-45 -45l30 -31l-30 -30l-31 30l-45 -45l-31 30l-30 -30l-31 30l76 76l-183 183l-76 -76l-30 31l30 30l-30 31l45 45l-30 31l30 30l31 -30l45 45l31 -30l30 30l31 -30l-76 -76l183 -183l76 76l30 -31z',
      flag: 'M307 384h120v-213h-150l-8 42h-120v-149h-42v363h192z',
      flare:
        'M235 21v128h42v-128h-42zM120 150l46 46l30 -30l-46 -46zM316 166l30 30l46 -46l-30 -30zM256 320c35 0 64 -29 64 -64s-29 -64 -64 -64s-64 29 -64 64s29 64 64 64zM363 277h128v-42h-128v42zM392 362l-46 -46l-30 30l46 46zM277 491v-128h-42v128h42zM196 346l-30 -30l-46 46l30 30zM149 277v-42h-128v42h128z',
      flash_auto:
        'M359 349h50l-25 78zM405 469l69 -192h-41l-15 43h-68l-15 -43h-41l69 192h42zM64 469h213l-85 -192h85l-149 -256v192h-64v256z',
      flash_off:
        'M363 299l-33 -57l-181 181v46h214l-86 -170h86zM70 448l335 -336l-27 -27l-88 89l-77 -131v192h-64v79l-106 107z',
      flash_on: 'M149 469h214l-86 -170h86l-150 -256v192h-64v234z',
      flight:
        'M217 320zM448 171l-171 53v-117l43 -32v-32l-75 21l-74 -21v32l42 32v117l-170 -53v42l170 107v117c0 18 14 32 32 32s32 -14 32 -32v-117l171 -107v-42z',
      flight_land:
        'M299 204c-68.2362 18.7638 -137.045 36.9549 -206 55l-34 10v110l31 -8l20 -50l106 -28v176l41 -11l59 -192l113 -30c17 -5 27 -23 23 -40c-5 -17 -22 -26 -39 -22zM53 107h406v-43h-406v43z',
      flight_takeoff:
        'M471 306c4 -17 -6 -34 -23 -39c-68.7788 -18.2212 -137.501 -36.499 -206 -55l-113 -30l-34 -10c-18.76 31.9067 -37.3464 63.9869 -56 96l31 8l42 -32l106 28l-88 153l41 11l147 -137l114 30c17 5 35 -6 39 -23zM53 107h406v-43h-406v43z',
      flip: 'M405 64v43h43c0 -23 -20 -43 -43 -43zM405 235v42h43v-42h-43zM320 405v43h43v-43h-43zM405 149v43h43v-43h-43zM235 21v470h42v-470h-42zM405 448c23 0 43 -20 43 -43h-43v43zM64 405c0 23 20 43 43 43h85v-43h-85v-298h85v-43h-85c-23 0 -43 20 -43 43v298zM405 320v43h43v-43h-43zM320 64v43h43v-43h-43z',
      flip_to_back:
        'M320 149v43h43v-43h-43zM320 405v43h43v-43h-43zM107 363v-256h256v-43h-256c-24 0 -43 20 -43 43v256h43zM405 149v43h43c0 -23 -20 -43 -43 -43zM405 320v43h43v-43h-43zM405 235v42h43v-42h-43zM192 149c-24 0 -43 20 -43 43h43v-43zM277 448v-43h-42v43h42zM405 448c23 0 43 -20 43 -43h-43v43zM277 192v-43h-42v43h42zM192 448v-43h-43c0 23 19 43 43 43zM192 277v-42h-43v42h43zM192 363v-43h-43v43h43z',
      flip_to_front:
        'M149 64v43h43v-43h-43zM235 64v43h42v-43h-42zM405 192v213h-213v-213h213zM405 448c23 0 43 -20 43 -43v-213c0 -23 -20 -43 -43 -43h-213c-24 0 -43 20 -43 43v213c0 23 19 43 43 43h213zM320 64v43h43v-43h-43zM64 320v43h43v-43h-43zM107 64c-24 0 -43 20 -43 43h43v-43zM64 149v43h43v-43h-43zM64 235v42h43v-42h-43z',
      folder:
        'M213 427l43 -43h171c23 0 42 -20 42 -43v-213c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h128z',
      folder_open:
        'M427 128v213h-342v-213h342zM427 384c23 0 42 -20 42 -43v-213c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h128l43 -43h171z',
      folder_shared:
        'M405 149v22c0 28 -57 42 -85 42s-85 -14 -85 -42v-22h170zM320 320c-23 0 -43 -20 -43 -43s20 -42 43 -42s43 19 43 42s-20 43 -43 43zM427 384c23 0 42 -20 42 -43v-213c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h128l43 -43h171z',
      folder_special:
        'M383 149l-17 71l55 48l-72 6l-29 67l-29 -67l-72 -6l55 -48l-17 -71l63 37zM427 384c23 0 42 -20 42 -43v-213c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h128l43 -43h171z',
      font_download:
        'M340 117h45l-109 278h-40l-109 -278h45l24 64h120zM427 469c23 0 42 -19 42 -42v-342c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v342c0 23 19 42 42 42h342zM212 224l44 118l44 -118h-88z',
      format_align_center:
        'M64 448h384v-43h-384v43zM149 363h214v-43h-214v43zM64 235v42h384v-42h-384zM64 64v43h384v-43h-384zM149 192h214v-43h-214v43z',
      format_align_justify:
        'M64 448h384v-43h-384v43zM64 320v43h384v-43h-384zM64 235v42h384v-42h-384zM64 149v43h384v-43h-384zM64 64v43h384v-43h-384z',
      format_align_left:
        'M64 448h384v-43h-384v43zM64 64v43h384v-43h-384zM64 235v42h384v-42h-384zM320 363v-43h-256v43h256zM320 192v-43h-256v43h256z',
      format_align_right:
        'M64 448h384v-43h-384v43zM192 320v43h256v-43h-256zM64 235v42h384v-42h-384zM192 149v43h256v-43h-256zM64 64v43h384v-43h-384z',
      format_bold:
        'M288 181c18 0 32 14 32 32s-14 32 -32 32h-75v-64h75zM213 373v-64h64c18 0 32 14 32 32s-14 32 -32 32h-64zM333 282c28 -13 46 -41 46 -73c0 -45 -34 -81 -79 -81h-151v299h134c48 0 85 -38 85 -86c0 -22 -14 -45 -35 -59z',
      format_clear:
        'M128 405h299v-64h-124l-34 -80l-45 44l15 36h-51l-60 60v4zM70 405l6 -5l308 -309l-27 -27l-121 121l-33 -78h-64l52 123l-148 148z',
      format_color_fill:
        'M0 85h512v-85h-512v85zM405 267c0 0 43 -47 43 -75c0 -23 -20 -43 -43 -43s-42 20 -42 43c0 28 42 75 42 75zM111 299h205l-103 102zM353 321c13 -13 13 -33 0 -45l-117 -117c-6 -6 -15 -10 -23 -10s-16 4 -22 10l-118 117c-13 12 -13 32 0 45l110 110l-51 51l31 30z',
      format_color_reset:
        'M112 400l312 -312l-27 -27l-57 56c-23 -20 -52 -32 -84 -32c-71 0 -128 57 -128 128c0 26 12 57 28 88l-71 71zM384 213c0 -10 -1 -19 -3 -28l-183 184c30 43 58 75 58 75s128 -146 128 -231z',
      format_color_text: 'M205 256h102l-51 135zM235 448h42l117 -299h-48l-23 64h-134l-24 -64h-48zM0 85h512v-85h-512v85z',
      format_indent_decrease:
        'M235 235v42h213v-42h-213zM235 320v43h213v-43h-213zM64 448h384v-43h-384v43zM64 64v43h384v-43h-384zM64 256l85 85v-170zM235 149v43h213v-43h-213z',
      format_indent_increase:
        'M235 235v42h213v-42h-213zM235 320v43h213v-43h-213zM64 448h384v-43h-384v43zM235 149v43h213v-43h-213zM64 341l85 -85l-85 -85v170zM64 64v43h384v-43h-384z',
      format_italic: 'M213 427h171v-64h-60l-72 -171h47v-64h-171v64h60l72 171h-47v64z',
      format_line_spacing:
        'M213 235v42h256v-42h-256zM213 107v42h256v-42h-256zM213 405h256v-42h-256v42zM128 363v-214h53l-74 -74l-75 74h53v214h-53l75 74l74 -74h-53z',
      format_list_bulleted:
        'M149 405h299v-42h-299v42zM149 235v42h299v-42h-299zM149 107v42h299v-42h-299zM85 160c18 0 32 -15 32 -32s-15 -32 -32 -32s-32 15 -32 32s14 32 32 32zM85 416c18 0 32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32s14 32 32 32zM85 288c18 0 32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32s14 32 32 32z',
      format_list_numbered:
        'M149 235v42h299v-42h-299zM149 107v42h299v-42h-299zM149 405h299v-42h-299v42zM43 277v22h64v-20l-39 -44h39v-22h-64v20l38 44h-38zM64 341v64h-21v22h42v-86h-21zM43 149v22h64v-86h-64v22h42v10h-21v22h21v10h-42z',
      format_paint:
        'M384 427h64v-171h-171v-192c0 -12 -9 -21 -21 -21h-43c-12 0 -21 9 -21 21v235h213v85h-21v-21c0 -12 -9 -22 -21 -22h-256c-12 0 -22 10 -22 22v85c0 12 10 21 22 21h256c12 0 21 -9 21 -21v-21z',
      format_quote: 'M299 149l42 86h-64v128h128v-128l-42 -86h-64zM128 149l43 86h-64v128h128v-128l-43 -86h-64z',
      format_shapes:
        'M228 240h56l-28 82zM293 213h-75l-15 -42h-35l73 192h30l72 -192h-34zM405 405h43v43h-43v-43zM448 64v43h-43v-43h43zM363 107v42h42v214h-42v42h-214v-42h-42v-214h42v-42h214zM107 64v43h-43v-43h43zM64 448v-43h43v43h-43zM491 363h-43v-214h43v-128h-128v43h-214v-43h-128v128h43v214h-43v128h128v-43h214v43h128v-128z',
      format_size: 'M64 256v64h192v-64h-64v-149h-64v149h-64zM192 427h277v-64h-106v-256h-64v256h-107v64z',
      format_strikethrough: 'M64 213v43h384v-43h-384zM107 427h298v-64h-106v-64h-86v64h-106v64zM213 107v64h86v-64h-86z',
      format_textdirection_l_to_r:
        'M448 128l-85 -85v64h-256v42h256v64zM192 299c-47 0 -85 38 -85 85s38 85 85 85h171v-42h-43v-235h-43v235h-42v-235h-43v107z',
      format_textdirection_r_to_l:
        'M171 149h256v-42h-256v-64l-86 85l86 85v-64zM213 299c-47 0 -85 38 -85 85s38 85 85 85h171v-42h-43v-235h-42v235h-43v-235h-43v107z',
      format_underlined:
        'M107 107h298v-43h-298v43zM256 149c-71 0 -128 57 -128 128v171h53v-171c0 -41 34 -74 75 -74s75 33 75 74v171h53v-171c0 -71 -57 -128 -128 -128z',
      forum:
        'M363 256c0 -12 -10 -21 -22 -21h-213l-85 -86v299c0 12 9 21 21 21h277c12 0 22 -9 22 -21v-192zM448 384c12 0 21 -9 21 -21v-320l-85 85h-235c-12 0 -21 9 -21 21v43h277v192h43z',
      forward: 'M256 341v86l171 -171l-171 -171v86h-171v170h171z',
      forward_10:
        'M282 188c0 -3.2653 6.32517 -7 10 -7c2 0 5 0 7 2l4 5s2 4 2 6v43c0 0 -2 4 -2 6c0 2.75261 -8.21183 7 -11 7c-2 0 -4 -1 -6 -3l-4 -4s-3 -4 -3 -6v-43s3 -4 3 -6zM322 209c0 -6 0 -13 -2 -17l-6 -13s-7 -6 -11 -6s-9 -2 -13 -2s-9 0 -13 2s-6 4 -10 6c-6.74403 3.37202 -9 19.7461 -9 30v15c0 6 0 13 2 17l7 13s6 6 10 6s9 2 13 2s9 0 13 -2s7 -4 11 -6s4 -7 6 -13s2 -11 2 -17v-15zM233 171h-20v70l-21 -6v15l38 12h3v-91zM85 235c0 94 77 170 171 170v86l107 -107l-107 -107v86c-70 0 -128 -58 -128 -128s58 -128 128 -128s128 58 128 128h43c0 -94 -77 -171 -171 -171s-171 77 -171 171z',
      forward_30:
        'M85 235c0 94 77 170 171 170v86l107 -107l-107 -107v86c-70 0 -128 -58 -128 -128s58 -128 128 -128s128 58 128 128h43c0 -94 -77 -171 -171 -171s-171 77 -171 171zM284 188c0 -3.2653 6.32517 -7 10 -7c2 0 5 0 7 2l4 5s2 4 2 6v43c0 0 -2 4 -2 6c0 2.75261 -8.21183 7 -11 7c-2 0 -4 -1 -6 -3l-4 -4s-2 -4 -2 -6v-43s2 -4 2 -6zM326 209c0 -6 0 -13 -2 -17l-6 -13s-7 -6 -11 -6s-9 -2 -13 -2c-10.126 0 -16.1493 4.57466 -23 8c-4 2 -4 7 -6 13s-3 11 -3 17v15c0 6 1 13 3 17l6 13s7 6 11 6s8 2 12 2s9 0 13 -2s7 -4 11 -6s4 -7 6 -13s2 -11 2 -17v-15zM213 224c8.11936 0 15 4.95913 15 13v4s-2 2 -2 4s-2 2 -4 2h-11s-2 -2 -4 -2s-2 -2 -2 -4v-4h-22c0 9.89385 8.81974 23 18 23c2 0 8 2 10 2c8.67272 0 17.6319 -2.81597 24 -6c5.06488 -2.53244 8 -12.109 8 -19v-7s-2 -4 -2 -6s-2 -4 -4 -4s-5 -3 -7 -5c4 -2 9 -4 11 -8s4 -9 4 -13s0 -9 -2 -11s-4 -6 -6 -8s-7 -4 -11 -4s-9 -2 -13 -2s-8 0 -10 2s-7 2 -11 4c-5.58093 2.79046 -9 13.5084 -9 21h18v-4s2 -2 2 -4s2 -2 4 -2h11s2 2 4 2s2 2 2 4v11s-2 2 -2 4s-2 2 -4 2h-13v15h8z',
      forward_5:
        'M250 222c-1.79204 -0.716817 -7 -2.40231 -7 -4c0 -2 -2 -3 -2 -3h-13l5 47h51v-15h-37l-2 -19s2 0 2 2s3 1 3 3s2 0 4 0h4c4 0 9 -1 11 -3s6 -4 8 -6c4.43641 -4.43641 9 -13.6284 9 -23c0 -4 0 -9 -2 -11s-3 -7 -7 -11c-5.62284 -5.62284 -13.295 -8 -23 -8c-4 0 -9 0 -11 2s-6 2 -10 4c-5.5956 2.7978 -9 11.277 -9 19h17c0 -7.40446 5.29508 -10 13 -10c2 0 4 0 6 2l5 4s2 4 2 6v13l-2 4l-5 5s-4 2 -6 2h-4zM85 235c0 94 77 170 171 170v86l107 -107l-107 -107v86c-70 0 -128 -58 -128 -128s58 -128 128 -128s128 58 128 128h43c0 -94 -77 -171 -171 -171s-171 77 -171 171z',
      free_breakfast:
        'M85 107h342v-43h-342v43zM427 341v64h-43v-64h43zM427 448c24 0 42 -19 42 -43v-64c0 -23 -18 -42 -42 -42h-43v-64c0 -47 -38 -86 -85 -86h-128c-47 0 -86 39 -86 86v213h342z',
      fullscreen:
        'M299 405h106v-106h-42v64h-64v42zM363 149v64h42v-106h-106v42h64zM107 299v106h106v-42h-64v-64h-42zM149 213v-64h64v-42h-106v106h42z',
      fullscreen_exit:
        'M341 341h64v-42h-106v106h42v-64zM299 107v106h106v-42h-64v-64h-42zM171 341v64h42v-106h-106v42h64zM107 171v42h106v-106h-42v64h-64z',
      functions: 'M384 427v-64h-149l106 -107l-106 -107h149v-64h-256v43l139 128l-139 128v43h256z',
      g_translate:
        'M448 85v278c0 12 -9 21 -21 21h-188l25 -86h41v22h23v-22h77v-22h-27c-7 -27 -22 -53 -41 -75l58 -57l-15 -16l-58 57l-19 -19l17 -59l-43 -43h150c12 0 21 9 21 21zM298 253c5 -10 13 -23 24 -36c26 31 33 59 33 59h-85l7 -23h21zM282 237l13 -47l12 11c-10 11 -18 23 -25 36zM237 286c0 4.92043 -0.140331 11.2807 -2 15h-84v-33h47c-3 -13 -16 -32 -45 -32c-28 0 -51 24 -51 52s23 52 51 52c16 0 26 -7 32 -13l2 -1l26 25l-2 1c-16 15 -36 23 -58 23c-48 0 -87 -39 -87 -87s39 -87 87 -87c49 0 84 35 84 85zM427 405c23 0 42 -19 42 -42v-278c0 -23 -19 -42 -42 -42h-171l-21 64h-150c-23 0 -42 19 -42 42v278c0 23 19 42 42 42h128l19 -64h195z',
      gamepad:
        'M352 320h117v-128h-117l-64 64zM192 160l64 64l64 -64v-117h-128v117zM160 320l64 -64l-64 -64h-117v128h117zM320 352l-64 -64l-64 64v117h128v-117z',
      games:
        'M352 320h117v-128h-117l-64 64zM192 160l64 64l64 -64v-117h-128v117zM160 320l64 -64l-64 -64h-117v128h117zM320 352l-64 -64l-64 64v117h128v-117z',
      gavel:
        'M82 310l120 -121l-60 -60l-121 120zM263 491l120 -121l-60 -60l-121 120zM112 340l60 60l302 -302l-60 -60zM21 64h256v-43h-256v43z',
      gesture:
        'M296 116c15 0 40 18 46 75c-46 -12 -62 -46 -62 -59c0 -10 9 -16 16 -16zM98 365l-37 36c5 6 10 12 18 20c5 5 30 27 58 27c19 0 54 -15 54 -61c0 -29 -11 -46 -28 -70c-10 -14 -32 -52 -39 -75c-8 -23 -3 -41 7 -41c9 0 19 12 24 18c5 5 37 42 49 58c16 20 57 60 105 60c63 0 83 -54 86 -89h53v-53h-52c-9 -102 -66 -131 -101 -131c-38 0 -68 30 -68 66s34 101 115 115c-2 17 -3 38 -38 38c-27 0 -61 -41 -87 -73c-24 -29 -42 -52 -65 -59c-49.7758 -15.7187 -85 28.2434 -85 73c0 52 56 126 61 135c6 10 17 28 6 32c-7 3 -21 -11 -36 -26z',
      get_app: 'M107 128h298v-43h-298v43zM405 320l-149 -149l-149 149h85v128h128v-128h85z',
      gif: 'M405 288h-64v-21h43v-32h-43v-43h-32v128h96v-32zM192 320c13 0 21 -10 21 -21v-11h-74v-64h42v32h32v-43c0 -11 -8 -21 -21 -21h-64c-13 0 -21 10 -21 21v86c0 11 8 21 21 21h64zM245 320h32v-128h-32v128z',
      goat: 'M511 318c1 -1 1 -4 0 -5l-25 -32c-1 -1 -3 -2 -4 -2l-15 3l-7 -22c-3 -5 -10 -5 -13 0l-14 30l-23 5l-47 -112l17 -136c0 -3 -2 -4 -4 -4h-20c-2 0 -3 1 -4 3l-20 81l-10 17l-25 -98c0 -2 -2 -3 -4 -3h-21c-2 0 -4 2 -4 4l23 135h-135l-35 -66l8 -68c1 -3 -1 -5 -4 -5h-20c-1 0 -3 0 -4 2l-28 102l-34 -39l6 -60c1 -3 -1 -5 -4 -5h-22c-2 0 -4 1 -4 2l-13 56l21 82v144s-23 9 -23 30h274c0 0 48 -1 95 33c0 0 -8 22 6 36c0 0 28 -20 36 -25c10 -6 17 5 14 14c-2 6 -9 28 -45 42c-4.57884 1.52628 -15.2106 2.3682 -13 9c0 2 2 3 4 3c44 -6 70 -42 77 -58c1 -2 20 -15 18 -38c0 -3 0 -5 2 -7z',
      golf_course:
        'M363 386l-128 -66v-193c61 -3 106 -21 106 -42c0 -23 -57 -42 -128 -42s-128 19 -128 42c0 16 26 30 64 37v-37h43v384zM384 96c0 18 14 32 32 32s32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32z',
      gps_fixed:
        'M256 107c83 0 149 66 149 149s-66 149 -149 149s-149 -66 -149 -149s66 -149 149 -149zM447 277h44v-42h-44c-10 -89 -81 -160 -170 -170v-44h-42v44c-89 10 -160 81 -170 170h-44v42h44c10 89 81 160 170 170v44h42v-44c89 -10 160 -81 170 -170zM256 341c47 0 85 -38 85 -85s-38 -85 -85 -85s-85 38 -85 85s38 85 85 85z',
      gps_not_fixed:
        'M256 107c83 0 149 66 149 149s-66 149 -149 149s-149 -66 -149 -149s66 -149 149 -149zM447 277h44v-42h-44c-10 -89 -81 -160 -170 -170v-44h-42v44c-89 10 -160 81 -170 170h-44v42h44c10 89 81 160 170 170v44h42v-44c89 -10 160 -81 170 -170z',
      gps_off:
        'M347 138l-209 209c-19 -25 -31 -57 -31 -91c0 -83 66 -149 149 -149c34 0 66 12 91 31zM64 421l27 27l357 -357l-27 -27l-44 44c-28 -23 -62 -39 -100 -43v-44h-42v44c-89 10 -160 81 -170 170h-44v42h44c4 38 20 72 43 100zM447 277h44v-42h-44c-3 -24 -10 -48 -21 -68l-32 32c7 17 11 37 11 57c0 83 -66 149 -149 149c-20 0 -40 -4 -57 -11l-32 32c21 11 44 18 68 21v44h42v-44c89 -10 160 -81 170 -170z',
      grade: 'M256 144l-132 -80l35 150l-116 101l153 13l60 141l60 -141l153 -13l-116 -101l35 -150z',
      gradient:
        'M405 277v128h-298v-128h42v-42h43v-43h43v43h42v-43h43v43h43v42h42zM363 128v43h-43v-43h43zM277 128v43h-42v-43h42zM192 128v43h-43v-43h43zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298zM149 320h43v-43h-43v43zM320 320h43v-43h-43v43zM235 320h42v-43h43v-42h-43v42h-42v-42h-43v42h43v43zM363 235v-43h42v43h-42zM149 235h-42v-43h42v43z',
      grain:
        'M213 427c23 0 43 -20 43 -43s-20 -43 -43 -43s-42 20 -42 43s19 43 42 43zM299 341c23 0 42 -19 42 -42s-19 -43 -42 -43s-43 20 -43 43s20 42 43 42zM384 256c23 0 43 -20 43 -43s-20 -42 -43 -42s-43 19 -43 42s20 43 43 43zM299 171c23 0 42 -20 42 -43s-19 -43 -42 -43s-43 20 -43 43s20 43 43 43zM384 341c-23 0 -43 20 -43 43s20 43 43 43s43 -20 43 -43s-20 -43 -43 -43zM128 171c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM128 341c23 0 43 -19 43 -42s-20 -43 -43 -43s-43 20 -43 43s20 42 43 42zM213 256c23 0 43 -20 43 -43s-20 -42 -43 -42s-42 19 -42 42s19 43 42 43z',
      graphic_eq:
        'M405 299h43v-86h-43v86zM320 128v256h43v-256h-43zM64 213v86h43v-86h-43zM235 43v426h42v-426h-42zM149 128v256h43v-256h-43z',
      grid_off:
        'M341 85h31l-31 31v-31zM299 85v74l-12 12h-74v-86h86zM171 213v74l-12 12h-74v-86h86zM171 85v86h-86v-86h86zM85 372v-31h31zM213 244v-31h31zM27 485l458 -458l-27 -27l-43 43h-330c-23 0 -42 19 -42 42v330l-43 43zM341 427v-86h86v86h-86zM171 427h-31l-43 42h330c23 0 42 -19 42 -42v-330l-42 43v31h-31l-43 42h74v86h-86v-74l-42 43v31h-31l-43 42h74v86h-86v-74l-42 43v31z',
      grid_on:
        'M427 341v86h-86v-86h86zM427 213v86h-86v-86h86zM427 85v86h-86v-86h86zM299 341v86h-86v-86h86zM299 213v86h-86v-86h86zM299 85v86h-86v-86h86zM171 341v86h-86v-86h86zM171 213v86h-86v-86h86zM171 85v86h-86v-86h86zM427 469c23 0 42 -19 42 -42v-342c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v342c0 23 19 42 42 42h342z',
      group:
        'M341 235c50 0 150 -25 150 -75v-53h-128v53c0 32 -17 56 -42 74c7 1 14 1 20 1zM171 235c50 0 149 -25 149 -75v-53h-299v53c0 50 100 75 150 75zM171 277c-35 0 -64 29 -64 64s29 64 64 64s63 -29 63 -64s-28 -64 -63 -64zM341 277c-35 0 -64 29 -64 64s29 64 64 64s64 -29 64 -64s-29 -64 -64 -64z',
      group_add:
        'M277 235c43 0 128 -21 128 -64v-43h-256v43c0 43 85 64 128 64zM419 231c43 -7 93 -27 93 -60v-43h-64v43c0 25 -11 44 -29 60zM277 277c-35 0 -64 29 -64 64s29 64 64 64s64 -29 64 -64s-29 -64 -64 -64zM384 277c-7 0 -13 1 -19 3c12 17 19 38 19 61s-7 44 -19 61c6 2 12 3 19 3c35 0 64 -29 64 -64s-29 -64 -64 -64zM171 299v-43h-64v-64h-43v64h-64v43h64v64h43v-64h64z',
      group_work:
        'M341 139c29 0 54 24 54 53s-25 53 -54 53s-53 -24 -53 -53s24 -53 53 -53zM203 341c0 -29 24 -53 53 -53s53 24 53 53s-24 54 -53 54s-53 -25 -53 -54zM171 139c29 0 53 24 53 53s-24 53 -53 53s-54 -24 -54 -53s25 -53 54 -53zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      hd: 'M309 224v64h43v-64h-43zM277 320v-128h86c12 0 21 9 21 21v86c0 12 -9 21 -21 21h-86zM235 192v128h-32v-53h-43v53h-32v-128h32v43h43v-43h32zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h298z',
      hdr_off:
        'M53 459c135.424 -135.909 271.816 -270.85 408 -406l-24 -23l-162 162h-72v73l-32 32v-105h-32v53h-43v-53h-32v128h32v-43h43v43h8l-117 117zM277 288h-8l-32 32h40c17 0 32 -15 32 -32v-41l-32 32v9zM373 288v-21h43v21h-43zM373 192h-8l-24 23v105h75c17 0 32 -15 32 -32v-21c0 -13 -8 -26 -19 -30l19 -45h-32l-19 43h-24v-43z',
      hdr_on:
        'M277 224v64h-42v-64h42zM277 320c17 0 32 -15 32 -32v-64c0 -17 -15 -32 -32 -32h-74v128h74zM139 277v43h32v-128h-32v53h-43v-53h-32v128h32v-43h43zM416 267v21h-43v-21h43zM448 267c0 -13 -8 -24 -19 -30l19 -45h-32l-19 43h-24v-43h-32v128h75c17 0 32 -15 32 -32v-21z',
      hdr_strong:
        'M107 213c23 0 42 20 42 43s-19 43 -42 43s-43 -20 -43 -43s20 -43 43 -43zM107 341c47 0 85 -38 85 -85s-38 -85 -85 -85s-86 38 -86 85s39 85 86 85zM363 384c71 0 128 -57 128 -128s-57 -128 -128 -128s-128 57 -128 128s57 128 128 128z',
      hdr_weak:
        'M363 171c47 0 85 38 85 85s-38 85 -85 85s-86 -38 -86 -85s39 -85 86 -85zM363 384c71 0 128 -57 128 -128s-57 -128 -128 -128s-128 57 -128 128s57 128 128 128zM107 341c47 0 85 -38 85 -85s-38 -85 -85 -85s-86 38 -86 85s39 85 86 85z',
      headset:
        'M256 491c106 0 192 -86 192 -192v-150c0 -35 -29 -64 -64 -64h-64v171h85v43c0 83 -66 149 -149 149s-149 -66 -149 -149v-43h85v-171h-64c-35 0 -64 29 -64 64v150c0 106 86 192 192 192z',
      headset_mic:
        'M256 491c106 0 192 -86 192 -192v-214c0 -35 -29 -64 -64 -64h-128v43h149v21h-85v171h85v43c0 83 -66 149 -149 149s-149 -66 -149 -149v-43h85v-171h-64c-35 0 -64 29 -64 64v150c0 106 86 192 192 192z',
      healing:
        'M355 78l78 78l-78 77l-77 -78zM299 277c-12 0 -22 -9 -22 -21s10 -21 22 -21s21 9 21 21s-9 21 -21 21zM256 192c12 0 21 9 21 21s-9 22 -21 22s-21 -10 -21 -22s9 -21 21 -21zM213 235c12 0 22 9 22 21s-10 21 -22 21s-21 -9 -21 -21s9 -21 21 -21zM156 278l77 78l-77 77l-78 -78zM256 320c-12 0 -21 -9 -21 -21s9 -22 21 -22s21 10 21 22s-9 21 -21 21zM378 256l85 -85c8 -8 8 -22 0 -30l-92 -93c-4 -4 -9 -6 -15 -6s-12 2 -16 6l-84 85l-85 -85c-8 -8 -22 -8 -30 0l-93 93c-8 8 -8 22 0 30l85 85l-85 84c-8 8 -8 23 0 31l93 92c4 4 10 6 15 6c6 0 11 -2 15 -6l85 -85l84 85c8 8 23 8 31 0l92 -92c8 -8 8 -23 0 -31z',
      hearing:
        'M245 320c0 29 25 53 54 53s53 -24 53 -53s-24 -53 -53 -53s-54 24 -54 53zM163 456c-35 -35 -56 -83 -56 -136s21 -101 56 -136l-30 -30c-42 42 -69 101 -69 166s27 124 69 166zM363 85c23 0 42 20 42 43h43c0 -47 -38 -85 -85 -85c-12 0 -24 2 -35 7c-29 15 -46 37 -59 76c-7 21 -19 31 -36 44c-19 14 -42 32 -61 67c-15 27 -23 56 -23 83c0 84 66 149 150 149s149 -65 149 -149h-43c0 60 -46 107 -106 107s-107 -47 -107 -107c0 -20 6 -43 17 -63c15 -28 33 -41 50 -54c20 -15 40 -31 51 -64c11 -32 21 -42 36 -50c4 -2 11 -4 17 -4z',
      help: 'M321 272c12 12 20 29 20 48c0 47 -38 85 -85 85s-85 -38 -85 -85h42c0 23 20 43 43 43s43 -20 43 -43c0 -12 -5 -22 -13 -30l-26 -27c-15 -16 -25 -37 -25 -60v-11h42c0 32 10 44 25 60zM277 107v42h-42v-42h42zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      help_outline:
        'M256 384c47 0 85 -38 85 -85c0 -53 -64 -59 -64 -107h-42c0 69 64 64 64 107c0 23 -20 42 -43 42s-43 -19 -43 -42h-42c0 47 38 85 85 85zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM235 128v43h42v-43h-42z',
      high_quality:
        'M309 224v64h43v-64h-43zM384 213v86c0 12 -9 21 -21 21h-64c-12 0 -22 -9 -22 -21v-86c0 -12 10 -21 22 -21h16v-32h32v32h16c12 0 21 9 21 21zM235 192v128h-32v-53h-43v53h-32v-128h32v43h43v-43h32zM405 427c23 0 43 -20 43 -43v-256c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v256c0 23 19 43 43 43h298z',
      highlight:
        'M362 372l45 45l30 -30l-45 -46zM75 387l30 30l45 -45l-30 -31zM235 469h42v-64h-42v64zM128 213v107h256v-107l-64 -64v-106h-128v106z',
      highlight_off:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM311 341l30 -30l-55 -55l55 -55l-30 -30l-55 55l-55 -55l-30 30l55 55l-55 55l30 30l55 -55z',
      history:
        'M256 341h32v-90l75 -45l-16 -26l-91 55v106zM277 448c106 0 192 -86 192 -192s-86 -192 -192 -192c-53 0 -100 21 -135 56l30 31c27 -27 64 -44 105 -44c83 0 150 66 150 149s-67 149 -150 149s-149 -66 -149 -149h64l-86 -86l-2 3l-83 83h64c0 106 86 192 192 192z',
      home: 'M213 85h-106v171h-64l213 192l213 -192h-64v-171h-106v128h-86v-128z',
      hot_tub:
        'M313 387c22 -21 31 -50 27 -79l-1 -9h-41l3 12c3.05626 17.3188 -3.40602 35.406 -16 48c-22 22 -32 51 -28 80l1 9h41l-2 -13c-3 -17 2 -34 14 -47zM398 387c22 -21 32 -50 28 -79l-2 -9h-40l2 12c3 17 -2 34 -14 47l-2 1c-22 22 -32 51 -28 80l2 9h40l-2 -13c-3 -17 2 -34 14 -47zM405 85v128h-42v-128h42zM320 85v128h-43v-128h43zM235 85v128h-43v-128h43zM149 85v128h-42v-128h42zM238 256h231v-171c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v171h64v16c0 26 22 48 48 48c15.3845 0 28.1542 -8.15417 36 -16l29 -33c5 -6 11 -10 18 -15zM107 384c0 24 18 43 42 43s43 -19 43 -43s-19 -43 -43 -43s-42 19 -42 43z',
      hotel:
        'M405 363c47 0 86 -39 86 -86v-192h-43v64h-384v-64h-43v320h43v-192h171v150h170zM149 235c-35 0 -64 29 -64 64s29 64 64 64s64 -29 64 -64s-29 -64 -64 -64z',
      hourglass_empty:
        'M256 267l85 85v75h-170v-75zM341 160l-85 85l-85 -85v-75h170v75zM128 469h256v-128l-85 -85l85 -85v-128h-256v128l85 85l-85 85v128z',
      hourglass_full: 'M128 469h256v-128l-85 -85l85 -85v-128h-256v128l85 85l-85 85v128z',
      http: 'M459 267v21h-43v-21h43zM459 320c17 0 32 -15 32 -32v-21c0 -17 -15 -32 -32 -32h-43v-43h-32v128h75zM267 288v32h96v-32h-32v-96h-32v96h-32zM149 288v32h96v-32h-32v-96h-32v96h-32zM96 277v43h32v-128h-32v53h-43v-53h-32v128h32v-43h43z',
      https:
        'M322 341v43c0 36 -30 66 -66 66s-66 -30 -66 -66v-43h132zM256 149c23 0 43 20 43 43s-20 43 -43 43s-43 -20 -43 -43s20 -43 43 -43zM384 341c23 0 43 -19 43 -42v-214c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42v214c0 23 20 42 43 42h21v43c0 59 48 107 107 107s107 -48 107 -107v-43h21z',
      image:
        'M181 224l-74 -96h298l-96 128l-74 -96zM448 107c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298c23 0 43 -20 43 -43v-298z',
      image_aspect_ratio:
        'M427 128v256h-342v-256h342zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342zM256 299v-43h-43v43h43zM171 299v-43h-43v43h43zM341 213v-42h-42v42h42zM341 299v-43h-42v43h42z',
      import_contacts:
        'M448 117v246c-23 7 -49 10 -75 10c-36 0 -88 -14 -117 -32v-245c29 18 81 32 117 32c26 0 52 -4 75 -11zM373 416c44.2046 0 90.7488 -11.0375 118 -32v-311c0 -5 -6 -11 -11 -11c-2 0 -3 0 -5 1c-30 16 -67 22 -102 22c-36 0 -88 -14 -117 -32c-31 23 -75 32 -117 32c-31 0 -73 -9 -102 -23c-2 0 -3 -1 -5 -1c-5 0 -11 5 -11 10v313c31 23 76 32 118 32s86 -9 117 -32c31 23 75 32 117 32z',
      import_export: 'M341 149h64l-85 -85l-85 85h64v150h42v-150zM192 448l85 -85h-64v-150h-42v150h-64z',
      important_devices:
        'M255 320h65l-53 -38l20 -62l-52 39l-53 -39l20 62l-53 38h65l21 64zM427 469c23 0 42 -18 42 -42v-107h-42v107h-384v-256h277v-43h-43v-43h43v-42h-171v42h43v43h-149c-24 0 -43 20 -43 43v256c0 24 19 42 43 42h384zM491 85v150h-107v-150h107zM491 277c12 0 21 -9 21 -21v-192c0 -12 -9 -21 -21 -21h-107c-12 0 -21 9 -21 21v192c0 12 9 21 21 21h107z',
      inbox:
        'M405 192v213h-299v-213h86c0 -35 29 -64 64 -64s64 29 64 64h85zM405 448c23 0 43 -19 43 -43v-298c0 -23 -20 -43 -43 -43h-299c-24 0 -42 20 -42 43v298c0 24 18 43 42 43h299z',
      indeterminate_check_box:
        'M363 235v42h-214v-42h214zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      info: 'M277 320v43h-42v-43h42zM277 149v128h-42v-128h42zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      info_outline:
        'M235 320v43h42v-43h-42zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM235 149v128h42v-128h-42z',
      input:
        'M235 171v64h-214v42h214v64l85 -85zM448 448c23 0 43 -19 43 -43v-299c0 -23 -20 -42 -43 -42h-384c-23 0 -43 19 -43 42v86h43v-86h384v300h-384v-86h-43v85c0 23 20 43 43 43h384z',
      insert_chart:
        'M363 149v86h-43v-86h43zM277 149v214h-42v-214h42zM192 149v150h-43v-150h43zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      insert_comment:
        'M384 341v43h-256v-43h256zM384 277v43h-256v-43h256zM384 213v43h-256v-43h256zM427 469c23 0 42 -19 42 -42v-384l-85 85h-299c-23 0 -42 20 -42 43v256c0 23 19 42 42 42h342z',
      insert_drive_file:
        'M277 320h118l-118 117v-117zM128 469h171l128 -128v-256c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42l1 342c0 23 19 42 42 42z',
      insert_emoticon:
        'M256 139c-50 0 -92 30 -109 74h218c-17 -44 -59 -74 -109 -74zM181 277c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM331 277c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      insert_invitation:
        'M405 107v234h-298v-234h298zM341 491h43v-43h21c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h21v43h43v-43h170v43zM363 256v-107h-107v107h107z',
      insert_link:
        'M363 363c59 0 106 -48 106 -107s-47 -107 -106 -107h-86v41h86c36 0 66 30 66 66s-30 66 -66 66h-86v41h86zM171 235v42h170v-42h-170zM83 256c0 -36 30 -66 66 -66h86v-41h-86c-59 0 -106 48 -106 107s47 107 106 107h86v-41h-86c-36 0 -66 -30 -66 -66z',
      insert_photo:
        'M181 224l-74 -96h298l-96 128l-74 -96zM448 107c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298c23 0 43 -20 43 -43v-298z',
      invert_colors:
        'M256 94v309l-90 -90c-24 -24 -38 -57 -38 -91c0 -68.7916 59.1998 -128 128 -128zM377 343c67 -67 67 -174 0 -241c-33 -33 -77 -50 -121 -50s-88 17 -121 50c-67 67 -67 174 0 241l121 121z',
      invert_colors_off:
        'M256 403l-49 -48l-30 30l79 79l121 -121c52 -52 63 -129 34 -192l-155 154v98zM256 94v103l-102 102c-17 -22 -26 -49 -26 -77c0 -68.7916 59.1998 -128 128 -128zM441 67l7 -8l-27 -27l-58 58c-31 -25 -69 -38 -107 -38c-44 0 -88 17 -121 50c-62 63 -66 161 -12 228l-59 59l27 27c116.495 -116.495 232.353 -233.66 350 -349z',
      iso: 'M363 149h-107v32h107v-32zM405 107v298l-298 -298h298zM117 352v-32h43v-43h32v43h43v32h-43v43h-32v-43h-43zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      keyboard:
        'M405 299v42h-42v-42h42zM405 235v42h-42v-42h42zM341 299v42h-42v-42h42zM341 235v42h-42v-42h42zM341 149v43h-170v-43h170zM149 299v42h-42v-42h42zM149 235v42h-42v-42h42zM171 277v-42h42v42h-42zM171 341v-42h42v42h-42zM235 277v-42h42v42h-42zM235 341v-42h42v42h-42zM427 405c23 0 42 -19 42 -42v-214c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v214c0 23 19 42 42 42h342z',
      keyboard_arrow_down: 'M158 345l98 -98l98 98l30 -30l-128 -128l-128 128z',
      keyboard_arrow_left: 'M329 169l-30 -30l-128 128l128 128l30 -30l-98 -98z',
      keyboard_arrow_right: 'M183 163l98 98l-98 98l30 30l128 -128l-128 -128z',
      keyboard_arrow_up: 'M158 183l-30 30l128 128l128 -128l-30 -30l-98 98z',
      keyboard_backspace: 'M448 277v-42h-302l76 -77l-30 -30l-128 128l128 128l30 -30l-76 -77h302z',
      keyboard_capslock: 'M128 128v43h256v-43h-256zM256 333l-98 -98l-30 30l128 128l128 -128l-30 -30z',
      keyboard_hide:
        'M256 21l-85 86h170zM405 341v43h-42v-43h42zM405 277v43h-42v-43h42zM341 341v43h-42v-43h42zM341 277v43h-42v-43h42zM341 192v43h-170v-43h170zM149 341v43h-42v-43h42zM149 277v43h-42v-43h42zM171 320v-43h42v43h-42zM171 384v-43h42v43h-42zM235 320v-43h42v43h-42zM235 384v-43h42v43h-42zM427 448c23 0 42 -20 42 -43v-213c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v213c0 23 19 43 42 43h342z',
      keyboard_return: 'M405 363h43v-128h-324l77 -77l-30 -30l-128 128l128 128l30 -30l-77 -77h281v86z',
      keyboard_tab: 'M427 384h42v-256h-42v256zM247 354l30 30l128 -128l-128 -128l-30 30l77 77h-303v42h303z',
      keyboard_voice:
        'M369 256h36c0 -73 -58 -133 -128 -143v-70h-42v70c-70 10 -128 70 -128 143h36c0 -64 54 -109 113 -109s113 45 113 109zM256 192c-35 0 -64 29 -64 64v128c0 35 29 64 64 64s64 -29 64 -64v-128c0 -35 -29 -64 -64 -64z',
      kitchen:
        'M171 256h42v-107h-42v107zM171 405h42v-64h-42v64zM384 320v107h-256v-107h256zM384 85v193h-256v-193h256zM384 469c23 0 43 -18 43 -42v-342c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42v342c0 24 20 42 43 42h256z',
      label:
        'M376 387l93 -131l-93 -131c-8 -11 -21 -18 -35 -18h-234c-23 0 -43 19 -43 42v214c0 23 20 42 43 42h234c14 0 27 -7 35 -18z',
      label_outline:
        'M341 149l76 107l-76 107h-234v-214h234zM376 387l93 -131l-93 -131c-8 -11 -21 -18 -35 -18h-234c-23 0 -43 19 -43 42v214c0 23 20 42 43 42h234c14 0 27 -7 35 -18z',
      landscape: 'M299 384l192 -256h-470l128 171l96 -128l34 25l-60 81z',
      language:
        'M349 213h72c3 14 6 28 6 43s-3 29 -6 43h-72c2 -14 3 -28 3 -43s-1 -29 -3 -43zM311 95c39 13 73 41 93 76h-63c-7 -27 -17 -52 -30 -76zM306 213c2 14 3 28 3 43s-1 29 -3 43h-100c-2 -14 -3 -28 -3 -43s1 -29 3 -43h100zM256 86c18 26 32 54 41 85h-82c9 -31 23 -59 41 -85zM171 341c7 27 17 52 30 76c-39 -13 -73 -41 -93 -76h63zM108 171c20 -35 54 -63 93 -76c-13 24 -23 49 -30 76h-63zM91 213h72c-2 14 -3 28 -3 43s1 29 3 43h-72c-3 -14 -6 -28 -6 -43s3 -29 6 -43zM256 426c-18 -26 -32 -54 -41 -85h82c-9 31 -23 59 -41 85zM404 341c-20 35 -54 63 -93 76c13 -24 23 -49 30 -76h63zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      laptop:
        'M85 384v-213h342v213h-342zM427 128h85v-43h-512v43h85c-23 0 -42 20 -42 43v213c0 23 19 43 42 43h342c23 0 42 -20 42 -43v-213c0 -23 -19 -43 -42 -43z',
      laptop_chromebook: 'M427 192v213h-342v-213h342zM299 128v21h-86v-21h86zM469 128h43v-43h-512v43h43v320h426v-320z',
      laptop_mac:
        'M256 107c12 0 21 9 21 21s-9 21 -21 21s-21 -9 -21 -21s9 -21 21 -21zM85 405v-234h342v234h-342zM427 128h85c0 -23 -20 -43 -43 -43h-426c-23 0 -43 20 -43 43h85c-23 0 -42 20 -42 43v234c0 23 19 43 42 43h342c23 0 42 -20 42 -43v-234c0 -23 -19 -43 -42 -43z',
      laptop_windows:
        'M85 405v-213h342v213h-342zM427 128h85v-43h-512v43h85v21c-23 0 -42 20 -42 43v213c0 23 19 43 42 43h342c23 0 42 -20 42 -43v-213c0 -23 -19 -43 -42 -43v-21z',
      last_page: 'M341 384h43v-256h-43v256zM119 354l30 30l128 -128l-128 -128l-30 30l98 98z',
      launch:
        'M299 448h149v-149h-43v76l-209 -209l-30 30l209 209h-76v43zM405 107v149h43v-149c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h149v-43h-149v-298h298z',
      layers:
        'M256 171c-64.012 49.6547 -127.813 99.5201 -192 149l192 149l192 -149c-64.1875 -49.4791 -127.987 -99.3464 -192 -149zM256 116l157 123l35 -27l-192 -149l-192 149l35 27z',
      layers_clear:
        'M70 491l399 -400l-27 -27l-80 81l-106 -82l-192 149l35 27l157 -123l75 59l-30 30l-45 -34c-64.012 49.6547 -127.813 99.5201 -192 149l69 54l-90 90zM448 320c-28.8803 -22.1197 -57.4315 -44.5685 -86 -67l-168 168l62 48zM423 192l-31 31l25 19l31 -30z',
      leak_add:
        'M299 64c0 83 66 149 149 149v-42c-59 0 -107 -48 -107 -107h-42zM384 64c0 35 29 64 64 64v-64h-64zM213 64c0 129 106 235 235 235v-43c-106 0 -192 -86 -192 -192h-43zM213 448c0 -83 -66 -149 -149 -149v42c59 0 107 48 107 107h42zM299 448c0 -129 -105 -235 -235 -235v43c106 0 192 86 192 192h43zM128 448c0 -35 -29 -64 -64 -64v64h64z',
      leak_remove:
        'M328 265c35 21 76 34 120 34v-43c-32 0 -62 -8 -89 -22zM425 168l-34 34c17 7 37 11 57 11v-42c-8 0 -16 -1 -23 -3zM299 448c0 -44 -13 -85 -34 -120l-31 31c14 27 22 57 22 89h43zM64 421l27 27l357 -357l-27 -27l-61 61c-12 -17 -19 -38 -19 -61h-42c0 34 12 66 31 91l-31 30c-27 -33 -43 -75 -43 -121h-43c0 58 21 111 56 152l-53 53c-41 -35 -94 -56 -152 -56v43c46 0 89 16 122 43l-31 31c-25 -19 -57 -31 -91 -31v42c23 0 44 7 61 19zM213 448c0 -20 -4 -40 -11 -57l-34 34c2 7 3 15 3 23h42z',
      lens: 'M256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      library_add:
        'M405 277v43h-85v85h-43v-85h-85v-43h85v-85h43v85h85zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h256zM85 384v-299h299v-42h-299c-23 0 -42 19 -42 42v299h42z',
      library_books:
        'M405 363v42h-213v-42h213zM320 192v43h-128v-43h128zM405 277v43h-213v-43h213zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h256zM85 384v-299h299v-42h-299c-23 0 -42 19 -42 42v299h42z',
      library_music:
        'M85 384v-299h299v-42h-299c-23 0 -42 19 -42 42v299h42zM384 363v42h-85v-117c-9 7 -20 11 -32 11c-29 0 -54 -25 -54 -54s25 -53 54 -53s53 24 53 53v118h64zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h256z',
      lightbulb_outline:
        'M317 233c29 20 46 52 46 87c0 59 -48 107 -107 107s-107 -48 -107 -107c0 -35 17 -67 46 -87l18 -13v-49h86v49zM256 469c82 0 149 -67 149 -149c0 -51 -25 -95 -64 -122v-49c0 -12 -9 -21 -21 -21h-128c-12 0 -21 9 -21 21v49c-39 27 -64 71 -64 122c0 82 67 149 149 149zM192 64v21h128v-21c0 -12 -9 -21 -21 -21h-86c-12 0 -21 9 -21 21z',
      line_style:
        'M64 427h384v-86h-384v86zM277 256v43h171v-43h-171zM64 256v43h171v-43h-171zM405 85v43h43v-43h-43zM320 85v43h43v-43h-43zM235 85v43h42v-43h-42zM149 85v43h43v-43h-43zM64 85v43h43v-43h-43zM341 171v42h107v-42h-107zM203 171v42h106v-42h-106zM64 171v42h107v-42h-107z',
      line_weight: 'M64 427h384v-86h-384v86zM64 235v64h384v-64h-384zM64 85v22h384v-22h-384zM64 149v43h384v-43h-384z',
      linear_scale:
        'M416 309c29 0 53 -24 53 -53s-24 -53 -53 -53c-22 0 -41 13 -49 32h-62c-8 -19 -27 -32 -49 -32s-41 13 -49 32h-62c-8 -19 -27 -32 -49 -32c-29 0 -53 24 -53 53s24 53 53 53c22 0 41 -13 49 -32h62c8 19 27 32 49 32s41 -13 49 -32h62c8 19 27 32 49 32z',
      link: 'M363 363c59 0 106 -48 106 -107s-47 -107 -106 -107h-86v41h86c36 0 66 30 66 66s-30 66 -66 66h-86v41h86zM171 235v42h170v-42h-170zM83 256c0 -36 30 -66 66 -66h86v-41h-86c-59 0 -106 48 -106 107s47 107 106 107h86v-41h-86c-36 0 -66 -30 -66 -66z',
      linked_camera:
        'M341 384c24 0 43 -19 43 -43h28c0 39 -32 71 -71 71v-28zM256 107c59 0 107 47 107 106s-48 107 -107 107s-107 -48 -107 -107s48 -106 107 -106zM363 320h106v-235c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v256c0 23 19 43 42 43h68l39 43h128v-64c24 0 43 -19 43 -43zM341 441v28c71 0 128 -57 128 -128h-28c0 55 -45 100 -100 100zM188 213c0 38 30 69 68 69s68 -31 68 -69s-30 -68 -68 -68s-68 30 -68 68z',
      list: 'M149 363h299v-43h-299v43zM149 149v43h299v-43h-299zM149 235v42h299v-42h-299zM64 320v43h43v-43h-43zM64 149v43h43v-43h-43zM64 235v42h43v-42h-43z',
      live_help:
        'M321 293c12 12 20 29 20 48c0 47 -38 86 -85 86s-85 -39 -85 -86h42c0 23 20 43 43 43s43 -20 43 -43c0 -12 -5 -22 -13 -30l-26 -27c-15 -16 -25 -37 -25 -60v-11h42c0 32 10 45 25 61zM277 128v43h-42v-43h42zM405 469c23 0 43 -19 43 -42v-299c0 -23 -20 -43 -43 -43h-85l-64 -64l-64 64h-85c-24 0 -43 20 -43 43v299c0 23 19 42 43 42h298z',
      live_tv:
        'M192 299l149 -86l-149 -85v171zM448 85v256h-384v-256h384zM448 384c23 0 43 -19 43 -43v-256c0 -23 -20 -42 -43 -42h-384c-23 0 -43 19 -43 42v256c0 24 20 43 43 43h162l-70 70l15 15l85 -85l85 85l15 -15l-70 -70h162z',
      local_activity:
        'M332 154l-23 87l70 58l-90 5l-33 84l-33 -84l-91 -5l71 -58l-23 -87l76 49zM427 256c0 -23 19 -43 42 -43v-85c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v85c24 0 42 20 42 43s-19 43 -42 43v85c0 23 19 43 42 43h342c23 0 42 -20 42 -43v-85c-23 0 -42 -20 -42 -43z',
      local_airport:
        'M448 171l-171 53v-117l43 -32v-32l-75 21l-74 -21v32l42 32v117l-170 -53v42l170 107v117c0 18 14 32 32 32s32 -14 32 -32v-117l171 -107v-42z',
      local_atm:
        'M427 128v256h-342v-256h342zM427 427c24 0 42 -19 42 -43v-256c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v256c0 24 18 43 42 43h342zM235 149v22h-43v42h85v22h-64c-12 0 -21 9 -21 21v64c0 12 9 21 21 21h22v22h42v-22h43v-42h-85v-22h64c12 0 21 -9 21 -21v-64c0 -12 -9 -21 -21 -21h-22v-22h-42z',
      local_bar: 'M159 363h194l38 42h-270zM448 405l-171 -192v-106h107v-43h-256v43h107v106l-171 192v43h384v-43z',
      local_cafe:
        'M43 64v43h384v-43h-384zM427 341v64h-43v-64h43zM427 448c24 0 42 -19 42 -43v-64c0 -24 -18 -42 -42 -42h-43v-64c0 -47 -38 -86 -85 -86h-128c-47 0 -86 39 -86 86v213h342z',
      local_car_wash:
        'M107 235h298l-32 96h-234zM373 128c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM139 128c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM404 341l44 -128v-170c0 -12 -9 -22 -21 -22h-22c-12 0 -21 10 -21 22v21h-256v-21c0 -12 -9 -22 -21 -22h-22c-12 0 -21 10 -21 22v170l44 128c4 13 17 22 31 22h234c14 0 27 -9 31 -22zM149 405c-18 0 -32 14 -32 32c0 21 32 58 32 58s32 -37 32 -58c0 -18 -14 -32 -32 -32zM256 405c-18 0 -32 14 -32 32c0 21 32 58 32 58s32 -37 32 -58c0 -18 -14 -32 -32 -32zM363 405c-18 0 -32 14 -32 32c0 21 32 58 32 58s32 -37 32 -58c0 -18 -14 -32 -32 -32z',
      local_convenience_store:
        'M341 256v107h-21v-43h-21v43h-22v-64h43v-43h21zM235 299v64h-64v-22h42v-21h-42v-64h64v21h-43v22h43zM405 363h64v-278h-170v86h-86v-86h-170v278h64v64h298v-64z',
      local_dining:
        'M317 266l-31 -31l147 -147l-30 -30l-147 147l-147 -147l-30 30l208 208c-15 33 -4 79 30 113c41 41 99 48 130 17s24 -90 -17 -131c-34 -34 -80 -44 -113 -29zM173 227l-90 90c-33 33 -33 87 0 120l150 -149z',
      local_drink:
        'M391 341l9 86h-288l9 -86h270zM256 107c35 0 64 29 64 64c0 43 -64 115 -64 115s-64 -72 -64 -115c0 -35 29 -64 64 -64zM64 469h384l-43 -389c-3 -21 -20 -37 -42 -37h-214c-22 0 -39 16 -42 37z',
      local_florist:
        'M256 395c-29 0 -53 -25 -53 -54s24 -53 53 -53s53 24 53 53s-24 54 -53 54zM119 293c0 21 13 39 31 48c-18 9 -31 27 -31 48c0 29 25 54 54 54c11 0 21 -4 30 -10v4c0 29 24 54 53 54s53 -25 53 -54v-4c9 6 19 10 30 10c29 0 54 -25 54 -54c0 -21 -13 -39 -31 -48c18 -9 31 -27 31 -48c0 -29 -25 -53 -54 -53c-11 0 -21 3 -30 9v-4c0 -29 -24 -53 -53 -53s-53 24 -53 53v4c-9 -6 -19 -9 -30 -9c-29 0 -54 24 -54 53zM256 43c-106 0 -192 86 -192 192c106 0 192 -86 192 -192zM256 43c0 106 86 192 192 192c0 -106 -86 -192 -192 -192z',
      local_gas_station:
        'M384 299c12 0 21 9 21 21s-9 21 -21 21s-21 -9 -21 -21s9 -21 21 -21zM256 299v106h-128v-106h128zM422 358c10 -10 15 -23 15 -38v-203c0 -29 -24 -53 -53 -53s-53 24 -53 53v107h-32v-160h-214v341c0 23 20 43 43 43h128c23 0 43 -20 43 -43v-149h21c23 0 43 -20 43 -43v-96c0 -12 9 -21 21 -21s21 9 21 21v154c-7 -3 -13 -4 -21 -4c-29 0 -53 24 -53 53c0 23 14 42 34 50l-45 45l23 22z',
      local_grocery_store:
        'M363 128c23 0 42 -20 42 -43s-19 -42 -42 -42s-43 19 -43 42s20 43 43 43zM21 469h70l20 -42h316c12 0 21 -10 21 -22c0 -4 -1 -7 -3 -10l-76 -138c-7 -13 -21 -22 -37 -22h-159l-19 -35l-1 -3c0 -3 2 -5 5 -5h247v-43h-256c-23 0 -42 20 -42 43c0 7 2 14 5 20l29 53l-77 162h-43v42zM149 128c23 0 43 -20 43 -43s-20 -42 -43 -42s-42 19 -42 42s19 43 42 43z',
      local_hospital:
        'M384 213v86h-85v85h-86v-85h-85v-86h85v-85h86v85h85zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      local_hotel:
        'M405 363c47 0 86 -39 86 -86v-192h-43v64h-384v-64h-43v320h43v-192h171v150h170zM149 235c-35 0 -64 29 -64 64s29 64 64 64s64 -29 64 -64s-29 -64 -64 -64z',
      local_laundry_service:
        'M256 85c71 0 128 57 128 128s-57 128 -128 128s-128 -57 -128 -128s57 -128 128 -128zM149 427c-12 0 -21 -10 -21 -22s9 -21 21 -21s22 9 22 21s-10 22 -22 22zM213 427c-12 0 -21 -10 -21 -22s9 -21 21 -21s22 9 22 21s-10 22 -22 22zM384 469c24 0 43 -18 43 -42v-342c0 -24 -19 -42 -43 -42h-256c-24 0 -43 18 -43 42v342c0 24 19 42 43 42h256zM196 153l120 121c33 -33 33 -88 0 -121s-87 -33 -120 0z',
      local_library:
        'M256 341c-35 0 -64 29 -64 64s29 64 64 64s64 -29 64 -64s-29 -64 -64 -64zM256 266c50 47 118 75 192 75v-234c-74 0 -142 -29 -192 -76c-50 47 -118 76 -192 76v234c74 0 142 -28 192 -75z',
      local_mall:
        'M256 235c59 0 107 47 107 106h-43c0 -35 -29 -64 -64 -64s-64 29 -64 64h-43c0 -59 48 -106 107 -106zM256 448c-35 0 -64 -29 -64 -64h128c0 35 -29 64 -64 64zM405 384c23 0 43 -20 43 -43v-256c0 -23 -20 -42 -43 -42h-298c-23 0 -43 19 -43 42v256c0 23 20 43 43 43h42c0 59 48 107 107 107s107 -48 107 -107h42z',
      local_movies:
        'M384 320v43h-43v-43h43zM384 235v42h-43v-42h43zM384 149v43h-43v-43h43zM171 320v43h-43v-43h43zM171 235v42h-43v-42h43zM171 149v43h-43v-43h43zM384 448h43v-384h-43v43h-43v-43h-170v43h-43v-43h-43v384h43v-43h43v43h170v-43h43v43z',
      local_offer:
        'M117 363c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM457 265c8 -8 12 -18 12 -30s-4 -22 -12 -30l-150 -150c-8 -8 -18 -12 -30 -12s-22 4 -30 12l-192 192c-8 8 -12 18 -12 30v150c0 23 19 42 42 42h150c12 0 22 -4 30 -12z',
      local_parking:
        'M282 277c23 0 42 20 42 43s-19 43 -42 43h-69v-86h69zM277 448c71 0 128 -57 128 -128s-57 -128 -128 -128h-64v-128h-85v384h149z',
      local_pharmacy:
        'M341 213v43h-64v64h-42v-64h-64v-43h64v-64h42v64h64zM448 405v-42l-43 -128l43 -128v-43h-384v43l43 128l-43 128v42h271l31 86l50 -19l-24 -67h56z',
      local_phone:
        'M141 282c31 -60 81 -110 141 -141l47 47c6 6 15 8 22 5c24 -8 50 -12 76 -12c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22z',
      local_pizza:
        'M256 192c23 0 43 20 43 43s-20 42 -43 42s-43 -19 -43 -42s20 -43 43 -43zM149 363c0 -23 20 -43 43 -43s43 20 43 43s-20 42 -43 42s-43 -19 -43 -42zM256 469c76 0 145 -33 192 -85l-192 -341l-192 341c47 52 116 85 192 85z',
      local_play:
        'M332 154l-23 87l70 58l-90 5l-33 84l-33 -84l-91 -5l71 -58l-23 -87l76 49zM427 256c0 -23 19 -43 42 -43v-85c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v85c24 0 42 20 42 43s-19 43 -42 43v85c0 23 19 43 42 43h342c23 0 42 -20 42 -43v-85c-23 0 -42 -20 -42 -43z',
      local_post_office:
        'M427 341v43l-171 -107l-171 107v-43l171 -106zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342z',
      local_printshop:
        'M384 448v-85h-256v85h256zM405 256c12 0 22 9 22 21s-10 22 -22 22s-21 -10 -21 -22s9 -21 21 -21zM341 107v106h-170v-106h170zM405 341c35 0 64 -29 64 -64v-128h-85v-85h-256v85h-85v128c0 35 29 64 64 64h298z',
      local_see:
        'M256 149c59 0 107 48 107 107s-48 107 -107 107s-107 -48 -107 -107s48 -107 107 -107zM192 469h128l39 -42h68c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h68zM188 256c0 38 30 68 68 68s68 -30 68 -68s-30 -68 -68 -68s-68 30 -68 68z',
      local_shipping:
        'M384 117c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM416 309h-53v-53h95zM128 117c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM427 341l64 -85v-107h-43c0 -35 -29 -64 -64 -64s-64 29 -64 64h-128c0 -35 -29 -64 -64 -64s-64 29 -64 64h-43v235c0 23 20 43 43 43h299v-86h64z',
      local_taxi:
        'M107 277h298l-32 96h-234zM373 171c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM139 171c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM404 384l44 -128v-171c0 -12 -9 -21 -21 -21h-22c-12 0 -21 9 -21 21v22h-256v-22c0 -12 -9 -21 -21 -21h-22c-12 0 -21 9 -21 21v171l44 128c4 13 17 21 31 21h53v43h128v-43h53c14 0 27 -8 31 -21z',
      location_city:
        'M405 192v43h-42v-43h42zM405 107v42h-42v-42h42zM277 363v42h-42v-42h42zM277 277v43h-42v-43h42zM277 192v43h-42v-43h42zM277 107v42h-42v-42h42zM149 277v43h-42v-43h42zM149 192v43h-42v-43h42zM149 107v42h-42v-42h42zM320 277h128v-213h-384v299h128v42l64 64l64 -64v-128z',
      location_disabled:
        'M347 138l-209 209c-19 -25 -31 -57 -31 -91c0 -83 66 -149 149 -149c34 0 66 12 91 31zM64 421l27 27l357 -357l-27 -27l-44 44c-28 -23 -62 -39 -100 -43v-44h-42v44c-89 10 -160 81 -170 170h-44v42h44c4 38 20 72 43 100zM447 277h44v-42h-44c-3 -24 -10 -48 -21 -68l-32 32c7 17 11 37 11 57c0 83 -66 149 -149 149c-20 0 -40 -4 -57 -11l-32 32c21 11 44 18 68 21v44h42v-44c89 -10 160 -81 170 -170z',
      location_off:
        'M250 267c59.1765 -58.4901 118.284 -117.049 177 -176l-27 -27l-72 71c-36 -53 -72 -92 -72 -92s-149 165 -149 277c0 11 2 22 4 33l-68 68l27 27l178 -178zM256 373c-16 0 -29 -7 -39 -18l-69 68c27 28 66 46 108 46c83 0 149 -66 149 -149c0 -36 -15 -77 -36 -117l-77 78c11 10 17 23 17 39c0 29 -24 53 -53 53z',
      location_on:
        'M256 267c29 0 53 24 53 53s-24 53 -53 53s-53 -24 -53 -53s24 -53 53 -53zM256 469c83 0 149 -66 149 -149c0 -112 -149 -277 -149 -277s-149 165 -149 277c0 83 66 149 149 149z',
      location_searching:
        'M256 107c83 0 149 66 149 149s-66 149 -149 149s-149 -66 -149 -149s66 -149 149 -149zM447 277h44v-42h-44c-10 -89 -81 -160 -170 -170v-44h-42v44c-89 10 -160 81 -170 170h-44v42h44c10 89 81 160 170 170v44h42v-44c89 -10 160 -81 170 -170z',
      lock: 'M322 341v43c0 36 -30 66 -66 66s-66 -30 -66 -66v-43h132zM256 149c23 0 43 20 43 43s-20 43 -43 43s-43 -20 -43 -43s20 -43 43 -43zM384 341c23 0 43 -19 43 -42v-214c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42v214c0 23 20 42 43 42h21v43c0 59 48 107 107 107s107 -48 107 -107v-43h21z',
      lock_open:
        'M384 85v214h-256v-214h256zM384 341c23 0 43 -19 43 -42v-214c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42v214c0 23 20 42 43 42h194v43c0 36 -30 66 -66 66s-66 -30 -66 -66h-41c0 59 48 107 107 107s107 -48 107 -107v-43h21zM256 149c-23 0 -43 20 -43 43s20 43 43 43s43 -20 43 -43s-20 -43 -43 -43z',
      lock_outline:
        'M384 85v214h-256v-214h256zM190 384v-43h132v43c0 36 -30 66 -66 66s-66 -30 -66 -66zM384 341c23 0 43 -19 43 -42v-214c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42v214c0 23 20 42 43 42h21v43c0 59 48 107 107 107s107 -48 107 -107v-43h21zM256 149c-23 0 -43 20 -43 43s20 43 43 43s43 -20 43 -43s-20 -43 -43 -43z',
      looks:
        'M256 384c129 0 235 -106 235 -235h-43c0 106 -86 192 -192 192s-192 -86 -192 -192h-43c0 129 106 235 235 235zM256 299c82 0 149 -68 149 -150h-42c0 59 -48 107 -107 107s-107 -48 -107 -107h-42c0 82 67 150 149 150z',
      looks_3:
        'M320 288v32c0 24 -19 43 -42 43h-86v-43h86v-43h-43v-42h43v-43h-86v-43h86c23 0 42 19 42 43v32c0 18 -14 32 -32 32c18 0 32 14 32 32zM406 448c23 0 42 -20 42 -43v-298c0 -23 -19 -43 -42 -43h-299c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h299z',
      looks_4:
        'M320 149v214h-43v-86h-42v86h-43v-128h85v-86h43zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      looks_5:
        'M320 320v43h-128v-128h85v-43h-85v-43h85c23 0 43 19 43 43v43c0 24 -20 42 -43 42h-42v43h85zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      looks_6:
        'M320 320v43h-85c-23 0 -43 -19 -43 -43v-128c0 -24 20 -43 43 -43h42c23 0 43 19 43 43v43c0 24 -20 42 -43 42h-42v43h85zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298zM235 192v43h42v-43h-42z',
      looks_one:
        'M299 149v214h-86v-43h43v-171h43zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      looks_two:
        'M320 277v43c0 24 -20 43 -43 43h-85v-43h85v-43h-42c-23 0 -43 -18 -43 -42v-86h128v43h-85v43h42c23 0 43 18 43 42zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      loop: 'M256 128v64l85 -85l-85 -86v64c-94 0 -171 77 -171 171c0 33 10 65 27 91l31 -31c-10 -18 -15 -38 -15 -60c0 -71 57 -128 128 -128zM256 427c94 0 171 -77 171 -171c0 -33 -10 -65 -27 -91l-31 31c10 18 15 38 15 60c0 71 -57 128 -128 128v-64l-85 85l85 86v-64z',
      loupe:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213v-171c0 -23 -19 -42 -42 -42h-171c-118 0 -213 95 -213 213s95 213 213 213zM277 363v-86h86v-42h-86v-86h-42v86h-86v42h86v86h42z',
      low_priority:
        'M43 267c0 76 62 138 138 138h75v-42h-75c-53 0 -96 -43 -96 -96s43 -96 96 -96h11v42l64 -64l-64 -64v43h-11c-76 0 -138 63 -138 139zM299 171h170v-43h-170v43zM299 288h170v-43h-170v43zM299 405h170v-42h-170v42z',
      loyalty:
        'M368 186c10 10 16 23 16 38c0 29 -24 53 -53 53c-15 0 -28 -5 -38 -15l-16 -16l-15 16c-10 10 -23 15 -38 15c-29 0 -53 -24 -53 -53c0 -15 5 -28 15 -38l91 -91zM117 363c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM457 265c8 -8 12 -18 12 -30s-4 -22 -12 -30l-150 -150c-8 -8 -18 -12 -30 -12s-22 4 -30 12l-192 192c-8 8 -12 18 -12 30v150c0 23 19 42 42 42h150c12 0 22 -4 30 -12z',
      mail: 'M427 341v43l-171 -107l-171 107v-43l171 -106zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342z',
      mail_outline:
        'M256 277l171 107h-342zM427 128v213l-171 -106l-171 106v-213h342zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342z',
      map: 'M320 107v253l-128 45v-253zM437 448c6 0 11 -5 11 -11v-322c0 -5 -4 -9 -8 -10l-120 -41l-128 45l-114 -44l-3 -1c-6 0 -11 5 -11 11v322c0 5 4 9 8 10l120 41l128 -45l114 44z',
      markunread:
        'M427 341v43l-171 -107l-171 107v-43l171 -106zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342z',
      markunread_mailbox:
        'M427 384c23 0 42 -20 42 -43v-256c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v256c0 23 19 43 42 43h43v128h171v-85h-128v-171h42v128h214z',
      memory:
        'M363 149v214h-214v-214h214zM448 277h-43v-42h43v-43h-43v-43c0 -23 -19 -42 -42 -42h-43v-43h-43v43h-42v-43h-43v43h-43c-23 0 -42 19 -42 42v43h-43v43h43v42h-43v43h43v43c0 23 19 42 42 42h43v43h43v-43h42v43h43v-43h43c23 0 42 -19 42 -42v-43h43v-43zM277 235v42h-42v-42h42zM320 320v-128h-128v128h128z',
      menu: 'M64 384h384v-43h-384v43zM64 235v42h384v-42h-384zM64 128v43h384v-43h-384z',
      merge_type: 'M160 341l96 96l96 -96h-75v-136l-128 -128l-30 30l116 115v119h-75zM363 77l-73 72l30 30l73 -72z',
      message:
        'M384 341v43h-256v-43h256zM384 277v43h-256v-43h256zM384 213v43h-256v-43h256zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      mic: 'M369 277h36c0 -73 -58 -133 -128 -143v-70h-42v70c-70 10 -128 70 -128 143h36c0 -64 54 -108 113 -108s113 44 113 108zM256 213c-35 0 -64 29 -64 64v128c0 35 29 64 64 64s64 -29 64 -64v-128c0 -35 -29 -64 -64 -64z',
      mic_none:
        'M369 277h36c0 -73 -58 -133 -128 -143v-70h-42v70c-70 10 -128 70 -128 143h36c0 -64 54 -108 113 -108s113 44 113 108zM230 407v-132c0 -14 12 -25 26 -25s25 11 25 25l1 132c0 14 -12 26 -26 26s-26 -12 -26 -26zM256 213c-35 0 -64 29 -64 64v128c0 35 29 64 64 64s64 -29 64 -64v-128c0 -35 -29 -64 -64 -64z',
      mic_off:
        'M91 448l357 -357l-27 -27l-89 89c-16 -10 -36 -16 -55 -19v-70h-42v70c-70 10 -128 70 -128 143h36c0 -64 54 -108 113 -108c17 0 34 4 49 11l-35 35c-4 -1 -9 -2 -14 -2c-35 0 -64 29 -64 64v16l-128 128zM320 274l-128 127v4c0 35 29 64 64 64s64 -29 64 -64v-131zM405 277c0 -25 -7 -49 -19 -70l-26 27c6 13 9 27 9 43h36z',
      mms: 'M107 213h298l-96 128l-74 -96l-54 64zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      mode_comment: 'M469 427v-384l-85 85h-299c-23 0 -42 20 -42 43v256c0 23 19 42 42 42h342c23 0 42 -19 42 -42z',
      mode_edit:
        'M442 362l-39 -39l-80 80l39 39c8 8 22 8 30 0l50 -50c8 -8 8 -22 0 -30zM64 144l236 236l80 -80l-236 -236h-80v80z',
      monetization_on:
        'M286 126c37 7 67 28 67 67c0 54 -47 73 -90 84s-56 23 -56 41c0 20 19 35 51 35c34 0 46 -16 47 -40h42c-1 33 -21 62 -61 72v42h-57v-42c-37 -8 -66 -31 -66 -68c0 -44 36 -65 89 -78c48 -11 57 -28 57 -46c0 -13 -9 -34 -51 -34c-39 0 -55 18 -57 40h-42c2 -41 34 -64 70 -72v-42h57v41zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      money_off:
        'M114 425l311 -312l-27 -27l-47 48c-13 -12 -32 -20 -52 -24v-46h-64v46c-41 9 -76 35 -79 82h47c2 -25 20 -45 64 -45c29 0 44 10 51 20l-75 74c-50 15 -83 40 -83 84l-73 73zM267 365c-13 0 -24 -2 -33 -6l-31 31c10 5 21 9 32 12v46h64v-47c45 -11 67 -44 68 -81h-47c-1 27 -15 45 -53 45z',
      monochrome_photos:
        'M427 107v256h-171v-22c60 0 107 -46 107 -106s-47 -107 -107 -107v38c-38 0 -68 31 -68 69s30 68 68 68v-137c38 0 68 31 68 69s-30 68 -68 68v38c-60 0 -107 -46 -107 -106s47 -107 107 -107v-21h171zM427 405c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 42 42 42h69l38 43h128l38 -43h69z',
      mood: 'M256 139c-50 0 -92 30 -109 74h218c-17 -44 -59 -74 -109 -74zM181 277c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM331 277c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      mood_bad:
        'M256 213c50 0 92 -30 109 -74h-218c17 44 59 74 109 74zM181 277c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM331 277c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      more: 'M405 224c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM299 224c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM192 224c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM469 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-318c-15 0 -28 8 -36 19l-115 173l115 173c8 11 19 19 34 19h320z',
      more_horiz:
        'M256 299c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM384 299c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM128 299c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43z',
      more_vert:
        'M256 171c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM256 299c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM256 341c-23 0 -43 20 -43 43s20 43 43 43s43 -20 43 -43s-20 -43 -43 -43z',
      motorcycle:
        'M405 149c35 0 64 29 64 64s-29 64 -64 64s-64 -29 -64 -64s29 -64 64 -64zM167 192h-60v43h60c-9 25 -33 42 -60 42c-35 0 -64 -29 -64 -64s29 -64 64 -64c27 0 51 18 60 43zM415 319c55 -4 97 -49 97 -106c0 -60 -47 -106 -107 -106s-106 46 -106 106c0 13 2 26 6 38l-59 -59h-35c-10 -49 -52 -85 -104 -85c-60 0 -107 46 -107 106s47 107 107 107h247l-43 43h-76v42h94z',
      mouse:
        'M235 489v-169h-150c0 87 66 159 150 169zM85 192v85h342v-85c0 -94 -77 -171 -171 -171s-171 77 -171 171zM277 489c84 -10 150 -82 150 -169h-150v169z',
      move_to_inbox:
        'M341 299l-85 -86l-85 86h42v64h86v-64h42zM405 192v213h-299v-213h86c0 -35 29 -64 64 -64s64 29 64 64h85zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-299c-24 0 -42 20 -42 43v298c0 23 18 43 42 43h299z',
      movie:
        'M384 427h85v-299c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h22l42 -86h64l-42 86h42l43 -86h64l-43 86h43l43 -86h64z',
      movie_creation:
        'M384 427h85v-299c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h22l42 -86h64l-42 86h42l43 -86h64l-43 86h43l43 -86h64z',
      movie_filter:
        'M361 257l44 20l-44 20l-20 44l-20 -44l-44 -20l44 -20l20 -44zM240 187l59 26l-59 27l-27 59l-26 -59l-59 -27l59 -26l26 -59zM384 427h85v-299c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h22l42 -64h64l-42 64h42l43 -64h64l-43 64h43l43 -64h64z',
      multiline_chart:
        'M469 364l-65 -73c23 -37 39 -82 44 -131h-43c-4 35 -15 68 -31 97l-86 -97l-85 86l-128 -128l-32 32l160 160l85 -86l61 70c-36 42 -86 69 -144 69c-50 0 -96 -20 -132 -52l-30 30c44 39 100 64 162 64c69 0 129 -30 173 -79l61 68z',
      music_note: 'M256 448h128v-85h-85v-214c0 -47 -39 -85 -86 -85s-85 38 -85 85s38 86 85 86c16 0 30 -5 43 -12v225z',
      music_video:
        'M171 192c0 35 29 64 64 64c7 0 14 -2 21 -4v132h107v-43h-64v-150c0 -35 -29 -63 -64 -63s-64 29 -64 64zM448 107v298h-384v-298h384zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384z',
      my_location:
        'M256 107c83 0 149 66 149 149s-66 149 -149 149s-149 -66 -149 -149s66 -149 149 -149zM447 277h44v-42h-44c-10 -89 -81 -160 -170 -170v-44h-42v44c-89 10 -160 81 -170 170h-44v42h44c10 89 81 160 170 170v44h42v-44c89 -10 160 -81 170 -170zM256 341c47 0 85 -38 85 -85s-38 -85 -85 -85s-85 38 -85 85s38 85 85 85z',
      nature:
        'M277 168v-83h128v-42h-298v42h128v84c-71 12 -125 73 -125 147c0 83 67 150 150 150s149 -67 149 -150c0 -77 -58 -139 -132 -148z',
      nature_people:
        'M96 277c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM473 316c0 -77 -58 -139 -132 -148v-83h64v-42h-341v106h-21v86c0 12 9 21 21 21h64c12 0 21 -9 21 -21v-86h-21v-64h171v84c-71 12 -125 73 -125 147c0 83 67 150 150 150s149 -67 149 -150z',
      navigate_before: 'M329 354l-98 -98l98 -98l-30 -30l-128 128l128 128z',
      navigate_next: 'M213 384l128 -128l-128 -128l-30 30l98 98l-98 98z',
      navigation: 'M256 469l160 -390l-15 -15l-145 64l-145 -64l-15 15z',
      near_me: 'M448 448l-161 -384h-21l-56 146l-146 56v21z',
      network_cell: 'M469 43h-426l426 426v-426z',
      network_check:
        'M107 235c43 43 100 63 156 61l-28 -61c-31 -4 -62 -19 -86 -43zM363 192c-8 8 -17 15 -26 21l12 62c20 -10 39 -23 56 -40zM448 277c-26 26 -56 46 -88 59l11 60c44 -16 85 -41 120 -76zM21 320c80 80 190 110 293 92l-25 -57c-80 10 -164 -17 -225 -78zM339 405c6 0 11 -4 11 -10l-52 -275v-1c-4 -19 -22 -34 -42 -34c-24 0 -43 19 -43 43c0 7 2 15 5 21l111 248c1.57297 4.7189 4.56186 8 10 8z',
      network_locked:
        'M448 171v32c0 18 -14 32 -32 32s-32 -14 -32 -32v-32h64zM469 171c12 0 22 -10 22 -22v-85c0 -12 -10 -21 -22 -21h-106c-12 0 -22 9 -22 21v85c0 12 10 22 22 22v32c0 29 24 53 53 53s53 -24 53 -53v-32zM416 299c-53 0 -96 -43 -96 -96v-6c-13 -12 -21 -29 -21 -48v-64h-278l406 406v-193c-4 0 -7 1 -11 1z',
      network_wifi:
        'M436.25 278.586c0.284113 -0.222489 0.53415 -0.418301 0.749753 -0.585993l-181 -224l-181 224c0.215604 0.167692 0.46564 0.363504 0.749753 0.585993l-67.7498 84.414c10 7 105 85 248 85s238 -78 248 -85z',
      new_releases:
        'M277 235v128h-42v-128h42zM277 149v43h-42v-43h42zM491 256l-52 -59l7 -79l-77 -17l-40 -68l-73 31l-73 -31l-40 67l-77 18l7 79l-52 59l52 60l-7 78l77 17l40 68l73 -31l73 31l40 -68l77 -17l-7 -79z',
      next_week:
        'M235 117l85 86l-85 85l-22 -21l64 -64l-64 -64zM213 405v-42h86v42h-86zM299 448c23.3225 0 42 -19.4985 42 -43v-42h86c23 0 42 -20 42 -43v-235c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v235c0 23 19 43 42 43h86v42c0 23 19 43 42 43h86z',
      nfc: 'M384 384v-256h-256v256h85v-43h-42v-170h170v170h-64v-48c13 -7 22 -21 22 -37c0 -23 -20 -43 -43 -43s-43 20 -43 43c0 16 9 30 22 37v48c0 23 19 43 42 43h107zM427 85v342h-342v-342h342zM427 469c23 0 42 -19 42 -42v-342c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v342c0 23 19 42 42 42h342z',
      no_encryption:
        'M190 384v-26l-39 39c6 53 50 94 105 94c59 0 107 -48 107 -107v-43h21c23 0 43 -19 43 -42v-178l-221 220h116v43c0 36 -30 66 -66 66s-66 -30 -66 -66zM448 47l-26 -26l-24 24c-4 -1 -9 -2 -14 -2h-256c-23 0 -43 19 -43 42v214c0 16 10 30 23 37l-44 43l26 26z',
      no_sim:
        'M78 429l373 -372l-28 -28l-40 41c-6 -3 -13 -6 -20 -6h-214c-23 0 -42 20 -42 43v239l-56 56zM405 405v-249l-242 242l50 50h150c23 0 42 -20 42 -43z',
      not_interested:
        'M391 151c23 29 36 66 36 105c0 94 -77 171 -171 171c-39 0 -76 -13 -105 -36zM256 85c39 0 76 13 105 36l-240 240c-23 -29 -36 -66 -36 -105c0 -94 77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      note: 'M320 395v-118h117zM469 299v-171c0 -23 -19 -42 -42 -42l-342 -1c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h256z',
      note_add:
        'M277 320h118l-118 117v-117zM341 171v42h-64v64h-42v-64h-64v-42h64v-64h42v64h64zM299 469l128 -128v-256c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42l1 342c0 23 19 42 42 42h171z',
      notifications:
        'M384 171l43 -43v-21h-342v21l43 43v106c0 66 35 120 96 135v15c0 18 14 32 32 32s32 -14 32 -32v-15c61 -15 96 -70 96 -135v-106zM256 43c-24 0 -43 19 -43 42h86c0 -23 -20 -42 -43 -42z',
      notifications_active:
        'M256 43c-24 0 -43 19 -43 42h85c0 -24.8376 -18.6125 -42 -42 -42zM384 277v-106l43 -43v-21h-342v21l43 43v106c0 66 35 120 96 135v15c0 18 14 32 32 32s32 -14 32 -32v-15c61 -15 96 -70 96 -135zM426 288c-3 57 -32 106 -75 137l30 30c51 -39 85 -99 88 -167h-43zM162 425c-44 -31 -73 -80 -76 -137h-43c3 68 37 128 88 167z',
      notifications_none:
        'M341 149v128c0 53 -32 96 -85 96s-85 -43 -85 -96v-128h170zM384 171l43 -43v-21h-342v21l43 43v106c0 66 35 120 96 135v15c0 18 14 32 32 32s32 -14 32 -32v-15c61 -15 96 -70 96 -135v-106zM256 43c-23 0 -43 19 -43 42h86c0 -23 -20 -42 -43 -42z',
      notifications_off:
        'M384 199l-191 201c5 2 10 5 15 7h1l6 3c3 1 6 1 9 2v15c0 18 14 32 32 32s32 -14 32 -32v-15c61 -15 96 -69 96 -135v-78zM256 43c-24 0 -43 18 -43 42h86c0 -24 -19 -42 -43 -42zM167 381c93.6174 -96.7159 187.67 -192.997 281 -290l-27 -27l-43 43h-293v21l43 43v107c0 27 6 52 17 73l-60 59l27 28z',
      notifications_paused:
        'M309 303v38h-106v-38h59l-59 -73v-38h106v38h-59zM384 171l43 -43v-21h-342v21l43 43v106c0 65 35 120 96 135v15c0 18 14 32 32 32s32 -14 32 -32v-15c61 -15 96 -70 96 -135v-106zM256 43c-24 0 -43 19 -43 42h86c0 -23 -20 -42 -43 -42z',
      offline_pin:
        'M220 213l143 143l-30 30l-113 -113l-41 41l-30 -30zM363 128v43h-214v-43h214zM256 469c117 0 213 -96 213 -213s-96 -213 -213 -213s-213 96 -213 213s96 213 213 213z',
      ondemand_video:
        'M341 277l-149 -85v171zM448 149v256h-384v-256h384zM448 448c23 0 43 -19 43 -43l-1 -256c0 -23 -19 -42 -42 -42h-107v-43h-170v43h-107c-24 0 -43 19 -43 42v256c0 24 19 43 43 43h384z',
      opacity:
        'M128 213h256c0 43 -14 69 -38 93l-90 94l-90 -93c-24 -24 -38 -51 -38 -94zM377 341c33 -33 50 -77 50 -120s-17 -88 -50 -121s-77 -50 -121 -50s-88 17 -121 50s-50 78 -50 121s17 87 50 120l121 121z',
      open_in_browser:
        'M256 299l85 -86h-64v-128h-42v128h-64zM405 427c24 0 43 -20 43 -43v-256c0 -23 -20 -43 -43 -43h-85v43h85v213h-298v-213h85v-43h-85c-24 0 -43 20 -43 43v256c0 23 19 43 43 43h298z',
      open_in_new:
        'M299 448h149v-149h-43v76l-209 -209l-30 30l209 209h-76v43zM405 107v149h43v-149c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h149v-43h-149v-298h298z',
      open_with:
        'M299 192v-64h64l-107 -107l-107 107h64v64h86zM491 256l-107 -107v64h-64v86h64v64zM192 299v-86h-64v-64l-107 107l107 107v-64h64zM213 320v64h-64l107 107l107 -107h-64v-64h-86z',
      pages:
        'M405 448c23 0 43 -20 43 -43v-128h-107l22 86l-86 -22v107h128zM363 149l-22 86h107v-128c0 -23 -20 -43 -43 -43h-128v107zM171 235l-22 -86l86 22v-107h-128c-23 0 -43 20 -43 43v128h107zM64 405c0 23 20 43 43 43h128v-107l-86 22l22 -86h-107v128z',
      pageview:
        'M358 124l30 30l-62 62c9 15 15 32 15 51c0 53 -43 96 -96 96s-96 -43 -96 -96s43 -96 96 -96c19 0 36 6 51 15zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342zM245 320c29 0 54 -24 54 -53s-25 -54 -54 -54s-53 25 -53 54s24 53 53 53z',
      palette:
        'M373 256c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM309 341c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM203 341c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM139 256c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM256 448c106 0 192 -77 192 -171c0 -59 -48 -106 -107 -106h-37c-18 0 -32 -14 -32 -32c0 -8 3 -15 8 -21s8 -14 8 -22c0 -18 -14 -32 -32 -32c-106 0 -192 86 -192 192s86 192 192 192z',
      pan_tool:
        'M491 395v-310c0 -47 -39 -85 -86 -85h-155c-23 0 -45 9 -61 25l-168 171s27 26 28 26c5 4 11 6 17 6c5 0 9 -1 13 -3c1 0 92 -52 92 -52v254c0 18 14 32 32 32s32 -14 32 -32v-150h21v203c0 18 14 32 32 32s32 -14 32 -32v-203h21v182c0 18 14 32 32 32s32 -14 32 -32v-182h22v118c0 18 14 32 32 32s32 -14 32 -32z',
      panorama:
        'M181 245l-74 -96h298l-96 128l-74 -96zM491 128c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v256c0 23 20 43 43 43h384c23 0 43 -20 43 -43v-256z',
      panorama_fish_eye:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      panorama_horizontal:
        'M457 427c7 0 12 -5 12 -14v-314c0 -9 -5 -14 -12 -14c-2 0 -4 1 -6 2c-63 23 -129 35 -195 35s-132 -12 -195 -35c-2 -1 -4 -2 -6 -2c-7 0 -12 6 -12 14v314c0 9 5 14 12 14c2 0 4 -1 6 -2c63 -23 129 -35 195 -35s132 12 195 35c2 1 4 2 6 2zM427 372c-55 -17 -113 -24 -171 -24s-116 8 -171 24v-232c55 16 113 24 171 24s116 -8 171 -24v232z',
      panorama_vertical:
        'M140 85h232c-16 55 -24 113 -24 171s8 116 24 171h-232c16 -55 24 -113 24 -171s-8 -116 -24 -171zM425 61c1 -2 2 -4 2 -6c0 -7 -6 -12 -14 -12h-314c-9 0 -14 5 -14 12c0 2 1 4 2 6c23 63 35 129 35 195s-12 132 -35 195c-1 2 -2 4 -2 6c0 7 5 12 14 12h314c9 0 14 -5 14 -12c0 -2 -1 -4 -2 -6c-23 -63 -35 -129 -35 -195s12 -132 35 -195z',
      panorama_wide_angle:
        'M256 427c58 0 112 -6 170 -16l19 -3l6 -19c12 -44 18 -89 18 -133s-6 -89 -18 -133l-6 -19l-19 -3c-58 -10 -112 -16 -170 -16s-112 6 -170 16l-19 3l-6 19c-12 44 -18 89 -18 133s6 89 18 133l6 19l19 3c58 10 112 16 170 16zM256 384c-52 0 -101 -5 -156 -14c-10 -38 -15 -76 -15 -114s5 -76 15 -114c55 -9 104 -14 156 -14s101 5 156 14c10 38 15 76 15 114s-5 76 -15 114c-55 9 -104 14 -156 14z',
      party_mode:
        'M256 149c59 0 107 48 107 107c0 7 -1 14 -2 21h-45c2 -7 4 -14 4 -21c0 -35 -29 -64 -64 -64h-85c20 -26 50 -43 85 -43zM256 363c-59 0 -107 -48 -107 -107c0 -7 1 -14 2 -21h45c-2 7 -4 14 -4 21c0 35 29 64 64 64h85c-20 26 -50 43 -85 43zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h68l39 42h128l39 -42h68z',
      pause: 'M299 405h85v-298h-85v298zM128 107v298h85v-298h-85z',
      pause_circle_filled:
        'M320 171v170h-43v-170h43zM235 171v170h-43v-170h43zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      pause_circle_outline:
        'M277 171v170h43v-170h-43zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM192 171v170h43v-170h-43z',
      payment:
        'M427 341v43h-342v-43h342zM427 128v128h-342v-128h342zM427 427c24 0 42 -19 42 -43v-256c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v256c0 24 18 43 42 43h342z',
      people:
        'M341 235c50 0 150 -25 150 -75v-53h-128v53c0 32 -17 56 -42 74c7 1 14 1 20 1zM171 235c50 0 149 -25 149 -75v-53h-299v53c0 50 100 75 150 75zM171 277c-35 0 -64 29 -64 64s29 64 64 64s63 -29 63 -64s-28 -64 -63 -64zM341 277c-35 0 -64 29 -64 64s29 64 64 64s64 -29 64 -64s-29 -64 -64 -64z',
      people_outline:
        'M352 373c-23 0 -43 -19 -43 -42s20 -43 43 -43s43 20 43 43s-20 42 -43 42zM352 256c-41 0 -75 34 -75 75s34 74 75 74s75 -33 75 -74s-34 -75 -75 -75zM160 373c-23 0 -43 -19 -43 -42s20 -43 43 -43s43 20 43 43s-20 42 -43 42zM160 256c-41 0 -75 34 -75 75s34 74 75 74s75 -33 75 -74s-34 -75 -75 -75zM459 139v26c0 12 -55 38 -107 38c-23 0 -45 -6 -64 -12c7 -8 11 -16 11 -26v-26h160zM267 139v26c0 12 -55 38 -107 38s-107 -26 -107 -38v-26h214zM352 235c46 0 139 -24 139 -70v-58h-470v58c0 46 93 70 139 70c26 0 65 -8 96 -22c31 14 70 22 96 22z',
      perm_camera_mic:
        'M299 235v85c0 23 -20 43 -43 43s-43 -20 -43 -43v-85c0 -23 20 -43 43 -43s43 20 43 43zM427 405c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-150v45c60 10 107 63 107 126h-43c0 -47 -38 -86 -85 -86s-85 39 -85 86h-43c0 -63 47 -116 107 -126v-45h-150c-23 0 -42 20 -42 43v256c0 23 19 42 42 42h68l39 43h128l39 -43h68z',
      perm_contact_calendar:
        'M384 128v21c0 43 -85 66 -128 66s-128 -23 -128 -66v-21h256zM256 384c-35 0 -64 -29 -64 -64s29 -64 64 -64s64 29 64 64s-29 64 -64 64zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h21v43h43v-43h170v43h43v-43h21z',
      perm_data_setting:
        'M405 75c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM484 96l23 -17c2 -2 2 -5 1 -7l-21 -37c-1 -2 -5 -4 -7 -3l-26 11c-5 -4 -12 -7 -18 -10l-4 -29c0 -3 -3 -4 -6 -4h-42c-3 0 -6 1 -6 4l-4 29c-7 3 -12 6 -18 10l-26 -11c-3 -1 -6 1 -7 3l-21 37c-1 2 -1 5 1 7l23 17c0 3 -1 7 -1 11s1 7 1 10l-23 18c-2 2 -2 5 -1 7l21 37c1 2 5 3 7 2l26 -11c6 4 12 8 18 11l4 28c0 3 3 4 6 4h42c3 0 6 -1 6 -4l4 -28c7 -3 12 -7 18 -11l26 11c3 1 6 0 7 -2l21 -37c1 -2 1 -5 -1 -7l-23 -18c1 -3 1 -6 1 -10s-1 -8 -1 -11zM405 267c-88 0 -160 -72 -160 -160c0 -7 1 -15 2 -22h-247l427 427l-1 -247c-7 1 -14 2 -21 2z',
      perm_device_information:
        'M363 107v298h-214v-298h214zM363 490c23 0 42 -19 42 -42v-384c0 -23 -19 -43 -42 -43h-214c-23 0 -42 20 -42 43v384c0 23 19 43 42 43zM277 277v-128h-42v128h42zM277 363v-43h-42v43h42z',
      perm_identity:
        'M256 235c57 0 171 -29 171 -86v-64h-342v64c0 57 114 86 171 86zM256 427c47 0 85 -39 85 -86s-38 -85 -85 -85s-85 38 -85 85s38 86 85 86zM256 194c-63 0 -130 -31 -130 -45v-23h260v23c0 14 -67 45 -130 45zM256 386c-25 0 -45 -20 -45 -45s20 -44 45 -44s45 19 45 44s-20 45 -45 45z',
      perm_media:
        'M149 192h299l-75 96l-53 -64l-75 96zM469 427c23 0 43 -20 43 -43v-213c0 -23 -20 -43 -43 -43h-341c-23 0 -43 20 -43 43l1 256c0 23 19 42 42 42h128l43 -42h170zM43 384v-299h384v-42h-384c-23 0 -43 19 -43 42v299h43z',
      perm_phone_msg:
        'M256 448h192v-149h-128l-64 -64v213zM427 181c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22l-47 -47c31 -60 81 -110 141 -141l47 47c6 6 15 7 22 5c24 -8 49 -12 76 -12z',
      perm_scan_wifi:
        'M235 341h42v43h-42v-43zM277 171v128h-42v-128h42zM256 448c108 0 189 -40 256 -91l-256 -314l-256 315c67 51 148 90 256 90z',
      person:
        'M256 213c57 0 171 -28 171 -85v-43h-342v43c0 57 114 85 171 85zM256 256c-47 0 -85 38 -85 85s38 86 85 86s85 -39 85 -86s-38 -85 -85 -85z',
      person_add:
        'M320 213c57 0 171 -28 171 -85v-43h-342v43c0 57 114 85 171 85zM128 299h64v-43h-64v-64h-43v64h-64v43h64v64h43v-64zM320 256c-47 0 -85 38 -85 85s38 86 85 86s85 -39 85 -86s-38 -85 -85 -85z',
      person_outline:
        'M256 235c57 0 171 -29 171 -86v-64h-342v64c0 57 114 86 171 86zM256 427c47 0 85 -39 85 -86s-38 -85 -85 -85s-85 38 -85 85s38 86 85 86zM256 194c-63 0 -130 -31 -130 -45v-23h260v23c0 14 -67 45 -130 45zM256 386c-25 0 -45 -20 -45 -45s20 -44 45 -44s45 19 45 44s-20 45 -45 45z',
      person_pin:
        'M384 171v19c0 43 -85 66 -128 66s-128 -23 -128 -66v-19h256zM256 399c-32 0 -58 -26 -58 -58s26 -57 58 -57s58 25 58 57s-26 58 -58 58zM405 469c23 0 43 -19 43 -42v-299c0 -23 -20 -43 -43 -43h-85l-64 -64l-64 64h-85c-24 0 -43 20 -43 43v299c0 23 19 42 43 42h298z',
      person_pin_circle:
        'M256 213c36 0 67 18 85 46c0 28 -57 44 -85 44s-85 -16 -85 -44c18 -28 49 -46 85 -46zM256 427c-23 0 -43 -20 -43 -43c0 -24 20 -43 43 -43s43 19 43 43c0 23 -20 43 -43 43zM256 469c82 0 149 -67 149 -149c0 -112 -149 -277 -149 -277s-149 165 -149 277c0 82 67 149 149 149z',
      personal_video:
        'M448 149v256h-384v-256h384zM448 448c23 0 43 -19 43 -43l-1 -256c0 -23 -19 -42 -42 -42h-107v-43h-170v43h-107c-24 0 -43 19 -43 42v256c0 24 19 43 43 43h384z',
      pets: 'M370 195c28 -28 63 -58 56 -102c-6 -22 -22 -44 -50 -50c-16 -3 -65 9 -118 9h-4c-53 0 -102 -12 -118 -9c-28 6 -44 28 -50 50c-6 43 28 74 56 102c19 22 34 40 53 62c10 12 22 23 37 28c2 1 5 2 7 2c6 1 11 1 17 1s12 0 17 -1c2 0 5 -1 7 -2c15 -5 27 -16 37 -28c19 -22 34 -40 53 -62zM363 309c0 29 24 54 53 54s53 -25 53 -54s-24 -53 -53 -53s-53 24 -53 53zM267 395c0 29 24 53 53 53s53 -24 53 -53s-24 -54 -53 -54s-53 25 -53 54zM139 395c0 29 24 53 53 53s53 -24 53 -53s-24 -54 -53 -54s-53 25 -53 54zM43 309c0 29 24 54 53 54s53 -25 53 -54s-24 -53 -53 -53s-53 24 -53 53z',
      phone:
        'M141 282c31 -60 81 -110 141 -141l47 47c6 6 15 8 22 5c24 -8 50 -12 76 -12c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22z',
      phone_android:
        'M368 128v299h-224v-299h224zM299 64v21h-86v-21h86zM341 491c35 0 64 -29 64 -64v-342c0 -35 -29 -64 -64 -64h-170c-35 0 -64 29 -64 64v342c0 35 29 64 64 64h170z',
      phone_bluetooth_speaker:
        'M427 181c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22l-47 -47c31 -61 81 -110 141 -141l47 47c6 6 15 7 22 5c24 -8 49 -12 76 -12zM384 358v-40l20 20zM384 450v-40l20 20zM314 309l-15 15l59 60l-59 60l15 15l49 -49v81h10l61 -61l-46 -46l46 -46l-61 -61h-10v81z',
      phone_forwarded:
        'M427 181c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22l-47 -47c31 -61 81 -110 141 -141l47 47c6 6 15 7 22 5c24 -8 49 -12 76 -12zM384 277v64h-85v86h85v64l107 -107z',
      phone_in_talk:
        'M320 256c0 35 -29 64 -64 64v43c59 0 107 -48 107 -107h-43zM405 256c0 83 -66 149 -149 149v43c106 0 192 -86 192 -192h-43zM427 181c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22l-47 -47c31 -61 81 -110 141 -141l47 47c6 6 15 7 22 5c24 -8 49 -12 76 -12z',
      phone_iphone:
        'M341 128v299h-192v-299h192zM245 43c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM331 491c29 0 53 -25 53 -54v-362c0 -29 -24 -54 -53 -54h-171c-29 0 -53 25 -53 54v362c0 29 24 54 53 54h171z',
      phone_locked:
        'M410 427v10c0 20 -17 37 -37 37s-36 -17 -36 -37v-10h73zM427 427c12 0 21 -10 21 -22v-85c0 -12 -9 -21 -21 -21h-107c-12 0 -21 9 -21 21v85c0 12 9 22 21 22v10c0 29 24 54 53 54s54 -25 54 -54v-10zM427 181c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22l-47 -47c31 -61 81 -110 141 -141l47 47c6 6 15 7 22 5c24 -8 49 -12 76 -12z',
      phone_missed:
        'M506 156c4 -4 6 -9 6 -15s-2 -11 -6 -15l-53 -53c-4 -4 -9 -6 -15 -6s-11 2 -15 6c-17 16 -36 30 -57 40c-7 3 -12 11 -12 19v66c-31 10 -64 15 -98 15s-67 -5 -98 -15v-66c0 -9 -5 -17 -12 -20c-21 -10 -40 -23 -57 -39c-4 -4 -9 -6 -15 -6s-11 2 -15 6l-53 53c-4 4 -6 9 -6 15s2 11 6 15c65 62 153 100 250 100s185 -38 250 -100zM139 395v-75h-32v128h128v-32h-75l96 -96l128 128l21 -21l-149 -150z',
      phone_paused:
        'M405 448h43v-149h-43v149zM427 181c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22l-47 -47c31 -61 81 -110 141 -141l47 47c6 6 15 7 22 5c24 -8 49 -12 76 -12zM363 448v-149h-43v149h43z',
      phonelink:
        'M469 149v150h-85v-150h85zM491 341c12 0 21 -9 21 -21v-213c0 -12 -9 -22 -21 -22h-128c-12 0 -22 10 -22 22v213c0 12 10 21 22 21h128zM85 384v-235h214v-64h-299v64h43v235c0 23 19 43 42 43h384v-43h-384z',
      phonelink_erase:
        'M405 491c23 0 43 -20 43 -43v-384c0 -23 -20 -43 -43 -43h-213c-23 0 -43 20 -43 43v64h43v-43h213v342h-213v-43h-43v64c0 23 20 43 43 43h213zM277 337l-85 -85l85 -86l-21 -21l-85 85l-86 -85l-21 21l85 86l-85 85l21 21l86 -85l85 85z',
      phonelink_lock:
        'M203 277v32c0 17 -15 28 -32 28s-32 -11 -32 -28v-32h64zM230 277c13 0 26 -12 26 -27v-75c0 -13 -13 -26 -28 -26h-117c-13 0 -26 13 -26 28v75c0 13 13 25 26 25v32c0 30 30 54 60 54s59 -24 59 -54v-32zM405 491c23 0 43 -20 43 -43v-384c0 -23 -20 -43 -43 -43h-213c-23 0 -43 20 -43 43v64h43v-43h213v342h-213v-43h-43v64c0 23 20 43 43 43h213z',
      phonelink_off:
        'M491 341c12 0 21 -9 21 -21v-213c0 -12 -9 -22 -21 -22h-4l-64 64h46v150h-85v-111l-43 43v89c0 12 10 21 22 21h128zM85 378v-229h229zM41 477c138.107 -138.226 275.985 -276.682 414 -415l-27 -27l-50 50h-378v64h43v235c0 10 4 20 10 27l-39 39zM469 384h-281l-43 43h324v-43z',
      phonelink_ring:
        'M299 85v342h-214v-342h214zM299 491c23 0 42 -20 42 -43v-384c0 -23 -19 -43 -42 -43h-214c-23 0 -42 20 -42 43v384c0 23 19 43 42 43h214zM384 303c26 -28 26 -66 0 -92l-21 22c11 15 11 34 0 49zM429 348c53 -51 53 -133 0 -182l-22 22c38 41 38 100 0 138z',
      phonelink_setup:
        'M405 491c23 0 43 -20 43 -43v-384c0 -23 -20 -43 -43 -43h-213c-23 0 -43 20 -43 43v64h43v-43h213v342h-213v-43h-43v64c0 23 20 43 43 43h213zM171 213c23 0 42 20 42 43s-19 43 -42 43s-43 -20 -43 -43s20 -43 43 -43zM252 245l23 -19c2 -2 4 -4 2 -6l-21 -37c-2 -2 -4 -2 -6 -2l-28 11c-6 -4 -13 -9 -19 -11l-5 -27c-2 -2 -4 -5 -6 -5h-43c-2 0 -6 3 -4 5l-4 27c-6 2 -13 7 -19 11l-30 -9c-2 -2 -5 1 -7 3l-21 36c0 2 0 4 2 8l24 17v22l-24 17c-2 2 -4 4 -2 6l21 37c2 2 5 2 7 2l27 -11c6 4 14 9 20 11l4 27c2 2 4 5 6 5h43c4 0 6 -3 6 -5l5 -27c6 -2 13 -7 19 -11l28 9c2 2 4 -1 6 -3l21 -36c0 -2 0 -4 -2 -6l-23 -17v-22z',
      photo:
        'M181 224l-74 -96h298l-96 128l-74 -96zM448 107c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298c23 0 43 -20 43 -43v-298z',
      photo_album:
        'M128 107h256l-82 109l-64 -82l-46 55zM128 427v-171l53 32l54 -32v171h-107zM384 469c23 0 43 -19 43 -42v-342c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42v342c0 23 20 42 43 42h256z',
      photo_camera:
        'M256 149c59 0 107 48 107 107s-48 107 -107 107s-107 -48 -107 -107s48 -107 107 -107zM192 469h128l39 -42h68c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h68zM188 256c0 38 30 68 68 68s68 -30 68 -68s-30 -68 -68 -68s-68 30 -68 68z',
      photo_filter:
        'M283 283l58 -27l-58 -27l-27 -58l-27 58l-58 27l58 27l27 58zM363 299l-20 44l-44 20l44 20l20 44l20 -44l44 -20l-44 -20zM406 299h42v-192c0 -23 -19 -43 -42 -43h-299c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h192v-43h-192v-298h299v192z',
      photo_library:
        'M43 384h42v-299h299v-42h-299c-23 0 -42 19 -42 42v299zM235 256l-64 -85h256l-86 106l-63 -79zM469 171c0 -23 -19 -43 -42 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h256c23 0 42 -19 42 -42v-256z',
      photo_size_select_actual:
        'M107 149h298l-96 128l-74 -96l-54 64zM448 448c21 0 43 -22 43 -43v-298c0 -21 -22 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 21 22 43 43 43h384z',
      photo_size_select_large:
        'M64 107h213l-68 91l-53 -69l-39 46zM21 277h299v-213h-256c-23 0 -43 20 -43 43v170zM107 448h42v-43h-42v43zM192 448h43v-43h-43v43zM64 448v-43h-43c0 21 22 43 43 43zM363 107h42v-43h-42v43zM363 448h42v-43h-42v43zM21 363h43v-43h-43v43zM448 448c21 0 43 -22 43 -43h-43v43zM448 363h43v-43h-43v43zM277 448h43v-43h-43v43zM491 107c0 -21 -22 -43 -43 -43v43h43zM448 277h43v-42h-43v42zM448 192h43v-43h-43v43z',
      photo_size_select_small:
        'M149 448v-43h-42v43h42zM235 448v-43h-43v43h43zM64 277v-42h-43v42h43zM64 448v-43h-43c0 21 22 43 43 43zM405 107v-43h-42v43h42zM405 448v-43h-42v43h42zM320 107v-43h-43v43h43zM64 363v-43h-43v43h43zM64 64c-23 0 -43 20 -43 43v85h214v-128h-171zM448 448c21 0 43 -22 43 -43h-43v43zM491 363v-43h-43v43h43zM320 448v-43h-43v43h43zM491 107c0 -21 -22 -43 -43 -43v43h43zM491 277v-42h-43v42h43zM491 192v-43h-43v43h43z',
      picture_as_pdf:
        'M299 267v64h21v-64h-21zM85 384v-299h299v-42h-299c-23 0 -42 19 -42 42v299h42zM192 309v22h21v-22h-21zM437 331v32h-64v-128h32v42h32v32h-32v22h32zM352 267v64c0 18 -14 32 -32 32h-53v-128h53c18 0 32 14 32 32zM245 309v22c0 18 -14 32 -32 32h-53v-128h32v42h21c18 0 32 14 32 32zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h256z',
      picture_in_picture:
        'M448 106v300h-384v-300h384zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384zM405 363v-128h-170v128h170z',
      picture_in_picture_alt:
        'M448 106v300h-384v-300h384zM491 107c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v299c0 23 20 42 43 42h384c23 0 43 -19 43 -42v-299zM405 277v-128h-170v128h170z',
      pie_chart:
        'M278 234h191c-10 -101 -90 -181 -191 -191v191zM278 469c101 -10 181 -90 191 -191h-191v191zM235 469v-426c-108 11 -192 102 -192 213s84 202 192 213z',
      pie_chart_outlined:
        'M277 87c77 10 138 71 148 148h-148v-148zM85 256c0 -87 66 -158 150 -169v338c-84 -10 -150 -82 -150 -169zM277 425v-148h148c-10 77 -71 138 -148 148zM256 469c117 0 213 -96 213 -213s-96 -213 -213 -213s-213 96 -213 213s96 213 213 213z',
      pin_drop:
        'M107 85h298v-42h-298v42zM213 341c0 -23 20 -42 43 -42c24 0 43 19 43 42s-20 43 -43 43s-43 -20 -43 -43zM384 341c0 -96 -128 -234 -128 -234s-128 138 -128 234c0 71 57 128 128 128s128 -57 128 -128z',
      place:
        'M256 267c29 0 53 24 53 53s-24 53 -53 53s-53 -24 -53 -53s24 -53 53 -53zM256 469c83 0 149 -66 149 -149c0 -112 -149 -277 -149 -277s-149 165 -149 277c0 83 66 149 149 149z',
      play_arrow: 'M171 405l234 -149l-234 -149v298z',
      play_circle_filled:
        'M213 160l128 96l-128 96v-192zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      play_circle_outline:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM213 160v192l128 -96z',
      play_for_work:
        'M128 213h43c0 -47 38 -85 85 -85s85 38 85 85h43c0 -71 -57 -128 -128 -128s-128 57 -128 128zM235 405h42v-119h75l-96 -96l-96 96h75v119z',
      playlist_add:
        'M43 171v42h170v-42h-170zM384 213h85v-42h-85v-86h-43v86h-85v42h85v86h43v-86zM299 384v-43h-256v43h256zM299 299v-43h-256v43h256z',
      playlist_add_check:
        'M459 267l32 -32l-149 -150l-97 96l32 32l65 -64zM43 171v42h170v-42h-170zM299 384v-43h-256v43h256zM299 299v-43h-256v43h256z',
      playlist_play:
        'M363 235l106 -64l-106 -64v128zM43 192v43h277v-43h-277zM405 405v-42h-362v42h362zM405 320v-43h-362v43h362z',
      plus_one: 'M309 382l96 23v-277h-42v226l-54 -11v39zM213 341v-85h86v-43h-86v-85h-42v85h-86v43h86v85h42z',
      poll: 'M363 149v86h-43v-86h43zM277 149v214h-42v-214h42zM192 149v150h-43v-150h43zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      polymer:
        'M405 427l96 -171l-96 -171h-85l96 171l-56 99l-168 -270h-85l-96 171l96 171h85l-96 -171l56 -99l168 270h85z',
      pool: 'M299 395c0 29 24 53 53 53s53 -24 53 -53s-24 -54 -53 -54s-53 25 -53 54zM185 256c-12 0 -17 3 -25 8c-4 3 -9 5 -16 8l69 69l-21 22c-24 24 -46 32 -85 32v53c53 0 84 -10 117 -43l137 -136c-3 -2 -6 -4 -9 -5c-8 -5 -13 -8 -25 -8s-16 3 -24 8c-10 6 -23 13 -47 13s-37 -7 -47 -13c-8 -5 -12 -8 -24 -8zM469 160c-24 0 -36 8 -46 14c-8 5 -13 7 -25 7s-16 -2 -24 -7c-10 -6 -23 -14 -47 -14s-36 8 -46 14c-8 5 -13 7 -25 7s-16 -2 -24 -7c-10 -6 -23 -14 -47 -14s-36 8 -46 14c-8 5 -13 7 -25 7s-16 -2 -24 -7c-10 -6 -23 -14 -47 -14v43c12 0 16 2 24 7c10 6 23 14 47 14s36 -8 46 -14c8 -5 13 -7 25 -7s16 2 24 7c10 6 23 14 47 14s36 -8 46 -14c8 -5 13 -7 25 -7s16 2 24 7c10 6 23 14 47 14s36 -8 46 -14c8 -5 13 -7 25 -7v-43zM469 64c-24 0 -36 8 -46 14c-8 5 -13 7 -25 7s-16 -2 -24 -7c-10 -6 -23 -14 -47 -14s-36 8 -46 14c-8 5 -13 7 -25 7s-16 -2 -24 -7c-10 -6 -23 -14 -47 -14s-37 8 -47 14c-8 5 -12 7 -24 7s-17 -2 -25 -7c-10 -6 -22 -14 -46 -14v43c12 0 16 2 24 7c10 6 23 14 47 14s36 -8 46 -14c8 -5 13 -7 25 -7s16 2 24 7c10 6 23 14 47 14s37 -8 47 -14c8 -5 12 -7 24 -7s17 2 25 7c10 6 22 14 46 14s37 -8 47 -14c8 -5 12 -7 24 -7v-43z',
      portable_wifi_off:
        'M70 459l21 -22l357 -357l-27 -27l-160 161h-1l-4 -1c-23 0 -43 20 -43 43l1 4l-34 34c-6 -12 -9 -24 -9 -38c0 -32 17 -59 42 -74l-21 -37c-38 22 -64 64 -64 111c0 26 7 49 20 69l-30 31c-20 -28 -33 -62 -33 -100c0 -63 34 -118 85 -148l-21 -37c-64 37 -106 106 -106 185c0 49 16 95 44 131l-44 45zM256 427c-29 0 -56 -7 -80 -20l-31 31c32 20 70 31 111 31c118 0 213 -95 213 -213c0 -41 -11 -79 -31 -111l-32 31c13 24 21 51 21 80c0 94 -77 171 -171 171zM375 208l-35 35c1 4 1 9 1 13c0 47 -38 85 -85 85c-4 0 -9 0 -13 -1l-35 35c15 6 31 9 48 9c71 0 128 -57 128 -128c0 -17 -3 -33 -9 -48z',
      portrait:
        'M405 107v298h-298v-298h298zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298zM352 165v-16h-192v16c0 32 64 48 96 48s96 -16 96 -48zM256 251c-26 0 -48 22 -48 48s22 48 48 48s48 -22 48 -48s-22 -48 -48 -48z',
      power: 'M342 363c21 0 42 -22 42 -43v-117l-75 -75v-64h-106v64l-75 75v117c0 21 21 43 42 43h1v85h42v-85h86v85h42z',
      power_input: 'M341 192v43h107v-43h-107zM192 192v43h107v-43h-107zM43 192v43h106v-43h-106zM43 320h405v-43h-405v43z',
      power_settings_new:
        'M380 402c41 -35 68 -88 68 -146c0 -106 -86 -192 -192 -192s-192 86 -192 192c0 58 27 111 68 146l30 -30c-33 -27 -55 -69 -55 -116c0 -83 66 -149 149 -149s149 66 149 149c0 47 -21 88 -55 115zM277 448v-213h-42v213h42z',
      pregnant_woman:
        'M341 235v-86h-64v-106h-64v106h-42v150c0 35 29 64 64 64s64 -29 64 -64c25 -10 42 -35 42 -64zM192 427c0 24 19 42 43 42s42 -18 42 -42s-18 -43 -42 -43s-43 19 -43 43z',
      present_to_all:
        'M213 256h-42l85 85l85 -85h-42v-85h-86v85zM448 106v300h-384v-300h384zM448 448c24 0 43 -19 43 -43v-298c0 -24 -19 -43 -43 -43h-384c-24 0 -43 19 -43 43v298c0 24 19 43 43 43h384z',
      print:
        'M384 448v-85h-256v85h256zM405 256c12 0 22 9 22 21s-10 22 -22 22s-21 -10 -21 -22s9 -21 21 -21zM341 107v106h-170v-106h170zM405 341c35 0 64 -29 64 -64v-128h-85v-85h-256v85h-85v128c0 35 29 64 64 64h298z',
      priority_high: 'M213 448h86v-256h-86v256zM213 107c0 24 19 42 43 42s43 -18 43 -42s-19 -43 -43 -43s-43 19 -43 43z',
      public:
        'M382 141c28 30 45 71 45 115c0 71 -44 133 -107 158v-9c0 -23 -20 -42 -43 -42h-42v-43c0 -12 -10 -21 -22 -21h-42v-43h128c12 0 21 -9 21 -21v-64h21c19 0 35 -13 41 -30zM235 87v41c-23 0 -43 20 -43 43v21l-102 102c-3 -12 -5 -25 -5 -38c0 -87 66 -159 150 -169zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      publish: 'M107 213l149 150l149 -150h-85v-128h-128v128h-85zM107 427h298v-43h-298v43z',
      query_builder:
        'M267 363v-112l96 -57l-16 -27l-112 68v128h32zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      question_answer:
        'M363 256c0 -12 -10 -21 -22 -21h-213l-85 -86v299c0 12 9 21 21 21h277c12 0 22 -9 22 -21v-192zM448 384c12 0 21 -9 21 -21v-320l-85 85h-235c-12 0 -21 9 -21 21v43h277v192h43z',
      queue:
        'M405 277v43h-85v85h-43v-85h-85v-43h85v-85h43v85h85zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h256zM85 384v-299h299v-42h-299c-23 0 -42 19 -42 42v299h42z',
      queue_music:
        'M363 384h106v-43h-64v-192c0 -35 -29 -64 -64 -64s-64 29 -64 64s29 64 64 64c7 0 15 -2 22 -4v175zM64 171v42h171v-42h-171zM320 299v-43h-256v43h256zM320 384v-43h-256v43h256z',
      queue_play_next:
        'M512 128l-96 -96l-32 32l64 64l-64 64l32 32zM277 299h64v-43h-64v-64h-42v64h-64v43h64v64h42v-64zM448 448c23 0 43 -19 43 -43v-170h-43v170h-384v-256h320v-42h-43v-43h-170v43h-107c-24 0 -43 19 -43 42v256c0 24 19 43 43 43h384z',
      radio:
        'M427 256v85h-342v-85h256v43h43v-43h43zM149 85c35 0 64 29 64 64s-29 64 -64 64s-64 -29 -64 -64s29 -64 64 -64zM69 381l270 110l14 -36l-176 -71h250c24 0 42 -19 42 -43v-256c0 -23 -18 -42 -42 -42h-342c-24 0 -42 19 -42 42v256c0 18 10 34 26 40z',
      radio_button_checked:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM256 363c59 0 107 -48 107 -107s-48 -107 -107 -107s-107 48 -107 107s48 107 107 107z',
      radio_button_unchecked:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      rate_review:
        'M384 213v43h-117l-43 -43h160zM128 213h53l147 147c4 4 4 11 0 15l-38 38c-4 4 -11 4 -15 0l-147 -147v-53zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      receipt:
        'M64 43v426l32 -32l32 32l32 -32l32 32l32 -32l32 32l32 -32l32 32l32 -32l32 32l32 -32l32 32v-426l-32 32l-32 -32l-32 32l-32 -32l-32 32l-32 -32l-32 32l-32 -32l-32 32l-32 -32l-32 32zM384 320v43h-256v-43h256zM384 235v42h-256v-42h256zM384 149v43h-256v-43h256z',
      recent_actors:
        'M267 149v16c0 32 -64 48 -96 48s-96 -16 -96 -48v-16h192zM171 347c-26 0 -48 -22 -48 -48s22 -48 48 -48s48 22 48 48s-22 48 -48 48zM299 405c12 0 21 -9 21 -21v-256c0 -12 -9 -21 -21 -21h-256c-12 0 -22 9 -22 21v256c0 12 10 21 22 21h256zM363 107v298h42v-298h-42zM448 405h43v-298h-43v298z',
      record_voice_over:
        'M428 469c83 -86 83 -215 0 -298l-35 34c59 68 59 166 0 230zM358 398c43 -47 43 -112 0 -155l-36 36c18 25 18 58 0 83zM192 192c57 0 171 -28 171 -85v-43h-342v43c0 57 114 85 171 85zM107 320c0 47 38 85 85 85s85 -38 85 -85s-38 -85 -85 -85s-85 38 -85 85z',
      redeem:
        'M427 213v128h-109l45 -60l-35 -25c-24.0378 32.6288 -48.3187 65.0147 -72 98c-23.6829 -32.9837 -47.9614 -65.3719 -72 -98l-35 25l45 60h-109v-128h342zM427 107v42h-342v-42h342zM192 427c-12 0 -21 -10 -21 -22s9 -21 21 -21s21 9 21 21s-9 22 -21 22zM320 427c-12 0 -21 -10 -21 -22s9 -21 21 -21s21 9 21 21s-9 22 -21 22zM427 384c24 0 42 -19 42 -43v-234c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v234c0 24 18 43 42 43h47c-2 7 -4 14 -4 21c0 35 29 64 64 64c22 0 41 -11 53 -28l11 -15l11 15c12 17 31 28 53 28c35 0 64 -29 64 -64c0 -7 -2 -14 -4 -21h47z',
      redo: 'M393 286l76 77v-192h-192l78 77c-30 25 -68 40 -110 40c-76 0 -140 -49 -162 -117l-50 16c29 89 113 154 212 154c57 0 109 -21 148 -55z',
      refresh:
        'M377 377l50 50v-150h-150l69 69c-23 23 -55 38 -90 38c-71 0 -128 -57 -128 -128s57 -128 128 -128c56 0 104 35 121 85h44c-19 -74 -85 -128 -165 -128c-94 0 -170 77 -170 171s76 171 170 171c47 0 90 -19 121 -50z',
      remove: 'M405 235h-298v42h298v-42z',
      remove_circle:
        'M363 235v42h-214v-42h214zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      remove_circle_outline:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM149 277h214v-42h-214v42z',
      remove_from_queue:
        'M341 299v-43h-170v43h170zM448 149v256h-384v-256h384zM448 448c23 0 43 -19 43 -43l-1 -256c0 -23 -19 -42 -42 -42h-107v-43h-170v43h-107c-24 0 -43 19 -43 42v256c0 24 19 43 43 43h384z',
      remove_red_eye:
        'M256 320c35 0 64 -29 64 -64s-29 -64 -64 -64s-64 29 -64 64s29 64 64 64zM256 149c59 0 107 48 107 107s-48 107 -107 107s-107 -48 -107 -107s48 -107 107 -107zM256 416c107 0 198 -66 235 -160c-37 -94 -128 -160 -235 -160s-198 66 -235 160c37 94 128 160 235 160z',
      remove_shopping_cart:
        'M149 128c23 0 43 -20 43 -43s-20 -42 -43 -42s-42 19 -42 42s19 43 42 43zM332 235l-192 192h287c12 0 21 -10 21 -22c0 -4 -1 -7 -3 -10l-76 -138c-7 -13 -21 -22 -37 -22zM158 192h108l-43 43h-50l-19 -35l-1 -3c0 -3 2 -5 5 -5zM485 27l-27 -27l-61 61c-8 -11 -20 -18 -34 -18c-23 0 -43 19 -43 42c0 14 7 27 18 35l-30 29h-159c-23 0 -42 20 -42 43c0 7 2 14 5 20l29 53l-47 99l-94 94l27 27z',
      reorder: 'M64 405h384v-42h-384v42zM64 277v43h384v-43h-384zM64 107v42h384v-42h-384zM64 192v43h384v-43h-384z',
      repeat: 'M363 149v86h42v-128h-256v-64l-85 85l85 85v-64h214zM149 363v-86h-42v128h256v64l85 -85l-85 -85v64h-214z',
      repeat_one:
        'M277 192h-32v85h-32v22l43 21h21v-128zM363 149v86h42v-128h-256v-64l-85 85l85 85v-64h214zM149 363v-86h-42v128h256v64l85 -85l-85 -85v64h-214z',
      replay:
        'M256 405c94 0 171 -76 171 -170s-77 -171 -171 -171s-171 77 -171 171h43c0 -71 57 -128 128 -128s128 57 128 128s-57 128 -128 128v-86l-107 107l107 107v-86z',
      replay_10:
        'M282 188c0 -3.2653 6.32517 -7 10 -7c2 0 5 0 7 2l4 5s2 4 2 6v43c0 0 -2 4 -2 6c0 2.75261 -8.21183 7 -11 7c-2 0 -4 -1 -6 -3l-4 -4s-3 -4 -3 -6v-43s3 -4 3 -6zM324 209c0 -6 0 -13 -2 -17l-6 -13s-7 -6 -11 -6s-9 -2 -13 -2s-9 0 -13 2s-6 4 -10 6c-6.74403 3.37202 -9 19.7461 -9 30v15c0 6 0 13 2 17l7 13s6 6 10 6s9 2 13 2s9 0 13 -2s7 -4 11 -6s4 -7 6 -13s2 -11 2 -17v-15zM233 171h-20v70l-21 -6v15l38 12h3v-91zM256 405c94 0 171 -76 171 -170s-77 -171 -171 -171s-171 77 -171 171h43c0 -70 58 -128 128 -128s128 58 128 128s-58 128 -128 128v-86l-107 107l107 107v-86z',
      replay_30:
        'M286 188c0 -3.76553 6.92157 -7 11 -7c2 0 4 0 6 2l4 5s2 4 2 6v43c0 2 -2 4 -2 6c0 2.33563 -7.56075 7 -10 7c-2 0 -5 -1 -7 -3l-4 -4s-2 -4 -2 -6v-43s2 -4 2 -6zM326 209c0 -6 0 -13 -2 -17l-6 -13s-7 -6 -11 -6s-9 -2 -13 -2c-10.126 0 -16.1493 4.57466 -23 8c-4 2 -4 7 -6 13s-3 11 -3 17v15c0 6 1 13 3 17l6 13s7 6 11 6s8 2 12 2s9 0 13 -2s7 -4 11 -6s4 -7 6 -13s2 -11 2 -17v-15zM213 224c8.11936 0 15 4.95913 15 13v4s-2 2 -2 4s-2 2 -4 2h-11s-2 -2 -4 -2s-2 -2 -2 -4v-4h-22c0 9.89385 8.81974 23 18 23c2 0 8 2 10 2c8.67272 0 17.6319 -2.81597 24 -6c5.06488 -2.53244 8 -12.109 8 -19v-7s-2 -4 -2 -6s-2 -4 -4 -4s-5 -3 -7 -5c4 -2 9 -4 11 -8s4 -9 4 -13s0 -9 -2 -11s-4 -6 -6 -8s-7 -4 -11 -4s-9 -2 -13 -2s-8 0 -10 2s-7 2 -11 4c-5.58093 2.79046 -9 13.5084 -9 21h18v-4s2 -2 2 -4s2 -2 4 -2h11s2 2 4 2s2 2 2 4v11s-2 2 -2 4s-2 2 -4 2h-13v15h8zM256 405c94 0 171 -76 171 -170s-77 -171 -171 -171s-171 77 -171 171h43c0 -70 58 -128 128 -128s128 58 128 128s-58 128 -128 128v-86l-107 107l107 107v-86z',
      replay_5:
        'M252 222c-1.79204 -0.716817 -7 -2.40231 -7 -4c0 -2 -2 -3 -2 -3h-15l5 47h51v-15h-37l-2 -19s2 0 2 2s3 1 3 3s2 0 4 0h4c4 0 9 -1 11 -3s6 -4 8 -6c4.43641 -4.43641 9 -13.6284 9 -23c0 -4 0 -9 -2 -11s-3 -7 -7 -11s-6 -4 -8 -6s-9 -2 -13 -2s-9 0 -11 2s-6 2 -10 4c-5.5956 2.7978 -9 11.277 -9 19h17c0 -7.40446 5.29508 -10 13 -10c2 0 4 0 6 2l5 4s2 4 2 6v13l-2 4l-5 5s-4 2 -6 2h-4zM256 405c94 0 171 -76 171 -170s-77 -171 -171 -171s-171 77 -171 171h43c0 -70 58 -128 128 -128s128 58 128 128s-58 128 -128 128v-86l-107 107l107 107v-86z',
      reply: 'M213 320c149 -21 214 -128 235 -235c-53 75 -128 109 -235 109v-87l-149 149l149 149v-85z',
      reply_all:
        'M277 320c149 -21 214 -128 235 -235c-53 75 -128 109 -235 109v-87l-149 149l149 149v-85zM149 341l-85 -85l85 -85v-64l-149 149l149 149v-64z',
      report:
        'M277 235v128h-42v-128h42zM256 143c15 0 28 13 28 28s-13 27 -28 27s-28 -12 -28 -27s13 -28 28 -28zM336 448l112 -112v-160l-112 -112h-160l-112 112v160l112 112h160z',
      report_problem: 'M277 213v86h-42v-86h42zM277 128v43h-42v-43h42zM21 64l235 405l235 -405h-470z',
      restaurant:
        'M341 384c0 38 48 85 107 85v-426h-53v170h-54v171zM235 320v149h42v-149c0 -45 -35 -82 -80 -85v-192h-53v192c-45 3 -80 40 -80 85v149h43v-149h42v149h43v-149h43z',
      restaurant_menu:
        'M317 266l-31 -31l147 -147l-30 -30l-147 147l-147 -147l-30 30l208 208c-15 33 -4 79 30 113c41 41 99 48 130 17s24 -90 -17 -131c-34 -34 -80 -44 -113 -29zM173 227l-90 90c-33 33 -33 87 0 120l150 -149z',
      restore:
        'M256 341h32v-90l75 -45l-16 -26l-91 55v106zM277 448c106 0 192 -86 192 -192s-86 -192 -192 -192c-53 0 -100 21 -135 56l30 31c27 -27 64 -44 105 -44c83 0 150 66 150 149s-67 149 -150 149s-149 -66 -149 -149h64l-86 -86l-2 3l-83 83h64c0 106 86 192 192 192z',
      restore_page:
        'M256 128c59 0 107 48 107 107s-48 106 -107 106c-38 0 -71 -20 -90 -49l-27 28v-85h85l-34 34c12 24 37 40 66 40c41 0 75 -33 75 -74s-34 -75 -75 -75c-25 0 -48 13 -61 32h-37c16 -38 54 -64 98 -64zM299 469l128 -128v-256c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42l1 342c0 23 19 42 42 42h171z',
      ring_volume:
        'M137 303c0 0 -74 74 -76 75l30 31l76 -76zM277 469v-106h-42v106h42zM451 378c-2 -1 -76 -75 -76 -75l-30 30l76 76zM506 156c4 -4 6 -9 6 -15s-2 -11 -6 -15l-53 -53c-4 -4 -9 -6 -15 -6s-11 2 -15 6c-17 16 -36 30 -57 40c-7 3 -12 11 -12 19v66c-31 10 -64 15 -98 15s-67 -5 -98 -15v-66c0 -9 -5 -17 -12 -20c-21 -10 -40 -23 -57 -39c-4 -4 -9 -6 -15 -6s-11 2 -15 6l-53 53c-4 4 -6 9 -6 15s2 11 6 15c65 62 153 100 250 100s185 -38 250 -100z',
      room: 'M256 267c29 0 53 24 53 53s-24 53 -53 53s-53 -24 -53 -53s24 -53 53 -53zM256 469c83 0 149 -66 149 -149c0 -112 -149 -277 -149 -277s-149 165 -149 277c0 83 66 149 149 149z',
      room_service:
        'M295 346c83 -17 147 -88 153 -175h-384c6 87 70 158 153 175c-2 5 -4 11 -4 17c0 23 20 42 43 42s43 -19 43 -42c0 -6 -2 -12 -4 -17zM43 149h426v-42h-426v42z',
      rotate_90_degrees_ccw:
        'M413 370c75 -75 75 -196 0 -271c-37 -38 -87 -56 -136 -56c-32 0 -63 8 -92 24l32 31c19 -9 39 -13 60 -13c38 0 77 15 106 44c58 58 58 153 0 211c-29 29 -68 44 -106 44v-69l-90 90l90 91v-69c49 0 99 -19 136 -57zM79 237l78 -78l78 78l-78 78zM157 375l138 -138l-138 -138l-139 138z',
      rotate_left:
        'M277 425c84 -10 150 -82 150 -169s-66 -159 -150 -169v43c61 10 107 63 107 126s-46 116 -107 126v-83l-97 95l97 97v-66zM151 121l31 31c16 -12 34 -19 53 -22v-43c-30 4 -59 15 -84 34zM130 235c3 -19 10 -37 21 -53l-30 -30c-19 25 -30 53 -34 83h43zM152 330c-11 -16 -19 -34 -22 -53h-43c4 30 16 58 35 83z',
      rotate_right:
        'M360 182c12 16 19 34 22 53h43c-4 -30 -15 -58 -34 -83zM277 130c19 3 37 10 53 22l31 -31c-25 -19 -54 -30 -84 -34v43zM425 277h-43c-3 19 -10 37 -22 53l31 30c19 -25 30 -53 34 -83zM332 394l-97 -95v83c-61 -10 -107 -63 -107 -126s46 -116 107 -126v-43c-84 10 -150 82 -150 169s66 159 150 169v66z',
      rounded_corner:
        'M448 341v-106h-43v106c0 35 -29 64 -64 64h-106v43h106c59 0 107 -48 107 -107zM64 64v43h43v-43h-43zM149 64v43h43v-43h-43zM235 64v43h42v-43h-42zM149 405v43h43v-43h-43zM64 405v43h43v-43h-43zM64 320v43h43v-43h-43zM64 149v43h43v-43h-43zM64 235v42h43v-42h-43zM405 149v43h43v-43h-43zM405 107h43v-43h-43v43z',
      router:
        'M320 128v43h-43v-43h43zM245 128v43h-42v-43h42zM171 128v43h-43v-43h43zM405 235c23 0 43 -20 43 -43v-85c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v85c0 23 20 43 43 43h213v85h43v-85h42zM412 369l-17 -17c-15 15 -35 21 -54 21s-38 -6 -53 -21l-17 17c19 19 44 30 70 30s52 -11 71 -30zM431 386c-26 23 -58 36 -90 36s-63 -13 -89 -36l-17 17c30 30 68 45 106 45s77 -15 107 -45z',
      rowing:
        'M448 64l-64 -64l-64 64v32l-151 151c-7 -1 -14 -1 -20 -1v46c35 -1 77 18 100 43l30 33c7.60688 7.60688 20.1539 16 35 16h1c26 0 48 -22 48 -48v-123c0 -18 -8 -34 -20 -46l-76 76v49c-13 -11 -31 -22 -49 -30l134 -134h32zM320 491c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM181 203l54 -54h-43l-75 -74l-32 32z',
      rss_feed:
        'M85 297c117 0 212 -95 212 -212h-61c0 83 -68 151 -151 151v61zM85 417c183 0 332 -149 332 -332h-60c0 150 -122 272 -272 272v60zM85 132c0 26 21 46 47 46s46 -20 46 -46s-20 -47 -46 -47s-47 21 -47 47z',
      rv_hookup:
        'M363 469l64 -64l-64 -64v43h-171v43h171v42zM384 213v64h-85v-64h85zM235 85c12 0 21 10 21 22s-9 21 -21 21s-22 -9 -22 -21s10 -22 22 -22zM427 149h42v-42h-170c0 -35 -29 -64 -64 -64s-64 29 -64 64h-43c-23 0 -43 19 -43 42v64h150v64h-86v-42l-64 64l64 64v-43h235c23 0 43 -20 43 -43v-128z',
      satellite:
        'M107 128h298l-96 128l-74 -96l-54 64zM107 256c83 0 149 67 149 150h-43c0 -59 -47 -107 -106 -107v-43zM107 406v-65c35 0 64 30 64 65h-64zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298z',
      save: 'M320 320v85h-213v-85h213zM256 107c35 0 64 29 64 64s-29 64 -64 64s-64 -29 -64 -64s29 -64 64 -64zM363 448l85 -85v-256c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h256z',
      scanner:
        'M405 149v43h-213v-43h213zM149 149v43h-42v-43h42zM422 284c15 -4 26 -22 26 -39v-117c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v85c0 23 20 43 43 43h268l-300 109l15 40z',
      schedule:
        'M267 363v-112l96 -57l-16 -27l-112 68v128h32zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      school: 'M256 448l235 -128v-171h-43v148l-192 -105l-235 128zM107 231l149 -82l149 82v-86l-149 -81l-149 81v86z',
      screen_lock_landscape:
        'M230 299v-22h52v22c0 14 -12 25 -26 25s-26 -11 -26 -25zM213 171c-12 0 -21 9 -21 21v64c0 12 9 21 21 21v22c0 23 19 42 43 42c23 0 43 -18 43 -42v-22c12 0 21 -9 21 -21v-64c0 -12 -9 -21 -21 -21h-86zM405 149v214h-298v-214h298zM448 405c23 0 43 -19 43 -42v-214c0 -23 -20 -42 -43 -42h-384c-23 0 -43 19 -43 42v214c0 23 20 42 43 42h384z',
      screen_lock_portrait:
        'M363 107v298h-214v-298h214zM363 491c23 0 42 -20 42 -43v-384c0 -23 -19 -43 -42 -43h-214c-23 0 -42 20 -42 43v384c0 23 19 43 42 43h214zM230 299v-22h52v22c0 14 -12 25 -26 25s-26 -11 -26 -25zM213 171c-12 0 -21 9 -21 21v64c0 12 9 21 21 21v22c0 23 19 42 43 42c23 0 43 -18 43 -42v-22c12 0 21 -9 21 -21v-64c0 -12 -9 -21 -21 -21h-86z',
      screen_lock_rotation:
        'M358 459v-11h73v11c0 20 -16 36 -36 36s-37 -16 -37 -36zM341 320c-12 0 -21 9 -21 21v86c0 12 9 21 21 21v11c0 29 25 53 54 53s53 -24 53 -53v-11c12 0 21 -9 21 -21v-86c0 -12 -9 -21 -21 -21h-107zM181 75l28 28l81 -81l-14 -1c-134 0 -244 104 -255 235h32c8 -80 58 -148 128 -181zM496 240c13 -12 13 -33 0 -46l-136 -135c-12 -13 -32 -13 -45 0l-256 256c-13 12 -13 32 0 45l135 136c12 13 33 13 46 0l52 -52l-30 -30l-45 44l-121 -120l242 -242l120 121l-47 47l30 30z',
      screen_rotation:
        'M160 54l29 28l81 -81l-14 -1c-134 0 -244 104 -255 235h32c8 -80 57 -148 127 -181zM316 60l136 136l-256 256l-136 -136zM218 475l257 -257c13 -12 13 -32 0 -45l-136 -136c-12 -13 -32 -13 -45 0l-257 257c-13 12 -13 32 0 45l136 136c12 13 32 13 45 0zM352 458l-29 -28l-81 81l14 1c134 0 244 -104 255 -235h-32c-8 80 -57 148 -127 181z',
      screen_share:
        'M277 203l86 80l-86 80v-46c-83 -12 -116 -68 -128 -125c30 40 69 58 128 58v-47zM427 128h85v-43h-512v43h85c-24 0 -42 20 -42 43v213c0 24 18 43 42 43h342c23 0 42 -19 42 -43v-213c0 -23 -19 -43 -42 -43z',
      sd_card:
        'M384 341v86h-43v-86h43zM320 341v86h-43v-86h43zM256 341v86h-43v-86h43zM384 469c23 0 43 -19 43 -42v-342c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42l1 256l127 128h171z',
      sd_storage:
        'M384 341v86h-43v-86h43zM320 341v86h-43v-86h43zM256 341v86h-43v-86h43zM384 469c23 0 43 -19 43 -42v-342c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42l1 256l127 128h171z',
      search:
        'M203 213c53 0 96 43 96 96s-43 96 -96 96s-96 -43 -96 -96s43 -96 96 -96zM331 213l106 -106l-32 -32l-106 106v17l-6 6c-24 -21 -56 -33 -90 -33c-77 0 -139 61 -139 138s62 139 139 139s138 -62 138 -139c0 -34 -12 -66 -33 -90l6 -6h17z',
      security:
        'M256 491l192 -86v-128c0 -118 -82 -229 -192 -256c-110 27 -192 138 -192 256v128zM256 256v-191c79 25 138 103 149 191h-149zM256 256v188l-149 -66v-122h149z',
      select_all:
        'M192 320v-128h128v128h-128zM149 149v214h214v-214h-214zM320 405v43h43v-43h-43zM320 64v43h43v-43h-43zM405 149v43h43v-43h-43zM405 320v43h43v-43h-43zM405 64v43h43c0 -23 -20 -43 -43 -43zM405 235v42h43v-42h-43zM235 64v43h42v-43h-42zM192 448v-43h-43v43h43zM64 149v43h43v-43h-43zM107 64c-23 0 -43 20 -43 43h43v-43zM405 448c23 0 43 -20 43 -43h-43v43zM277 448v-43h-42v43h42zM64 320v43h43v-43h-43zM149 64v43h43v-43h-43zM64 235v42h43v-42h-43zM64 405c0 23 20 43 43 43v-43h-43z',
      send: 'M43 64v149l320 43l-320 43v149l448 -192z',
      sentiment_dissatisfied:
        'M256 213c50 0 92 -30 109 -74h-35c-15 25 -42 42 -74 42s-59 -17 -74 -42h-35c17 44 59 74 109 74zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM149 309c0 18 14 32 32 32s32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32zM299 309c0 18 14 32 32 32s32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32z',
      sentiment_neutral:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM149 309c0 18 14 32 32 32s32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32zM299 309c0 18 14 32 32 32s32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32zM192 213h128v-32h-128v32z',
      sentiment_satisfied:
        'M256 171c32 0 59 17 74 42h35c-17 -44 -59 -74 -109 -74s-92 30 -109 74h35c15 -25 42 -42 74 -42zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM149 309c0 18 14 32 32 32s32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32zM299 309c0 18 14 32 32 32s32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32z',
      sentiment_very_dissatisfied:
        'M256 213c50 0 92 -30 109 -74h-218c17 44 59 74 109 74zM167 256l-23 23l23 22l-23 23l23 22l22 -22l23 22l23 -22l-23 -23l23 -22l-23 -23l-23 23zM345 346l23 -22l-23 -23l23 -22l-23 -23l-22 23l-23 -23l-23 23l23 22l-23 23l23 22l23 -22zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      sentiment_very_satisfied:
        'M256 139c-50 0 -92 30 -109 74h218c-17 -44 -59 -74 -109 -74zM189 300l-22 -23l-23 23l45 45l46 -45l-23 -23zM277 300l46 45l45 -45l-23 -23l-22 23l-23 -23zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      // settings:
      // 	'M256 181c41 0 75 34 75 75s-34 75 -75 75s-75 -34 -75 -75s34 -75 75 -75zM415 235l45 -35c4 -3 5 -9 2 -14l-43 -74c-3 -5 -8 -6 -13 -4l-53 21c-11 -8 -23 -16 -36 -21l-8 -56c-1 -5 -5 -9 -10 -9h-86c-5 0 -9 4 -10 9l-8 56c-13 5 -25 12 -36 21l-53 -21c-5 -2 -10 -1 -13 4l-43 74c-3 5 -2 11 2 14l45 35c-1 7 -1 14 -1 21s0 14 1 21l-45 35c-4 3 -5 9 -2 14l43 74c3 5 8 6 13 4l53 -21c11 8 23 16 36 21l8 56c1 5 5 9 10 9h86c5 0 9 -4 10 -9l8 -56c13 -5 25 -12 36 -21l53 21c5 2 10 1 13 -4l43 -74c3 -5 2 -11 -2 -14l-45 -35c1 -7 1 -14 1 -21s0 -14 -1 -21z',
      settings_applications:
        'M368 256c0 5 0 10 -1 15l32 24c3 2 3 7 1 10l-30 52c-2 3 -6 4 -9 3l-37 -15c-8 6 -16 11 -25 15l-6 39c-1 3 -3 6 -7 6h-60c-4 0 -6 -2 -7 -6l-6 -40c-9 -4 -17 -8 -25 -14l-37 15c-3 1 -7 -1 -9 -4l-30 -51c-2 -3 -2 -8 1 -10l32 -24c-1 -5 -1 -10 -1 -15s0 -10 1 -15l-32 -24c-3 -2 -3 -7 -1 -10l30 -52c2 -3 6 -4 9 -3l37 15c8 -6 16 -11 25 -15l6 -39c1 -3 3 -6 7 -6h60c4 0 6 2 7 6l6 40c9 4 17 8 25 14l37 -15c3 -1 7 1 9 4l30 51c2 3 2 8 -1 10l-32 24c1 5 1 10 1 15zM405 448c24 0 43 -20 43 -43v-298c0 -23 -19 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h298zM256 299c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43z',
      settings_backup_restore:
        'M256 448c106 0 192 -86 192 -192s-86 -192 -192 -192c-44 0 -85 15 -117 40l30 30c25 -17 55 -27 87 -27c83 0 149 66 149 149s-66 149 -149 149s-149 -66 -149 -149h64l-86 -85l-85 85h64c0 106 86 192 192 192zM299 256c0 -23 -20 -43 -43 -43s-43 20 -43 43s20 43 43 43s43 -20 43 -43z',
      settings_bluetooth:
        'M317 207l-40 40v-80zM277 430v-80l40 40zM378 390l-92 -91l92 -92l-122 -122h-21v162l-98 -98l-30 30l119 120l-119 119l30 30l98 -98v162h21zM320 0v43h43v-43h-43zM149 0v43h43v-43h-43zM235 0v43h42v-43h-42z',
      settings_brightness:
        'M256 320v-128c35 0 64 29 64 64s-29 64 -64 64zM171 171v53l-32 32l32 32v53h53l32 32l32 -32h53v-53l32 -32l-32 -32v-53h-53l-32 -32l-32 32h-53zM448 106v300h-384v-300h384zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384z',
      settings_cell:
        'M341 171v256h-170v-256h170zM341 512c23 0 43 -20 43 -43v-341c0 -23 -20 -43 -43 -43h-170c-23 0 -43 20 -43 43v341c0 23 20 43 43 43h170zM320 0v43h43v-43h-43zM235 0v43h42v-43h-42zM149 0v43h43v-43h-43z',
      settings_ethernet:
        'M379 395l116 -139l-116 -139l-33 27l93 112l-93 112zM235 235v42h42v-42h-42zM363 277v-42h-43v42h43zM149 235v42h43v-42h-43zM166 368l-93 -112l93 -112l-33 -27l-116 139l116 139z',
      settings_input_antenna:
        'M256 491c129 0 235 -106 235 -235h-43c0 106 -86 192 -192 192s-192 -86 -192 -192h-43c0 129 106 235 235 235zM277 207v-70l73 -73l-30 -30l-64 64l-64 -64l-30 30l73 73v70c-19 8 -32 27 -32 49c0 29 24 53 53 53s53 -24 53 -53c0 -22 -13 -41 -32 -49zM256 405c83 0 149 -66 149 -149h-42c0 59 -48 107 -107 107s-107 -48 -107 -107h-42c0 83 66 149 149 149z',
      settings_input_component:
        'M363 171v42h128v-42c0 -28 -18 -51 -43 -60v-90h-43v90c-25 9 -42 32 -42 60zM277 469v-85h43v-128h-128v128h43v85c0 12 9 22 21 22s21 -10 21 -22zM448 384h43v-128h-128v128h42v85c0 12 10 22 22 22s21 -10 21 -22v-85zM21 171v42h128v-42c0 -28 -17 -51 -42 -60v-90h-43v90c-25 9 -43 32 -43 60zM192 171v42h128v-42c0 -28 -18 -51 -43 -60v-90h-42v90c-25 9 -43 32 -43 60zM107 469v-85h42v-128h-128v128h43v85c0 12 9 22 21 22s22 -10 22 -22z',
      settings_input_composite:
        'M363 171v42h128v-42c0 -28 -18 -51 -43 -60v-90h-43v90c-25 9 -42 32 -42 60zM277 469v-85h43v-128h-128v128h43v85c0 12 9 22 21 22s21 -10 21 -22zM448 384h43v-128h-128v128h42v85c0 12 10 22 22 22s21 -10 21 -22v-85zM21 171v42h128v-42c0 -28 -17 -51 -42 -60v-90h-43v90c-25 9 -43 32 -43 60zM192 171v42h128v-42c0 -28 -18 -51 -43 -60v-90h-42v90c-25 9 -43 32 -43 60zM107 469v-85h42v-128h-128v128h43v85c0 12 9 22 21 22s22 -10 22 -22z',
      settings_input_hdmi:
        'M171 427v-64h42v42h22v-42h42v42h22v-42h42v64h-170zM384 363h21v-128l-64 -128v-64h-170v64l-64 128v128h21v64c0 23 20 42 43 42h170c23 0 43 -19 43 -42v-64z',
      settings_input_svideo:
        'M331 192c18 0 32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32s14 32 32 32zM373 299c18 0 32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32s14 32 32 32zM256 64c106 0 192 86 192 192s-86 192 -192 192s-192 -86 -192 -192s86 -192 192 -192zM256 491c129 0 235 -106 235 -235s-106 -235 -235 -235s-235 106 -235 235s106 235 235 235zM181 192c18 0 32 -14 32 -32s-14 -32 -32 -32s-32 14 -32 32s14 32 32 32zM320 373c0 -18 -14 -32 -32 -32h-64c-18 0 -32 14 -32 32s14 32 32 32h64c18 0 32 -14 32 -32zM171 267c0 -18 -14 -32 -32 -32s-32 14 -32 32s14 32 32 32s32 -14 32 -32z',
      settings_overscan:
        'M448 106v300h-384v-300h384zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384zM299 171l-43 -54l-43 54h86zM128 299v-86l-53 43zM384 299l53 -43l-53 -43v86zM256 395l43 -54h-86z',
      settings_phone:
        'M405 320h43v-43h-43v43zM427 181c12 0 21 -9 21 -21v-75c0 -12 -9 -21 -21 -21c-200 0 -363 163 -363 363c0 12 9 21 21 21h75c12 0 21 -9 21 -21c0 -27 4 -52 12 -76c2 -7 1 -16 -5 -22l-47 -47c31 -60 81 -110 141 -141l47 47c6 6 15 7 22 5c24 -8 49 -12 76 -12zM363 320v-43h-43v43h43zM277 320v-43h-42v43h42z',
      settings_power:
        'M320 0v43h43v-43h-43zM353 417c44 -31 74 -82 74 -140c0 -94 -77 -170 -171 -170s-171 76 -171 170c0 58 30 109 74 140l30 -30c-37 -23 -61 -64 -61 -110c0 -71 57 -128 128 -128s128 57 128 128c0 46 -25 87 -62 109zM277 469v-213h-42v213h42zM235 0v43h42v-43h-42zM149 0v43h43v-43h-43z',
      settings_remote:
        'M256 512c65 0 124 -26 166 -69l-30 -30c-35 35 -83 56 -136 56s-101 -21 -136 -56l-30 30c42 42 101 69 166 69zM150 383c27 27 65 44 106 44s79 -17 106 -44l-30 -30c-19 19 -47 31 -76 31s-57 -12 -76 -31zM256 192c23 0 43 20 43 43s-20 42 -43 42s-43 -19 -43 -42s20 -43 43 -43zM320 320c12 0 21 -9 21 -21v-256c0 -12 -9 -22 -21 -22h-128c-12 0 -21 10 -21 22v256c0 12 9 21 21 21h128z',
      settings_system_daydream:
        'M448 106v300h-384v-300h384zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384zM192 171c-35 0 -64 29 -64 64c0 33 25 60 57 63h4c12 25 37 43 67 43c38 0 69 -28 74 -64h1c29 0 53 -24 53 -53s-24 -53 -53 -53h-139z',
      settings_voice:
        'M405 299c0 -73 -58 -134 -128 -144v-70h-42v70c-70 10 -128 71 -128 144h36c0 -64 54 -109 113 -109s113 45 113 109h36zM320 0v43h43v-43h-43zM235 0v43h42v-43h-42zM256 235c-35 0 -64 29 -64 64v128c0 35 29 64 64 64s64 -29 64 -64v-128c0 -35 -29 -64 -64 -64zM149 0v43h43v-43h-43z',
      share:
        'M384 169c34 0 62 -28 62 -62s-28 -63 -62 -63s-62 29 -62 63c0 5 0 10 1 14l-151 88c-12 -11 -27 -17 -44 -17c-35 0 -64 29 -64 64s29 64 64 64c17 0 32 -6 44 -17l150 87c-1 5 -2 10 -2 15c0 35 29 64 64 64s64 -29 64 -64s-29 -64 -64 -64c-17 0 -32 7 -44 18l-150 -88c1 -5 2 -10 2 -15s-1 -10 -2 -15l152 -88c11 10 26 16 42 16z',
      shop: 'M192 128l160 107l-160 85v-192zM213 427v-43h86v43h-86zM341 384h128v-277c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v277h128v43c0 24 18 42 42 42h86c24 0 42 -18 42 -42v-43z',
      shop_two:
        'M256 192l117 85l-117 64v-149zM256 448v-43h85v43h-85zM384 405h107v-234c0 -24 -19 -43 -43 -43h-299c-24 0 -42 19 -42 43v234h106v43c0 24 19 43 43 43h85c24 0 43 -19 43 -43v-43zM64 320v-235h341c0 -24 -18 -42 -42 -42h-299c-24 0 -43 18 -43 42v235h43z',
      shopping_basket:
        'M256 149c23 0 43 20 43 43s-20 43 -43 43s-43 -20 -43 -43s20 -43 43 -43zM192 320h128l-64 94zM367 320h102c12 0 22 -9 22 -21c-17.3126 -69.0207 -36.8524 -135.814 -55 -204c-5 -18 -21 -31 -41 -31h-278c-20 0 -36 13 -41 31l-54 198c-1 2 -1 4 -1 6c0 12 10 21 22 21h102l93 140c4 6 11 9 18 9s14 -3 18 -9z',
      shopping_cart:
        'M363 128c23 0 42 -20 42 -43s-19 -42 -42 -42s-43 19 -43 42s20 43 43 43zM21 469h70l20 -42h316c12 0 21 -10 21 -22c0 -4 -1 -7 -3 -10l-76 -138c-7 -13 -21 -22 -37 -22h-159l-19 -35l-1 -3c0 -3 2 -5 5 -5h247v-43h-256c-23 0 -42 20 -42 43c0 7 2 14 5 20l29 53l-77 162h-43v42zM149 128c23 0 43 -20 43 -43s-20 -42 -43 -42s-42 19 -42 42s19 43 42 43z',
      short_text: 'M85 235h214v-43h-214v43zM85 320h342v-43h-342v43z',
      show_chart: 'M75 118l-32 32l160 160l85 -86l151 170l30 -30l-181 -204l-85 86z',
      shuffle:
        'M316 226l67 -67l44 44v-118h-118l44 44l-67 67zM309 427h118v-118l-44 44l-268 -268l-30 30l268 268zM226 316l-30 -30l-111 111l30 30z',
      signal_cellular_4_bar: 'M43 43l426 426v-426h-426z',
      signal_cellular_connected_no_internet_4_bar:
        'M43 43l426 426v-128h-85v-298h-341zM427 43v42h42v-42h-42zM427 128v171h42v-171h-42z',
      signal_cellular_no_sim:
        'M78 429l373 -372l-28 -28l-40 41c-6 -3 -13 -6 -20 -6h-214c-23 0 -42 20 -42 43v239l-56 56zM405 405v-249l-242 242l50 50h150c23 0 42 -20 42 -43z',
      signal_cellular_null: 'M469 469v-426h-426zM427 366l-281 -281h281v281z',
      signal_cellular_off: 'M102 416l367 -368l-27 -27l-42 43h-379l189 189l-135 136zM448 491v-367l-183 183z',
      signal_wifi_4_bar: 'M256 54l-248 309c10 7 105 85 248 85s238 -78 248 -85z',
      signal_wifi_4_bar_lock:
        'M331 203v-56l-75 -94l-247 310c9 6 104 85 247 85s238 -79 247 -85l-44 -56c-6 2 -13 2 -22 2c-60 0 -106 -46 -106 -106zM469 171v32c0 17 -15 32 -32 32s-32 -15 -32 -32v-32h64zM491 171c11 0 21 -11 21 -22v-85c0 -11 -10 -21 -21 -21h-107c-11 0 -21 10 -21 21v85c0 11 10 22 21 22v32c0 30 23 53 53 53s54 -23 54 -53v-32z',
      signal_wifi_off:
        'M70 481c122.302 -122.698 245.474 -244.526 367 -368l-27 -27l-71 71l-83 -103l-248 309c5 4 32 26 78 47l-43 44zM504 363l-116 -145l-221 220c27 6 57 10 89 10c143 0 238 -78 248 -85z',
      sim_card:
        'M363 192v85h-43v-85h43zM277 235v42h-42v-42h42zM277 107v85h-42v-85h42zM192 192v85h-43v-85h43zM363 107v42h-43v-42h43zM192 107v42h-43v-42h43zM426 427l1 -342c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42v256l128 128h171c23 0 42 -19 42 -42z',
      sim_card_alert:
        'M277 235v106h-42v-106h42zM277 149v43h-42v-43h42zM384 469c23 0 43 -19 43 -42v-342c0 -23 -20 -42 -43 -42h-256c-23 0 -43 19 -43 42l1 256l127 128h171z',
      skip_next: 'M341 384h43v-256h-43v256zM128 128v256l181 -128z',
      skip_previous: 'M203 256l181 128v-256zM128 384h43v-256h-43v256z',
      slideshow:
        'M405 107v298h-298v-298h298zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h298zM213 341l107 -85l-107 -85v170z',
      slow_motion_video:
        'M469 256c0 -110 -84 -201 -191 -212v43c84 11 149 83 149 169s-65 158 -149 169v43c107 -11 191 -102 191 -212zM121 91l30 30c24 -18 53 -30 84 -34v-43c-43 4 -82 21 -114 47zM87 235c4 -31 16 -60 34 -83l-30 -31c-26 32 -43 71 -47 114h43zM121 361c-18 -24 -30 -53 -34 -84h-43c4 43 21 82 47 114zM235 425c-31 -4 -60 -16 -84 -34l-30 30c32 26 71 43 114 47v-43zM278 303l63 -47c-42.8195 -31.8471 -85.479 -63.8543 -128 -96z',
      smartphone:
        'M363 107v298h-214v-298h214zM363 490c23 0 42 -19 42 -42v-384c0 -23 -19 -43 -42 -43h-214c-23 0 -42 20 -42 43v384c0 23 19 43 42 43z',
      smoke_free:
        'M363 172l-63 63h63v-63zM309 326c-39 0 -71 33 -71 72s32 71 71 71v-32c-22 0 -39 -15 -39 -37s17 -43 39 -43h33c40 0 74 -29 74 -67v-34h-32v27c0 28 -20 43 -42 43h-33zM402 408c40 -19 67 -60 67 -108v-44h-32v44c0 48 -37 87 -85 87v32c22 0 39 18 39 40h32c0 -20 -8 -38 -21 -51zM384 235h32v-64h-32v64zM437 235h32v-64h-32v64zM43 384l26 27l363 -363l-27 -27l-149 150h-213v64h149z',
      smoking_rooms:
        'M342 294c40 0 74 -28 74 -67v-35h-32v28c0 28 -20 43 -42 43h-33c-39 0 -71 33 -71 72s32 71 71 71v-32c-22 0 -39 -15 -39 -37s17 -43 39 -43h33zM402 347c40 -19 67 -60 67 -107v-48h-32v48c0 48 -37 86 -85 86v32c22 0 39 18 39 40s-17 39 -39 39v32c39 0 71 -32 71 -71c0 -20 -8 -38 -21 -51zM384 171h32v-64h-32v64zM437 171h32v-64h-32v64zM43 171h320v-64h-320v64z',
      sms: 'M363 277v43h-43v-43h43zM277 277v43h-42v-43h42zM192 277v43h-43v-43h43zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      sms_failed:
        'M277 299v85h-42v-85h42zM277 213v43h-42v-43h42zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      snooze:
        'M192 277v43h128v-38l-77 -90h77v-43h-128v39l77 89h-77zM256 85c83 0 149 67 149 150s-66 149 -149 149s-149 -66 -149 -149s66 -150 149 -150zM256 427c106 0 192 -86 192 -192s-86 -192 -192 -192s-192 86 -192 192s86 192 192 192zM469 390l-27 -33l-98 83l27 32zM168 440l-98 -82l-27 32l98 82z',
      sort: 'M64 235v42h256v-42h-256zM64 384h384v-43h-384v43zM64 128v43h128v-43h-128z',
      sort_by_alpha:
        'M336 168h130v-34h-182v27l126 183h-125v34h177v-27zM106 221h83l-42 111zM130 378h35l96 -244h-39l-20 52h-109l-20 -52h-39zM219 99h99l-50 -50zM319 413h-101l50 50z',
      spa: 'M330 307c-27 -15 -52 -34 -74 -57c-22 23 -47 42 -74 57c5 59 29 116 75 162c45 -45 69 -102 73 -162zM43 299c95.1702 0 171.746 -54.2229 213 -117c41.2966 62.8426 117.856 117 213 117c0 -113 -71 -209 -171 -245c-14 -5 -27 -8 -42 -11c-15 2 -29 6 -42 11c-100 36 -171 132 -171 245z',
      space_bar: 'M384 320h43v-128h-342v128h43v-85h256v85z',
      speaker:
        'M256 256c35 0 64 -29 64 -64s-29 -64 -64 -64s-64 29 -64 64s29 64 64 64zM256 85c59 0 107 48 107 107s-48 107 -107 107s-107 -48 -107 -107s48 -107 107 -107zM256 427c-24 0 -43 -20 -43 -43s19 -43 43 -43c23 0 43 20 43 43s-20 43 -43 43zM363 469c23 0 42 -19 42 -42v-342c0 -23 -19 -42 -42 -42h-214c-23 0 -42 19 -42 42v342c0 23 19 42 42 42h214z',
      speaker_group:
        'M128 405v-341h213v-43h-213c-24 0 -43 20 -43 43v341h43zM245 245c0 29 25 54 54 54s53 -25 53 -54s-24 -53 -53 -53s-54 24 -54 53zM299 160c47 0 85 38 85 85s-38 86 -85 86s-86 -39 -86 -86s39 -85 86 -85zM299 448c-23 0 -43 -19 -43 -43s20 -42 43 -42s42 18 42 42s-19 43 -42 43zM388 491c21 0 39 -18 39 -39v-307c0 -21 -18 -38 -39 -38h-179c-21 0 -38 17 -38 38v307c0 21 17 39 38 39h179z',
      speaker_notes:
        'M384 341v43h-171v-43h171zM384 277v43h-171v-43h171zM320 213v43h-107v-43h107zM171 341v43h-43v-43h43zM171 277v43h-43v-43h43zM171 213v43h-43v-43h43zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      speaker_notes_off:
        'M427 469c23 0 42 -19 42 -42v-256c0 -23 -18 -42 -41 -43l-149 149h105v43h-148l-21 21h169v43h-171v-41l-126 126h340zM128 277h43l-43 43v-43zM171 213v43h-43v-43h43zM27 475l442 -442l-27 -27l-122 122h-192l-85 -85v362l-43 43z',
      speaker_phone:
        'M320 85v171h-128v-171h128zM317 298c13 0 24 -11 24 -24v-207c0 -13 -11 -24 -24 -24h-122c-13 0 -24 11 -24 24v207c0 13 11 25 24 25zM256 491c64 0 123 -27 165 -69l-30 -30c-35 35 -82 56 -135 56s-100 -21 -135 -56l-30 30c42 42 101 69 165 69zM149 361c27 27 65 44 107 44s80 -17 107 -44l-31 -30c-19 19 -46 31 -76 31s-57 -12 -76 -31z',
      spellcheck:
        'M461 265l30 -30l-203 -203l-108 109l30 30l78 -79zM137 277h88l-44 118zM266 171l-25 64h-120l-24 -64h-45l109 277h40l109 -277h-44z',
      star: 'M256 144l-132 -80l35 150l-116 101l153 13l60 141l60 -141l153 -13l-116 -101l35 -150z',
      star_border:
        'M256 183l80 -48l-21 91l71 62l-94 8l-36 86l-36 -86l-94 -8l71 -62l-21 -91zM469 315l-116 -101l35 -150l-132 80l-132 -80l35 150l-116 101l153 13l60 141l60 -141z',
      star_half:
        'M256 183l80 -48l-21 91l71 62l-94 8l-36 86v-199zM469 315l-116 -101l35 -150l-132 80l-132 -80l35 150l-116 101l153 13l60 141l60 -141z',
      stars:
        'M346 128l-24 103l80 69l-105 9l-41 96l-41 -97l-105 -8l80 -69l-24 -103l90 54zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      stay_current_landscape:
        'M405 363h-298v-214h298v214zM22 363c0 23 19 42 42 42h384c23 0 43 -19 43 -42v-214c0 -23 -20 -42 -43 -42h-384c-23 0 -43 19 -43 42z',
      stay_current_portrait:
        'M363 107v298h-214v-298h214zM363 490c23 0 42 -19 42 -42v-384c0 -23 -19 -43 -42 -43h-214c-23 0 -42 20 -42 43v384c0 23 19 43 42 43z',
      stay_primary_landscape:
        'M405 363h-298v-214h298v214zM22 363c0 23 19 42 42 42h384c23 0 43 -19 43 -42v-214c0 -23 -20 -42 -43 -42h-384c-23 0 -43 19 -43 42z',
      stay_primary_portrait:
        'M363 107v298h-214v-298h214zM363 490c23 0 42 -19 42 -42v-384c0 -23 -19 -43 -42 -43h-214c-23 0 -42 20 -42 43v384c0 23 19 43 42 43z',
      stop: 'M128 384h256v-256h-256v256z',
      stop_screen_share:
        'M149 192c20 28 45 44 78 52l-34 34c-25 -24 -37 -54 -44 -86zM51 475l421 -421l-27 -27l-58 58h-387v43h85c-24 0 -42 19 -42 42v214c0 13 5 23 14 31l-33 33zM469 170c0 -16 -9 -30 -22 -37l-118 118l34 32l-86 79v-45c-4 -1 -7 -1 -11 -2l-112 111h273c23 0 42 -18 42 -42v-214zM453 128h59v-43h-17z',
      storage:
        'M85 277v-42h43v42h-43zM43 213v86h426v-86h-426zM128 363v42h-43v-42h43zM43 427h426v-86h-426v86zM85 149v-42h43v42h-43zM43 85v86h426v-86h-426z',
      store:
        'M256 128v85h-128v-85h128zM448 213h-21v-128h-43v128h-85v-128h-214v128h-21v43l21 107h342l21 -107v-43zM427 427v-43h-342v43h342z',
      store_mall_directory:
        'M256 128v85h-128v-85h128zM448 213h-21v-128h-43v128h-85v-128h-214v128h-21v43l21 107h342l21 -107v-43zM427 427v-43h-342v43h342z',
      straighten:
        'M448 171v170h-43v-85h-42v85h-43v-85h-43v85h-42v-85h-43v85h-43v-85h-42v85h-43v-170h384zM448 384c23 0 43 -20 43 -43v-170c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v170c0 23 20 43 43 43h384z',
      streetview:
        'M245 384c0 -38 16 -73 41 -98l-209 -209c-8 8 -13 18 -13 30v298c0 23 20 43 43 43h154c-10 -19 -16 -41 -16 -64zM277 384c0 59 48 107 107 107s107 -48 107 -107s-48 -107 -107 -107s-107 48 -107 107zM268 206c32 24 73 39 116 39c22 0 44 -4 64 -11v-127c0 -23 -20 -43 -43 -43h-149v117c0 10 5 19 12 25z',
      strikethrough_s:
        'M200 232c0 -38.1216 24.1545 -54 62 -54c26.1564 0 49 10.6702 49 36c0 23.9161 -12.6848 29.3424 -30 38c-3 1 -8 3 -12 4h-205v43h384v-43h-83c1 -2 3 -5 4 -7c4 -10 7 -22 7 -35c0 -46.2545 -30.1882 -69.4824 -67 -80c-14 -4 -29 -6 -46 -6c-10 0 -21 1 -31 3c-21.9156 4.38312 -40.6035 10.4527 -56 22c-22.8363 17.1272 -39 39.9131 -39 79h63zM311 352c0 30.7771 -19.602 45 -51 45c-22.5729 0 -39.6285 -7.25692 -47 -22c-2 -4 -3 -9 -3 -14c0 -10 6 -19 16 -26c8 -5 16 -10 30 -15h-98c-1 2 -3 3 -4 5c-6 10 -8 22 -8 36c0 28.7417 14.9303 49.3443 32 63c20.5411 14.3788 47.8126 24 83 24c35.0657 0 64.1326 -10.0193 83 -27c17.5603 -15.8042 31 -37.9468 31 -69h-64z',
      style:
        'M125 91v135l74 -178h-31c-23 0 -43 20 -43 43zM168 325c12 0 21 10 21 22s-9 21 -21 21s-21 -9 -21 -21s9 -22 21 -22zM470 172c9 -22 -1 -47 -23 -56l-157 -65c-5 -2 -11 -3 -17 -3c-17 0 -32 10 -39 26l-106 256c-2 6 -3 11 -3 17c0 16 10 31 26 38l158 65c6 2 11 3 17 3c16 0 31 -10 38 -26zM54 93c-22 9 -32 33 -23 55l52 125v-192z',
      subdirectory_arrow_left: 'M235 320l30 -30l-77 -77h196v214h43v-256h-239l77 -77l-30 -30l-128 128z',
      subdirectory_arrow_right: 'M405 192l-128 -128l-30 30l77 77h-239v256h43v-214h196l-77 77l30 30z',
      subject: 'M85 405h342v-42h-342v42zM85 192v43h342v-43h-342zM427 320v-43h-342v43h342zM299 149v-42h-214v42h214z',
      subscriptions:
        'M341 171l-128 69v-139zM469 256v-171c0 -23 -19 -42 -42 -42h-342c-23 0 -42 19 -42 42v171c0 23 19 43 42 43h342c23 0 42 -20 42 -43zM384 469v-42h-256v42h256zM427 341h-342v43h342v-43z',
      subtitles:
        'M427 213v43h-214v-43h214zM427 128v43h-86v-43h86zM299 128v43h-214v-43h214zM85 256v-43h86v43h-86zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342z',
      subway:
        'M384 173v147c0 56 -57 64 -128 64c-64 0 -128 -8 -128 -64v-147c0 -31 25 -56 56 -56l-24 -24v-8h36l32 32h60l32 -32h32v8l-24 24c31 0 56 25 56 56zM380 452c57 -22 89 -69 89 -129v-280h-426v280c0 60 32 107 89 129c38 15 84 17 124 17s86 -2 124 -17zM150 320h213v-107h-213v107zM160 171c0 12 9 21 21 21s22 -9 22 -21s-10 -22 -22 -22s-21 10 -21 22zM309 171c0 12 10 21 22 21s21 -9 21 -21s-9 -22 -21 -22s-22 10 -22 22z',
      supervisor_account:
        'M192 235c14 0 32 -2 51 -6c-44 -24 -51 -56 -51 -74v-48h-149v53c0 50 99 75 149 75zM352 213c39 0 117 -19 117 -58v-48h-234v48c0 39 78 58 117 58zM192 277c-35 0 -64 29 -64 64s29 64 64 64s64 -29 64 -64s-29 -64 -64 -64zM352 256c-29 0 -53 24 -53 53s24 54 53 54s53 -25 53 -54s-24 -53 -53 -53z',
      surround_sound:
        'M256 299c23 0 43 -20 43 -43s-20 -43 -43 -43s-43 20 -43 43s20 43 43 43zM377 135c33 33 50 77 50 121s-17 88 -50 121l-31 -31c25 -25 38 -57 38 -90s-12 -66 -37 -91zM256 171c47 0 85 38 85 85s-38 85 -85 85s-85 -38 -85 -85s38 -85 85 -85zM166 166c-25 25 -38 57 -38 90s12 66 37 91l-30 30c-33 -33 -50 -77 -50 -121s17 -88 50 -121zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342z',
      swap_calls:
        'M384 427l85 -86h-64v-149c0 -47 -38 -85 -85 -85s-85 38 -85 85v149c0 23 -20 43 -43 43s-43 -20 -43 -43v-149h64l-85 -85l-85 85h64v149c0 47 38 86 85 86s85 -39 85 -86v-149c0 -23 20 -43 43 -43s43 20 43 43v149h-64z',
      swap_horiz: 'M448 320l-85 -85v64h-150v42h150v64zM149 277v-64h150v-42h-150v-64l-85 85z',
      swap_vert: 'M192 448l85 -85h-64v-150h-42v150h-64zM341 149h64l-85 -85l-85 85h64v150h42v-150z',
      swap_vertical_circle:
        'M373 192h-53v85h-43v-85h-53l75 -75zM139 320h53v-85h43v85h53l-75 75zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      switch_camera:
        'M320 181l75 75l-75 75v-54h-128v54l-75 -75l75 -75v54h128v-54zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h68l39 42h128l39 -42h68z',
      switch_video:
        'M277 181l75 75l-75 75v-54h-128v54l-74 -75l74 -75v54h128v-54zM384 309l85 86v-278l-85 86v-75c0 -12 -9 -21 -21 -21h-299c-12 0 -21 9 -21 21v256c0 12 9 21 21 21h299c12 0 21 -9 21 -21v-75z',
      sync: 'M256 128v64l85 -85l-85 -86v64c-94 0 -171 77 -171 171c0 33 10 65 27 91l31 -31c-10 -18 -15 -38 -15 -60c0 -71 57 -128 128 -128zM256 427c94 0 171 -77 171 -171c0 -33 -10 -65 -27 -91l-31 31c10 18 15 38 15 60c0 71 -57 128 -128 128v-64l-85 85l85 86v-64z',
      sync_disabled:
        'M427 427l-51 -51c31 -31 51 -73 51 -120c0 -33 -10 -64 -26 -90l-32 31c9 18 15 38 15 59c0 35 -15 67 -38 90l-47 -47v128h128zM61 397l27 27l335 -336l-27 -27l-50 50c-15 -9 -31 -16 -48 -20v44c6 2 12 5 17 8l-172 172c-9 -18 -15 -38 -15 -59c0 -35 15 -67 38 -90l47 47v-128h-128l51 51c-31 31 -51 73 -51 120c0 33 10 64 26 90zM213 377c-6 -2 -11 -5 -16 -8l-31 32c15 9 30 16 47 20v-44z',
      sync_problem:
        'M235 235v128h42v-128h-42zM448 427l-50 -51c31 -31 50 -73 50 -120c0 -80 -54 -146 -128 -165v44c50 17 85 65 85 121c0 35 -14 67 -37 90l-48 -47v128h128zM235 149v43h42v-43h-42zM64 256c0 80 54 146 128 165v-44c-50 -17 -85 -65 -85 -121c0 -35 14 -67 37 -90l48 47v-128h-128l50 51c-31 31 -50 73 -50 120z',
      system_update:
        'M341 235l-85 -86l-85 86h64v106h42v-106h64zM363 107v298h-214v-298h214zM363 490c23 0 42 -19 42 -42v-384c0 -23 -19 -43 -42 -43h-214c-23 0 -42 20 -42 43v384c0 23 19 43 42 43z',
      system_update_alt:
        'M448 437c23 0 43 -19 43 -42v-299c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v299c0 23 20 42 43 42h128v-42h-128v-299h384v299h-128v42h128zM256 160l-85 85h64v192h42v-192h64z',
      tab: 'M448 107v213h-171v85h-213v-298h384zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384z',
      tab_unselected:
        'M363 64v43h42v-43h-42zM277 64v43h43v-43h-43zM448 235v42h43v-42h-43zM448 64v43h43c0 -23 -20 -43 -43 -43zM107 405v43h42v-43h-42zM107 64v43h42v-43h-42zM192 405v43h43v-43h-43zM448 149v43h43v-43h-43zM448 448c23 0 43 -20 43 -43v-85h-214v128h171zM64 64c-23 0 -43 20 -43 43h43v-43zM21 149v43h43v-43h-43zM192 64v43h43v-43h-43zM21 405c0 23 20 43 43 43v-43h-43zM21 235v42h43v-42h-43zM21 320v43h43v-43h-43z',
      tablet:
        'M405 128v256h-298v-256h298zM448 427c23 0 43 -20 43 -43l-1 -256c0 -23 -19 -43 -42 -43h-384c-23 0 -43 20 -43 43v256c0 23 20 43 43 43h384z',
      tablet_android:
        'M411 107v341h-310v-341h310zM299 43v21h-86v-21h86zM384 512c35 0 64 -29 64 -64v-384c0 -35 -29 -64 -64 -64h-256c-35 0 -64 29 -64 64v384c0 35 29 64 64 64h256z',
      tablet_mac:
        'M405 107v341h-320v-341h320zM245 21c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM395 512c29 0 53 -24 53 -53v-406c0 -29 -24 -53 -53 -53h-299c-29 0 -53 24 -53 53v406c0 29 24 53 53 53h299z',
      tag_faces:
        'M256 139c-50 0 -92 30 -109 74h218c-17 -44 -59 -74 -109 -74zM181 277c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM331 277c-18 0 -32 14 -32 32s14 32 32 32s32 -14 32 -32s-14 -32 -32 -32zM256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      tap_and_play:
        'M363 490c23 0 42 -19 42 -42v-363c0 -23 -19 -42 -42 -42h-45c-2 30 -9 58 -20 85h65v277h-214v-128c-14 6 -27 11 -42 14v157c0 23 19 43 42 43zM43 256c130 0 234 -105 234 -235h-42c0 106 -86 192 -192 192v43zM43 85c35 0 64 -29 64 -64h-64v64zM43 171c83 0 149 -67 149 -150h-43c0 59 -47 107 -106 107v43z',
      terrain: 'M299 384l192 -256h-470l128 171l96 -128l34 25l-60 81z',
      text_fields: 'M459 320v-64h-64v-149h-64v149h-64v64h192zM53 427h278v-64h-107v-256h-64v256h-107v64z',
      text_format:
        'M256 384l-40 -107h80zM203 239l-20 -47h-44l101 235h32l101 -235h-44l-20 47h-106zM107 149h298v-42h-298v42z',
      textsms:
        'M363 277v43h-43v-43h43zM277 277v43h-42v-43h42zM192 277v43h-43v-43h43zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      texture:
        'M198 64l250 250v-61l-189 -189h-61zM448 107c0 -22.9739 -20.0355 -43 -43 -43h-42l85 85v-42zM107 448h42l-85 -85v42c0 23 20 43 43 43zM253 448h61l-250 -250v61zM416 446c15 -4 27 -15 31 -30l-351 -350c-14.6749 4.19283 -25.8059 15.3206 -30 30z',
      theaters:
        'M384 320v43h-43v-43h43zM384 235v42h-43v-42h43zM384 149v43h-43v-43h43zM171 320v43h-43v-43h43zM171 235v42h-43v-42h43zM171 149v43h-43v-43h43zM384 448h43v-384h-43v43h-43v-43h-170v43h-43v-43h-43v384h43v-43h43v43h170v-43h43v43z',
      thumb_down:
        'M405 448h86v-256h-86v256zM320 448c23 0 43 -20 43 -43v-213c0 -12 -5 -22 -13 -30l-140 -141l-23 23c-6 6 -9 13 -9 22v7l21 98h-135c-23 0 -43 19 -43 42l1 2h-1v41c0 6 1 11 3 16l65 150c6 15 21 26 39 26h192z',
      thumb_up:
        'M491 299l-1 -2h1v-41c0 -6 -1 -11 -3 -16l-65 -150c-6 -15 -21 -26 -39 -26h-192c-23 0 -43 20 -43 43v213c0 12 5 22 13 30l140 141l23 -23c6 -6 9 -13 9 -22v-7l-21 -98h135c23 0 43 -19 43 -42zM21 64v256h86v-256h-86z',
      thumbs_up_down:
        'M480 299c18 0 32 -14 32 -32v-139c0 -9 -3 -17 -9 -23l-106 -105l-17 17c-4 4 -7 10 -7 17c4.95149 24.3818 10.0081 48.6586 15 73h-111c-12 0 -21 9 -21 21v27c0 4 1 7 2 11l49 113c5 11 16 20 29 20h144zM256 384v-27c0 -4 -1 -7 -2 -11l-49 -113c-5 -11 -16 -20 -29 -20h-144c-18 0 -32 14 -32 32v139c0 9 3 17 9 23l106 105l17 -17c4 -4 7 -10 7 -17c-4.95149 -24.3818 -10.0081 -48.6586 -15 -73h111c12 0 21 -9 21 -21z',
      time_to_leave:
        'M107 299h298l-32 96h-234zM373 192c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM139 192c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM404 405l44 -128v-170c0 -12 -9 -22 -21 -22h-22c-12 0 -21 10 -21 22v21h-256v-21c0 -12 -9 -22 -21 -22h-22c-12 0 -21 10 -21 22v170l44 128c4 13 17 22 31 22h234c14 0 27 -9 31 -22z',
      timelapse:
        'M256 85c94 0 171 77 171 171s-77 171 -171 171s-171 -77 -171 -171s77 -171 171 -171zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213zM346 346c50 -50 51 -130 1 -180s-131 -50 -181 0l90 90v128c33 0 65 -13 90 -38z',
      timeline:
        'M491 341c0 -23 -20 -42 -43 -42c-4 0 -8 0 -11 1l-76 -76c1 -3 2 -7 2 -11c0 -23 -20 -42 -43 -42s-43 19 -43 42c0 4 1 8 2 11l-55 55c-3 -1 -7 -2 -11 -2s-8 1 -11 2l-97 -97c1 -3 2 -7 2 -11c0 -23 -20 -43 -43 -43s-43 20 -43 43s20 42 43 42c4 0 8 0 11 -1l97 97c-1 3 -1 7 -1 11c0 23 19 43 42 43s43 -20 43 -43c0 -4 0 -8 -1 -11l54 -54c3 1 7 1 11 1s8 0 11 -1l76 75c-1 3 -2 7 -2 11c0 23 20 43 43 43s43 -20 43 -43z',
      timer:
        'M256 85c83 0 149 67 149 150s-66 149 -149 149s-149 -66 -149 -149s66 -150 149 -150zM406 354c26 -33 42 -74 42 -119c0 -106 -86 -192 -192 -192s-192 86 -192 192s86 192 192 192c45 0 87 -17 120 -43l30 31c11 -9 21 -19 30 -30zM235 213v128h42v-128h-42zM320 491v-43h-128v43h128z',
      timer_10:
        'M275 230v54c0 23.1679 -2.28229 40.1372 -10 53c-5.32529 10.6506 -15.2041 15 -30 15c-6 0 -13 -1 -18 -3c-19.376 -11.6256 -23 -33.9937 -23 -66v-53c0 -13 0 -24 2 -33s6 -15 9 -21c5.59145 -11.1829 14.1701 -16 30 -16c15.4236 0 24.6161 5.23229 30 16c3 6 6 12 8 21s2 20 2 33zM152 277c0 64.1175 20.6864 109 83 109c25.9331 0 47.8484 -8.37646 60 -24c15.2136 -19.5604 22 -48.5586 22 -85v-41c0 -63.9076 -19.6435 -110 -82 -110c-62.0914 0 -83 46.0788 -83 110v41zM436 289c-16.3185 0 -30 -6.67853 -30 -23c0 -14.5467 7.81248 -15.525 19 -20c5 -2 12 -4 19 -5c11 -2 19 -5 28 -8s16 -8 22 -12s10 -10 13 -16s5 -12 5 -21c0 -30.9206 -20.0931 -44.031 -44 -52c-9 -3 -19 -4 -30 -4c-35.9519 0 -63.4589 14.4041 -74 39c-3 7 -5 14 -5 22h41c0 -21.2888 17.0766 -30 38 -30c18.6968 0 33 5.89308 33 23c0 13.5739 -8.51234 16.8049 -19 21c-12.7341 5.09362 -34.9088 9.09079 -48 14c-8 3 -14 7 -20 11c-11.0546 7.36974 -19 18.5758 -19 36c0 27.5628 20.3776 44.7925 42 52c9 3 18 4 29 4c40.9316 0 75 -19.1355 75 -59h-42c0 12.2774 -7.84356 22.4609 -18 25c-4 1 -10 3 -15 3zM0 347l101 37h6v-256h-43v205l-64 -22v36z',
      timer_3:
        'M374 289c-15.9409 0 -31 -7.57315 -31 -23c0 -13.6828 9.30955 -15.7238 20 -20c5 -2 11 -4 18 -5c11 -2 20 -5 29 -8s16 -8 22 -12s10 -10 13 -16s5 -12 5 -21c0 -30.9206 -20.0931 -44.031 -44 -52c-9 -3 -20 -4 -31 -4c-35.3954 0 -62.613 14.7638 -73 39c-3 7 -5 14 -5 22h40c0 -20.4241 18.5387 -30 39 -30c18.6968 0 33 5.89308 33 23c0 13.5739 -8.51234 16.8049 -19 21c-5 2 -13 4 -21 6c-18.808 3.76159 -34.9505 10.3003 -48 19c-10.5283 7.01889 -18 19.4522 -18 36c0 27.5628 20.3776 44.7925 42 52c9 3 18 4 29 4c40.9316 0 75 -19.1355 75 -59h-42c0 13.019 -8.2055 22.3014 -19 25c-4 1 -9 3 -14 3zM215 259c24.7243 -9.2716 42 -25.484 42 -58c0 -25.5996 -8.85495 -43.6412 -24 -55c-14.0356 -12.0305 -34.4533 -20 -60 -20c-46.8771 0 -84 25.2474 -84 72h43c0 -11.5043 4.1483 -22.8612 11 -28c7.35188 -5.51391 17.5339 -10 30 -10c27.0755 0 42 14.0756 42 41c0 28.626 -17.0664 41 -46 41h-26v33h25c20.5078 0 35.1083 8.27068 41 23c2 5 2 10 2 16c0 24.8875 -12.4571 38 -38 38c-18.723 0 -29.7305 -7.46097 -36 -20c-2 -4 -3 -9 -3 -15h-42c0 34.3341 22.95 53.98 48 64c10 3 21 5 33 5c48.7123 0 80 -23.4793 80 -72c0 -28.4847 -18.378 -45.189 -38 -55z',
      timer_off:
        'M256 85c27 0 53 8 75 21l-204 204c-13 -22 -20 -48 -20 -75c0 -83 66 -150 149 -150zM64 427l379 -379l-27 -27l-54 54c-31 -20 -67 -32 -106 -32c-106 0 -192 86 -192 192c0 39 12 76 32 106l-59 59zM235 311v30h42v-73zM320 491v-43h-128v43h128zM406 415l30 -30l-30 -31c26 -33 42 -74 42 -119c0 -39 -12 -76 -32 -106l-31 31c13 22 20 48 20 75c0 83 -66 149 -149 149c-27 0 -52 -7 -74 -20l-32 31c30 20 67 32 106 32c45 0 87 -16 120 -42z',
      title: 'M107 427h298v-64h-117v-256h-64v256h-117v64z',
      toc: 'M405 235v42h43v-42h-43zM405 363h43v-43h-43v43zM405 149v43h43v-43h-43zM64 149v43h299v-43h-299zM64 235v42h299v-42h-299zM64 320v43h299v-43h-299z',
      today:
        'M149 299h107v-107h-107v107zM405 107v234h-298v-234h298zM405 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v298c0 23 19 43 43 43h21v43h43v-43h170v43h43v-43h21z',
      toll: 'M64 256c0 -56 35 -104 85 -121v-44c-74 19 -128 85 -128 165s54 146 128 165v-44c-50 -17 -85 -65 -85 -121zM320 128c71 0 128 57 128 128s-57 128 -128 128s-128 -57 -128 -128s57 -128 128 -128zM320 427c94 0 171 -77 171 -171s-77 -171 -171 -171s-171 77 -171 171s77 171 171 171z',
      tonality:
        'M421 213c2 7 3 15 4 22h-148v-22h144zM389 149c5 7 11 15 15 22h-127v-22h112zM277 87c22 3 43 10 62 20h-62v-20zM277 299v-22h148c-1 7 -2 15 -4 22h-144zM277 363v-22h127c-4 7 -10 15 -15 22h-112zM277 425v-20h62c-19 10 -40 17 -62 20zM235 87v338c-84 -10 -150 -82 -150 -169s66 -159 150 -169zM256 469c118 0 213 -95 213 -213s-95 -213 -213 -213s-213 95 -213 213s95 213 213 213z',
      touch_app:
        'M402 173c11 -5 19 -16 19 -29v-4l-16 -113c-2 -16 -15 -27 -31 -27h-145c-9 0 -16 3 -22 9l-106 106l17 17c4 4 10 7 17 7c2 0 3 -1 5 -1l73 -15v229c0 18 14 32 32 32s32 -14 32 -32v-128h17c4 0 7 -1 11 -2zM192 272c-26 17 -43 47 -43 80c0 53 43 96 96 96s96 -43 96 -96c0 -33 -16 -63 -42 -80v80c0 29 -25 53 -54 53s-53 -24 -53 -53v-80z',
      toys: 'M256 256c0 -64 -53 -117 -117 -117s-118 53 -118 117h235zM256 256c-64 0 -117 53 -117 117s53 118 117 118v-235zM256 256c64 0 117 -53 117 -117s-53 -118 -117 -118v235zM256 256c0 64 53 117 117 117s118 -53 118 -117h-235z',
      track_changes:
        'M407 407c39 -39 62 -92 62 -151c0 -118 -95 -213 -213 -213s-213 95 -213 213s95 213 213 213h21v-176c13 -7 22 -21 22 -37c0 -23 -20 -43 -43 -43s-43 20 -43 43c0 16 9 30 22 37v45c-37 -10 -64 -42 -64 -82c0 -47 38 -85 85 -85s85 38 85 85c0 23 -10 44 -25 60l30 30c23 -23 38 -55 38 -90c0 -71 -57 -128 -128 -128s-128 57 -128 128c0 63 46 116 107 126v43c-84 -10 -150 -82 -150 -169c0 -94 77 -171 171 -171s171 77 171 171c0 47 -19 90 -50 121z',
      traffic:
        'M256 320c24 0 43 20 43 43c0 24 -20 42 -43 42c-24 0 -43 -18 -43 -42c0 -23 19 -43 43 -43zM256 213c24 0 43 20 43 43s-20 43 -43 43c-24 0 -43 -20 -43 -43s19 -43 43 -43zM256 107c24 0 43 19 43 42s-20 43 -43 43c-24 0 -43 -20 -43 -43s19 -42 43 -42zM427 299c0 -40 -27 -73 -64 -83v-24h64c0 -40 -27 -72 -64 -82v-25c0 -12 -10 -21 -22 -21h-170c-12 0 -22 9 -22 21v25c-37 10 -64 42 -64 82h64v24c-37 10 -64 43 -64 83h64v24c-37 10 -64 42 -64 82h64v22c0 12 10 21 22 21h170c12 0 22 -9 22 -21v-22h64c0 -40 -27 -72 -64 -82v-24h64z',
      train:
        'M352 149c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM277 299h107v85h-107v-85zM235 299v85h-107v-85h107zM160 149c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM256 469c94 0 171 -10 171 -85v-203c0 -41 -34 -74 -75 -74l32 -32v-11h-43l-42 43h-81l-42 -43h-48v11l32 32c-41 0 -75 33 -75 74v203c0 75 86 85 171 85z',
      tram: 'M363 213v107h-214v-107h214zM256 117c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM405 151c0 -36 -19 -66 -55 -66h2l32 -32v-10h-43l-42 42h-81l-42 -42h-48v10l34 34c-30 7 -55 33 -55 64v180c0 59 60 72 127 74l17 32h-102v32h214v-32h-70l-16 -32c73 -2 128 -14 128 -74v-180z',
      transfer_within_a_station:
        'M123 322l-59 -301h45l37 171l46 -43v-128h43v161l-44 44l13 64c28 -34 69 -55 116 -55v42c-39 0 -74 22 -93 53l-20 34c-7 13 -21 20 -36 20c-5 0 -11 -1 -16 -3l-112 -46v-100h42v71l38 16zM203 395c-23 0 -43 19 -43 42s20 43 43 43s42 -20 42 -43s-19 -42 -42 -42zM416 91v37l53 -53l-53 -54v38h-117v32h117zM352 181h117v-32h-117v-37l-53 53l53 54v-38z',
      transform:
        'M213 341v43h128c23 0 43 -20 43 -43v-128h-43v128h-128zM469 128h-85v-43h43l-64 -64l-64 64h42v43h-170c-23 0 -43 20 -43 43v170h-85v43h85v43h-43l64 64l64 -64h-42v-256h298v-43z',
      translate:
        'M339 149h69l-35 93zM395 299l96 -256h-43l-24 64h-101l-24 -64h-43l96 256h43zM275 191l-17 -44l-66 66l-107 -106l-30 30l109 107c-27 30 -48 62 -64 97h43c13 -25 29 -49 49 -71c31 34 54 73 68 114h-239v43h150v42h42v-42h150v-43h-63c-16 -50 -42 -98 -79 -139l-1 -1z',
      trending_down: 'M341 128l49 49l-104 104l-85 -85l-158 158l30 30l128 -128l85 85l134 -134l49 49v-128h-128z',
      trending_flat: 'M469 256l-85 -85v64h-320v42h320v64z',
      trending_up: 'M341 384h128v-128l-49 49l-134 -134l-85 85l-128 -128l-30 30l158 158l85 -85l104 104z',
      tune: 'M320 320v128h43v-43h85v-42h-85v-43h-43zM448 235h-213v42h213v-42zM149 320h43v-128h-43v43h-85v42h85v43zM277 64h-42v128h42v-43h171v-42h-171v-43zM64 405h213v-42h-213v42zM64 149h128v-42h-128v42z',
      turned_in: 'M363 448c23 0 42 -20 42 -43v-341l-149 64l-149 -64v341c0 23 19 43 42 43h214z',
      turned_in_not:
        'M363 128v277h-214v-277l107 47zM363 448c23 0 42 -20 42 -43v-341l-149 64l-149 -64v341c0 23 19 43 42 43h214z',
      tv: 'M448 149v256h-384v-256h384zM448 448c23 0 43 -20 43 -43l-1 -256c0 -23 -19 -42 -42 -42h-107v-43h-170v43h-107c-23 0 -43 19 -43 42v256c0 23 20 43 43 43h384z',
      unarchive:
        'M109 405h294l-20 22h-256zM256 309l-117 -117h74v-43h86v43h74zM438 401c6 -7 10 -18 10 -28v-266c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v266c0 10 4 21 10 28l29 35c6 7 15 12 25 12h256c10 0 19 -5 25 -12z',
      undo: 'M267 341c99 0 182 -65 212 -154l-50 -16c-22 68 -86 117 -162 117c-42 0 -80 -15 -110 -40l78 -77h-192v192l76 -77c39 34 91 55 148 55z',
      unfold_less: 'M354 397l-98 -98l-98 98l30 30l68 -68l68 68zM158 115l98 98l98 -98l-30 -30l-68 68l-68 -68z',
      unfold_more: 'M256 124l68 68l30 -30l-98 -98l-98 98l30 30zM256 388l-68 -68l-30 30l98 98l98 -98l-30 -30z',
      update:
        'M267 341v-90l74 -45l-15 -26l-91 55v106h32zM448 296h-145l59 60c-58 58 -153 60 -211 2s-58 -150 0 -208s153 -58 211 0c29 29 43 62 43 104h43c0 -42 -18 -97 -56 -134c-75 -74 -197 -74 -272 0s-75 194 0 268s195 74 270 0l58 60v-152z',
      usb: 'M320 363h85v-86h-21v-42c0 -24 -19 -43 -43 -43h-64v-65c15 -8 26 -24 26 -42c0 -26 -21 -47 -47 -47s-47 21 -47 47c0 18 11 34 26 42v65h-64c-24 0 -43 19 -43 43v44c-15 8 -26 23 -26 41c0 26 21 47 47 47s47 -21 47 -47c0 -18 -10 -33 -25 -41v-44h64v170h-43l64 86l64 -86h-43v-170h64v42h-21v86z',
      verified_user:
        'M213 149l171 171l-30 30l-141 -140l-55 55l-30 -30zM256 491l192 -86v-128c0 -118 -82 -229 -192 -256c-110 27 -192 138 -192 256v128z',
      vertical_align_bottom: 'M85 107h342v-43h-342v43zM341 235l-85 -86l-85 86h64v213h42v-213h64z',
      vertical_align_center:
        'M85 277h342v-42h-342v42zM341 405l-85 -85l-85 85h64v86h42v-86h64zM171 107l85 85l85 -85h-64v-86h-42v86h-64z',
      vertical_align_top: 'M85 448h342v-43h-342v43zM171 277l85 86l85 -86h-64v-213h-42v213h-64z',
      vibration:
        'M341 107v298h-170v-298h170zM352 448c18 0 32 -14 32 -32v-320c0 -18 -14 -32 -32 -32h-192c-18 0 -32 14 -32 32v320c0 18 14 32 32 32h192zM405 149v214h43v-214h-43zM469 320h43v-128h-43v128zM64 149v214h43v-214h-43zM0 192v128h43v-128h-43z',
      video_call:
        'M299 235v42h-64v64h-43v-64h-64v-42h64v-64h43v64h64zM363 288l85 85v-234l-85 85v-75c0 -12 -10 -21 -22 -21h-256c-12 0 -21 9 -21 21v214c0 12 9 21 21 21h256c12 0 22 -9 22 -21v-75z',
      video_label:
        'M448 171v234h-384v-234h384zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384z',
      video_library:
        'M256 203l128 96l-128 96v-192zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-256c-23 0 -43 20 -43 43v256c0 23 20 42 43 42h256zM85 384v-299h299v-42h-299c-23 0 -42 19 -42 42v299h42z',
      videocam:
        'M363 288l85 85v-234l-85 85v-75c0 -12 -10 -21 -22 -21h-256c-12 0 -21 9 -21 21v214c0 12 9 21 21 21h256c12 0 22 -9 22 -21v-75z',
      videocam_off:
        'M70 469l378 -378l-27 -27l-68 68c-3 -2 -8 -4 -12 -4h-256c-12 0 -21 9 -21 21v214c0 12 9 21 21 21h16l-58 58zM448 373v-228l-239 239h132c12 0 22 -9 22 -21v-75z',
      videogame_asset:
        'M416 256c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM331 192c18 0 32 14 32 32s-14 32 -32 32s-32 -14 -32 -32s14 -32 32 -32zM235 235v42h-64v64h-43v-64h-64v-42h64v-64h43v64h64zM448 384c23 0 43 -20 43 -43v-170c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v170c0 23 20 43 43 43h384z',
      view_agenda:
        'M427 448c12 0 21 -9 21 -21v-128c0 -12 -9 -22 -21 -22h-363c-12 0 -21 10 -21 22v128c0 12 9 21 21 21h363zM427 235c12 0 21 -10 21 -22v-128c0 -12 -9 -21 -21 -21h-363c-12 0 -21 9 -21 21v128c0 12 9 22 21 22h363z',
      view_array: 'M171 128v277h192v-277h-192zM384 405h64v-277h-64v277zM85 128v277h64v-277h-64z',
      view_carousel: 'M384 384h85v-235h-85v235zM43 149v235h85v-235h-85zM149 107v320h214v-320h-214z',
      view_column: 'M341 405h107v-277h-107v277zM85 128v277h107v-277h-107zM213 128v277h107v-277h-107z',
      view_comfy:
        'M384 405h85v-85h-85v85zM384 107v85h85v-85h-85zM277 107v85h86v-85h-86zM171 107v85h85v-85h-85zM64 107v85h85v-85h-85zM384 213v86h85v-86h-85zM277 405h86v-85h-86v85zM171 320v85h85v-85h-85zM277 213v86h86v-86h-86zM171 213v86h85v-86h-85zM64 213v86h85v-86h-85zM64 320v85h85v-85h-85z',
      view_compact: 'M64 405h405v-128h-405v128zM213 107v149h256v-149h-256zM64 107v149h128v-149h-128z',
      view_day:
        'M43 448h405v-64h-405v64zM427 341c12 0 21 -9 21 -21v-128c0 -12 -9 -21 -21 -21h-363c-12 0 -21 9 -21 21v128c0 12 9 21 21 21h363zM43 64v64h405v-64h-405z',
      view_headline: 'M85 405h342v-42h-342v42zM85 277v43h342v-43h-342zM85 107v42h342v-42h-342zM85 192v43h342v-43h-342z',
      view_list:
        'M192 405h256v-85h-256v85zM192 107v85h256v-85h-256zM192 213v86h256v-86h-256zM85 320v85h86v-85h-86zM85 107v85h86v-85h-86zM85 213v86h86v-86h-86z',
      view_module:
        'M341 405h107v-128h-107v128zM213 277v128h107v-128h-107zM341 128v128h107v-128h-107zM213 128v128h107v-128h-107zM85 128v128h107v-128h-107zM85 277v128h107v-128h-107z',
      view_quilt:
        'M213 405h235v-128h-235v128zM341 128v128h107v-128h-107zM85 128v277h107v-277h-107zM213 128v128h107v-128h-107z',
      view_stream: 'M85 405h363v-128h-363v128zM85 128v128h363v-128h-363z',
      view_week:
        'M277 405c12 0 22 -9 22 -21v-256c0 -12 -10 -21 -22 -21h-64c-12 0 -21 9 -21 21v256c0 12 9 21 21 21h64zM427 405c12 0 21 -9 21 -21v-256c0 -12 -9 -21 -21 -21h-64c-12 0 -22 9 -22 21v256c0 12 10 21 22 21h64zM128 405c12 0 21 -9 21 -21v-256c0 -12 -9 -21 -21 -21h-64c-12 0 -21 9 -21 21v256c0 12 9 21 21 21h64z',
      vignette:
        'M256 128c94 0 171 57 171 128s-77 128 -171 128s-171 -57 -171 -128s77 -128 171 -128zM448 448c23 0 43 -20 43 -43v-298c0 -23 -20 -43 -43 -43h-384c-23 0 -43 20 -43 43v298c0 23 20 43 43 43h384z',
      visibility:
        'M256 320c35 0 64 -29 64 -64s-29 -64 -64 -64s-64 29 -64 64s29 64 64 64zM256 149c59 0 107 48 107 107s-48 107 -107 107s-107 -48 -107 -107s48 -107 107 -107zM256 416c107 0 198 -66 235 -160c-37 -94 -128 -160 -235 -160s-198 66 -235 160c37 94 128 160 235 160z',
      visibility_off:
        'M253 320h3c35 0 64 -29 64 -64v-4zM161 303c-7 -14 -12 -30 -12 -47c0 -59 48 -107 107 -107c17 0 33 5 47 12l-33 33c-4 -1 -9 -2 -14 -2c-35 0 -64 29 -64 64c0 5 1 10 2 14zM43 421l27 27l378 -378l-27 -27c-23.9841 23.6825 -48.1328 47.2006 -72 71c-29 -12 -60 -18 -93 -18c-107 0 -198 66 -235 160c17 42 45 78 80 106c-19.5086 19.4914 -38.6537 39.3463 -58 59zM256 363c-14 0 -27 -3 -39 -8l-46 46c26 10 55 15 85 15c107 0 197 -66 234 -160c-16 -40 -41 -74 -73 -101l-62 62c5 12 8 25 8 39c0 59 -48 107 -107 107z',
      voice_chat:
        'M384 213v171l-85 -68v68h-171v-171h171v69zM427 469c23 0 42 -19 42 -42v-256c0 -23 -19 -43 -42 -43h-299l-85 -85v384c0 23 19 42 42 42h342z',
      voicemail:
        'M395 192c41 0 74 34 74 75s-33 74 -74 74s-75 -33 -75 -74s34 -75 75 -75zM117 192c41 0 75 34 75 75s-34 74 -75 74s-74 -33 -74 -74s33 -75 74 -75zM395 384c65 0 117 -52 117 -117s-52 -118 -117 -118h-278c-65 0 -117 53 -117 118s52 117 117 117s118 -52 118 -117c0 -28 -10 -55 -27 -75h96c-17 20 -27 47 -27 75c0 65 53 117 118 117z',
      volume_down: 'M107 320h85l107 107v-342l-107 107h-85v128zM395 256c0 -38 -22 -70 -54 -86v172c32 -16 54 -48 54 -86z',
      volume_mute: 'M149 320h86l106 107v-342l-106 107h-86v128z',
      volume_off:
        'M256 427v-90l-45 45zM91 448l357 -357l-27 -27l-44 44c-23 -18 -49 -32 -78 -39v44c18 5 34 14 48 25l-91 91v-144l-107 107h-85v128h101l-101 101zM405 256c0 68 -44 125 -106 143v44c86 -19 149 -96 149 -187c0 -32 -8 -63 -22 -89l-32 33c7 17 11 36 11 56zM352 256c0 -5 0 -9 -1 -13l-52 52v47c32 -16 53 -48 53 -86z',
      volume_up:
        'M299 443c86 -19 149 -96 149 -187s-63 -168 -149 -187v44c62 18 106 75 106 143s-44 125 -106 143v44zM352 256c0 -38 -21 -70 -53 -86v172c32 -16 53 -48 53 -86zM64 320h85l107 107v-342l-107 107h-85v128z',
      vpn_key:
        'M149 213c23 0 43 20 43 43s-20 43 -43 43s-42 -20 -42 -43s19 -43 42 -43zM270 299h221v-86h-43v-85h-85v85h-93c-17 -50 -65 -85 -121 -85c-71 0 -128 57 -128 128s57 128 128 128c56 0 104 -35 121 -85z',
      vpn_lock:
        'M213 65v42c-23 0 -42 19 -42 42v22l-103 102c-3 -12 -4 -25 -4 -38c0 -87 65 -160 149 -170zM404 256h43c1 -7 1 -14 1 -21c0 -118 -95 -214 -213 -214s-214 96 -214 214s96 213 214 213c22 0 44 -4 64 -10v-54c0 -23 -20 -43 -43 -43h-43v-42c0 -12 -9 -22 -21 -22h-43v-42h128c12 0 22 -10 22 -22v-64h21c19 0 35 -12 41 -29c28 30 44 71 44 115c0 7 0 14 -1 21zM452 427v10c0 20 -16 37 -36 37s-36 -17 -36 -37v-10h72zM469 427c12 0 22 -10 22 -22v-85c0 -12 -10 -21 -22 -21h-106c-12 0 -22 9 -22 21v85c0 12 10 22 22 22v10c0 29 24 54 53 54s53 -25 53 -54v-10z',
      wallpaper:
        'M85 235v-150h150v-42h-150c-23 0 -42 19 -42 42v150h42zM427 85v150h42v-150c0 -23 -19 -42 -42 -42h-150v42h150zM427 469c23 0 42 -19 42 -42v-150h-42v150h-150v42h150zM363 331c0 -18 -14 -32 -32 -32s-32 14 -32 32s14 32 32 32s32 -14 32 -32zM213 235l64 -79l43 57l64 -85h-256zM85 427v-150h-42v150c0 23 19 42 42 42h150v-42h-150z',
      warning: 'M277 213v86h-42v-86h42zM277 128v43h-42v-43h42zM21 64l235 405l235 -405h-470z',
      watch:
        'M128 256c0 -71 57 -128 128 -128s128 57 128 128s-57 128 -128 128s-128 -57 -128 -128zM427 256c0 -54 -26 -103 -65 -134l-21 -122h-170l-21 122c-40 31 -65 80 -65 134s25 103 65 134l21 122h170l21 -122c39 -31 65 -80 65 -134z',
      watch_later:
        'M346 166l17 28l-96 58v111h-32v-128zM256 469c117 0 213 -96 213 -213s-96 -213 -213 -213s-213 96 -213 213s96 213 213 213z',
      wb_auto:
        'M220 171h40l-68 192h-43l-68 -192h41l15 42h68zM469 363h39l-44 -192h-37l-32 130l-32 -130h-38l-2 9c-28 -56 -85 -95 -152 -95c-94 0 -171 77 -171 171s77 171 171 171c54 0 102 -25 133 -64h16l26 -135l32 135h34l32 -135zM146 242l25 78l24 -78h-49z',
      wb_cloudy:
        'M413 298c55 -4 99 -50 99 -106c0 -59 -48 -107 -107 -107h-277c-71 0 -128 57 -128 128c0 66 50 120 114 127c27 51 80 87 142 87c78 0 142 -55 157 -129z',
      wb_incandescent:
        'M368 125l30 29l38 -38l-30 -30zM427 288h64v-43h-64v43zM320 377c38 -22 64 -63 64 -110c0 -71 -57 -128 -128 -128s-128 57 -128 128c0 47 26 88 64 110v103h128v-103zM85 288v-43h-64v43h64zM235 33v63h42v-63h-42zM76 116l38 39l30 -30l-38 -39z',
      wb_iridescent:
        'M106 86l-30 31l38 38l30 -30zM76 417l30 30l38 -38l-30 -30zM436 116l-30 -30l-38 39l30 30zM277 33h-42v63h42v-63zM406 447l30 -30l-38 -38l-30 30zM235 500h42v-63h-42v63zM107 203v128h298v-128h-298z',
      wb_sunny:
        'M76 116l38 39l30 -30l-38 -39zM235 33v63h42v-63h-42zM256 395c71 0 128 -57 128 -128s-57 -128 -128 -128s-128 57 -128 128s57 128 128 128zM427 288h64v-43h-64v43zM368 125l30 29l38 -38l-30 -30zM436 417l-38 -38l-30 30l38 38zM277 500v-63h-42v63h42zM85 288v-43h-64v43h64zM144 409l-30 -30l-38 38l30 30z',
      wc: 'M352 384c-24 0 -43 19 -43 43s19 42 43 42s43 -18 43 -42s-19 -43 -43 -43zM160 384c-24 0 -43 19 -43 43s19 42 43 42s43 -18 43 -42s-19 -43 -43 -43zM384 43h-64v128h-64l54 162c6 17 23 30 41 30h2c18 0 35 -13 41 -30l54 -162h-64v-128zM117 43v160h-32v117c0 23 20 43 43 43h64c23 0 43 -20 43 -43v-117h-32v-160h-86z',
      web: 'M427 128v192h-86v-192h86zM320 235v85h-235v-85h235zM320 128v85h-235v-85h235zM427 427c23 0 42 -20 42 -43v-256c0 -23 -19 -43 -42 -43h-342c-23 0 -42 20 -42 43v256c0 23 19 43 42 43h342z',
      web_asset:
        'M405 128v213h-298v-213h298zM405 427c24 0 43 -20 43 -43v-256c0 -23 -20 -43 -43 -43h-298c-24 0 -43 20 -43 43v256c0 23 19 43 43 43h298z',
      weekend:
        'M384 405c23 0 43 -19 43 -42v-46c-25 -9 -43 -32 -43 -60v-44h-256v44c0 28 -18 51 -43 60v46c0 23 20 42 43 42h256zM448 299c23 0 43 -20 43 -43v-107c0 -23 -20 -42 -43 -42h-384c-23 0 -43 19 -43 42v107c0 23 20 43 43 43s43 -20 43 -43v-64h298v64c0 23 20 43 43 43z',
      whatshot:
        'M250 107c57 0 102 45 102 102c0 30 -4 58 -12 86c-22 -29 -61 -47 -99 -55s-60 -31 -60 -66c0 -37 31 -67 69 -67zM288 498c83 -67 139 -170 139 -285c0 -94 -77 -170 -171 -170s-171 76 -171 170c0 72 26 139 69 190v-8c0 -44 33 -79 77 -79s73 35 73 79c0 46 -16 103 -16 103z',
      widgets:
        'M355 476l121 -121l-121 -120h93v-171h-171v171h78l-120 120v-78h-171v171h171v-93zM64 64v171h171v-171h-171z',
      wifi: 'M107 235c83 82 216 82 298 0l-42 -43c-59 59 -155 59 -214 0zM192 149c35 35 93 35 128 0l-64 -64zM21 320c130 129 341 129 470 0l-43 -43c-106 106 -278 106 -384 0z',
      wifi_lock:
        'M469 171v32c0 18 -14 32 -32 32s-32 -14 -32 -32v-32h64zM491 171c12 0 21 -10 21 -22v-85c0 -12 -9 -21 -21 -21h-107c-12 0 -21 9 -21 21v85c0 12 9 22 21 22v32c0 29 24 53 53 53s54 -24 54 -53v-32zM437 309c-59 0 -106 -47 -106 -106v-61l-75 -99l-256 341c71 54 160 85 256 85s185 -31 256 -85l-57 -76c-6 1 -12 1 -18 1z',
      wifi_tethering:
        'M256 448c118 0 213 -95 213 -213c0 -79 -42 -148 -106 -185l-22 37c51 30 86 85 86 148c0 94 -77 170 -171 170s-171 -76 -171 -170c0 -63 34 -118 85 -148l-21 -37c-64 37 -106 106 -106 185c0 118 95 213 213 213zM384 235c0 -47 -26 -89 -64 -111l-21 37c25 15 42 42 42 74c0 47 -38 85 -85 85s-85 -38 -85 -85c0 -32 17 -59 42 -74l-21 -37c-38 22 -64 64 -64 111c0 71 57 128 128 128s128 -57 128 -128zM256 277c23 0 43 -19 43 -42s-20 -43 -43 -43s-43 20 -43 43s20 42 43 42z',
      work: 'M299 384v43h-86v-43h86zM427 384c24 0 42 -19 42 -43v-234c0 -24 -18 -43 -42 -43h-342c-24 0 -42 19 -42 43v234c0 24 18 43 42 43h86v43c0 24 18 42 42 42h86c24 0 42 -18 42 -42v-43h86z',
      wrap_text:
        'M363 277c47 0 85 -38 85 -85s-38 -85 -85 -85h-43v-43l-64 64l64 64v-43h48c23 0 43 20 43 43s-20 43 -43 43h-283v42h278zM427 405v-42h-342v42h342zM85 107v42h128v-42h-128z',
      youtube_searched_for:
        'M363 213l106 -106l-31 -32l-107 107v16l-6 6c-24 -21 -56 -33 -90 -33c-26 0 -50 7 -71 19l32 31c12 -5 25 -8 39 -8c53 0 96 43 96 96s-43 96 -96 96s-96 -43 -96 -96h74l-88 -85l-82 85h53c0 75 62 139 139 139s139 -62 139 -139c0 -35 -13 -66 -34 -90l6 -6h17z',
      zoom_in:
        'M256 299h-43v-43h-21v43h-43v21h43v43h21v-43h43v-21zM203 213c53 0 96 43 96 96s-43 96 -96 96s-96 -43 -96 -96s43 -96 96 -96zM331 213l106 -106l-32 -32l-106 106v17l-6 6c-24 -21 -56 -33 -90 -33c-77 0 -139 61 -139 138s62 139 139 139s138 -62 138 -139c0 -34 -12 -66 -33 -90l6 -6h17z',
      zoom_out:
        'M149 320h107v-21h-107v21zM203 213c53 0 96 43 96 96s-43 96 -96 96s-96 -43 -96 -96s43 -96 96 -96zM331 213l106 -106l-32 -32l-106 106v17l-6 6c-24 -21 -56 -33 -90 -33c-77 0 -139 61 -139 138s62 139 139 139s138 -62 138 -139c0 -34 -12 -66 -33 -90l6 -6h17z',
      zoom_out_map:
        'M448 192v-128h-128l49 49l-62 61l31 31l61 -62zM192 64h-128v128l49 -49l61 62l31 -31l-62 -61zM64 320v128h128l-49 -49l62 -61l-31 -31l-61 62zM320 448h128v-128l-49 49l-61 -62l-31 31l62 61z',
      3: 'M0 0z',
      d: 'M0 0z',
      _: 'M0 0z',
      r: 'M0 0z',
      o: 'M0 0z',
      t: 'M0 0z',
      a: 'M0 0z',
      i: 'M0 0z',
      n: 'M0 0z',
      c: 'M0 0z',
      u: 'M0 0z',
      e: 'M0 0z',
      s: 'M0 0z',
      l: 'M0 0z',
      m: 'M0 0z',
      b: 'M0 0z',
      y: 'M0 0z',
      w: 'M0 0z',
      x: 'M0 0z',
      p: 'M0 0z',
      h: 'M0 0z',
      g: 'M0 0z',
      q: 'M0 0z',
      j: 'M0 0z',
      f: 'M0 0z',
      v: 'M0 0z',
      k: 'M0 0z',
      z: 'M0 0z',
      1: 'M0 0z',
      2: 'M0 0z',
      4: 'M0 0z',
      5: 'M0 0z',
      6: 'M0 0z',
      7: 'M0 0z',
      9: 'M0 0z',
      8: 'M0 0z',
      0: 'M0 0z',
      collapsed:
        'M158.72 161.28l158.72 168.96-51.2 51.2c-25.6 20.48-5.12 66.56 30.72 66.56h179.2c20.48 0 35.84-20.48 35.84-40.96v-189.44c0-35.84-40.96-56.32-66.56-30.72l-51.2 56.32-158.72-168.96c-10.24-10.24-25.6-10.24-35.84 0l-40.96 40.96c-5.12 15.36-5.12 35.84 0 46.080zM865.28 734.72l-158.72-168.96 51.2-51.2c25.6-25.6 5.12-66.56-25.6-66.56h-179.2c-25.6 0-40.96 20.48-40.96 40.96v189.44c0 35.84 40.96 56.32 66.56 30.72l51.2-56.32 158.72 168.96c10.24 10.24 25.6 10.24 35.84 0l40.96-40.96c5.12-15.36 5.12-35.84 0-46.080z',
      expand:
        'M491.52 350.72l-148.48-148.48 51.2-51.2c30.72-20.48 10.24-61.44-25.6-61.44h-179.2c-20.48 0-35.84 15.36-35.84 40.96v179.2c0 35.84 40.96 51.2 66.56 25.6l51.2-51.2 148.48 148.48c10.24 10.24 25.6 10.24 35.84 0l40.96-40.96c5.12-10.24 5.12-30.72-5.12-40.96zM532.48 545.28l148.48 148.48-51.2 51.2c-30.72 20.48-10.24 61.44 25.6 61.44h179.2c20.48 0 35.84-15.36 35.84-40.96v-179.2c0-35.84-40.96-51.2-66.56-25.6l-51.2 51.2-148.48-148.48c-10.24-10.24-25.6-10.24-35.84 0l-40.96 40.96c-5.12 10.24-5.12 30.72 5.12 40.96v0z',
      settings:
        'M860.16 355.84l-61.44 40.96c5.12 35.84 5.12 71.68 0 107.52l66.56 35.84c5.12 0 5.12 10.24 5.12 20.48-15.36 51.2-46.080 102.4-81.92 143.36-5.12 5.12-15.36 10.24-20.48 5.12l-66.56-35.84c-25.6 25.6-92.16 51.2-92.16 51.2v71.68c0 10.24-5.12 15.36-15.36 15.36-56.32 10.24-112.64 10.24-163.84 0-10.24 0-15.36-5.12-15.36-15.36v-71.68c0 0-61.44-30.72-92.16-51.2l-61.44 30.72c-10.24 5.12-20.48 5.12-25.6 0-35.84-40.96-66.56-92.16-81.92-143.36 0-10.24 0-20.48 10.24-20.48l61.44-40.96c-5.12-35.84-5.12-71.68 0-107.52l-66.56-35.84c-5.12 0-5.12-10.24-5.12-20.48 15.36-51.2 46.080-102.4 81.92-143.36 5.12-5.12 15.36-10.24 20.48-5.12l66.56 35.84c25.6-25.6 92.16-51.2 92.16-51.2v-76.8c0-10.24 5.12-15.36 15.36-15.36 56.32-10.24 112.64-10.24 163.84 0 10.24 0 15.36 10.24 15.36 15.36v76.8c0 0 66.56 30.72 92.16 51.2l66.56-35.84c5.12-5.12 15.36-5.12 20.48 5.12 35.84 40.96 66.56 87.040 81.92 143.36 0 10.24 0 20.48-10.24 20.48zM512 325.12c-66.56 0-122.88 56.32-122.88 122.88s56.32 122.88 122.88 122.88 122.88-56.32 122.88-122.88-56.32-122.88-122.88-122.88z',
      filter: 'M870.4 775.68h-716.8l281.6-276.48v-271.36l158.72-112.64c0 0 0 0 0 0v384l276.48 276.48z',
    };

    var Icon = function (props) {
      var _a = props.size,
        size = _a === void 0 ? '20px' : _a,
        _b = props.color,
        color = _b === void 0 ? 'var(--epods--color-brand-grey)' : _b,
        _for = props.for,
        icon = props.icon,
        rest = __rest(props, ['size', 'color', 'for', 'icon']);
      var _c = __read(baseui.useStyletron(), 1),
        css = _c[0];
      var styles = {
        svg: {
          display: 'inline-block',
          verticalAlign: props.for === 'checkboxInset' ? 'top' : 'middle',
          transform: 'rotate(180deg) scaleX(-1)',
          minWidth: size,
          minHeight: size,
          width: size,
          height: size,
          padding: '0',
        },
        path: {
          fill: color,
        },
      };
      var nonMaterialIcons = ['settings', 'filter', 'expand', 'collapsed'];
      var viewBoxSize = nonMaterialIcons.includes(icon) ? '75 0 850 850' : '0 0 500 500';
      return React__default['default'].createElement(
        'svg',
        __assign({ className: css(styles.svg), viewBox: viewBoxSize }, rest),
        React__default['default'].createElement('path', { className: css(styles.path), d: ICONS[icon] })
      );
    };

    var Icon$1 = function (props) {
      var svgOptions = svgStyles(props);
      return React__default['default'].createElement(
        baseui.ThemeProvider,
        { theme: Theme },
        props.icon &&
          ICONS.hasOwnProperty(props.icon) &&
          //TODO: Review paddings icon + text
          React__default['default'].createElement(
            'span',
            { style: svgOptions.iconStyles },
            React__default['default'].createElement(Icon, {
              for: props.for,
              icon: props.icon,
              color: props.color || svgOptions.iconColor,
              size: props.size || svgOptions.iconSize,
            })
          )
      );
    };
    var _MIcon$1 = React__default['default'].forwardRef(function (props, ref) {
      var _a = props.size,
        size = _a === void 0 ? 'small' : _a,
        _b = props.color,
        color = _b === void 0 ? 'inherit' : _b,
        icon = props.icon,
        className = props.className,
        rest = __rest(props, ['size', 'color', 'icon', 'className']);
      var defaultIcon = 'epo-icons icon-' + icon;
      var cssClassName = className ? className + ' epo-icons icon-' + icon : defaultIcon;
      var isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
      var sizeDefinition = isPresetSize ? sizes$1[size] : size;
      var isPresetColor = ['validated', 'error', 'warning', 'information'].includes(color);
      var colorDefinition = isPresetColor ? colors$1[color] : color;
      return React__default['default'].createElement(
        'i',
        __assign(
          {
            ref: ref,
            className: cssClassName,
            style: __assign(
              {
                fontSize: sizeDefinition,
                width: sizeDefinition,
                height: sizeDefinition,
                MinWidth: sizeDefinition,
                MinHeight: sizeDefinition,
                MaxWidth: sizeDefinition,
                MaxHeight: sizeDefinition,
                boxSizing: 'content-box',
                color: colorDefinition,
              },
              props.style
            ),
          },
          rest
        )
      );
    });
    var MIcon$1 = React__default['default'].memo(_MIcon$1);
    var NoIcon$1 = React__default['default'].forwardRef(function (props, ref) {
      var _a = props.size,
        size = _a === void 0 ? '18px' : _a,
        color = props.color,
        style = props.style,
        className = props.className,
        rest = __rest(props, ['size', 'color', 'style', 'className']);
      var _b = __read(useStyletron(), 1),
        css = _b[0];
      var isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
      var sizeDefinition = isPresetSize ? sizes$1[size] : size;
      return React__default['default'].createElement(
        'span',
        __assign(
          {
            ref: ref,
            'aria-hidden': 'true',
            className:
              className +
              ' ' +
              css(
                __assign(
                  {
                    width: sizeDefinition,
                    height: sizeDefinition,
                    MinWidth: sizeDefinition,
                    MinHeight: sizeDefinition,
                    MaxWidth: sizeDefinition,
                    MaxHeight: sizeDefinition,
                    boxSizing: 'content-box',
                  },
                  style
                )
              ),
          },
          rest
        )
      );
    });

    // TODO: Review all component conditions and boilerplate code.
    var View$z = function (props) {
      var allowed = props.allowed,
        _a = props.iconColor,
        iconColor = _a === void 0 ? 'var(--epods--color-brand-dark)' : _a,
        iconBefore = props.iconBefore,
        iconAfter = props.iconAfter,
        displayMode = props.displayMode,
        collapsed = props.collapsed,
        bold = props.bold,
        htmlFor = props.htmlFor,
        rest = __rest(props, [
          'allowed',
          'iconColor',
          'iconBefore',
          'iconAfter',
          'displayMode',
          'collapsed',
          'bold',
          'htmlFor',
        ]);
      var _b = __read(styletronReact.useStyletron(), 1),
        css = _b[0];
      var Container = styletronReact.styled('span', linkContainer);
      var ItemContainer = styletronReact.styled('div', itemContainer(!!collapsed));
      var IconAfterContainer = styletronReact.styled('span', iconAfterContainer);
      if (allowed === false) {
        return React__default['default'].createElement(
          Container,
          null,
          props.navLink
            ? // TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
              // <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
              React__default['default'].createElement(React__default['default'].Fragment, null)
            : // @ts-ignore
              React__default['default'].createElement(
                link.StyledLink,
                __assign(
                  {
                    key: props.key || 1,
                    href: props.url,
                    className: css(linkBaseStyleDisabled),
                    tabIndex: props.tabIndex || 0,
                    title: props.title || props.label || '',
                  },
                  rest
                ),
                React__default['default'].createElement(
                  ItemContainer,
                  null,
                  iconBefore &&
                    React__default['default'].createElement(Icon$1, {
                      for: htmlFor,
                      icon: iconBefore,
                      color: iconColor,
                      style: iconBeforeStyles$1(htmlFor, props.label, !!iconAfter),
                    }),
                  props.label ? props.label : props.children,
                  iconAfter && htmlFor == 'sideBar'
                    ? React__default['default'].createElement(
                        IconAfterContainer,
                        { $itemHasLabel: !!props.label },
                        React__default['default'].createElement(Icon$1, { icon: iconAfter, color: iconColor })
                      )
                    : React__default['default'].createElement(Icon$1, { icon: iconAfter, color: iconColor })
                )
              )
        );
      } else {
        var labelIsPresented = props.label || props.children;
        return React__default['default'].createElement(
          Container,
          null,
          props.navLink
            ? // TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
              React__default['default'].createElement(React__default['default'].Fragment, null)
            : // @ts-ignore
              React__default['default'].createElement(
                link.StyledLink,
                __assign(
                  {
                    key: props.key || 1,
                    href: props.url,
                    style: htmlFor === 'sideBar' ? linkSideBarStyle : linkBaseStyle(props),
                    tabIndex: props.tabIndex || 0,
                    title: props.title || props.label || '',
                  },
                  rest
                ),
                React__default['default'].createElement(
                  ItemContainer,
                  null,
                  iconBefore &&
                    React__default['default'].createElement(Icon$1, {
                      for: htmlFor,
                      icon: iconBefore,
                      color: iconColor,
                      style: iconBeforeStyles$1(htmlFor, props.label, !!iconAfter),
                    }),
                  labelIsPresented &&
                    React__default['default'].createElement(
                      'div',
                      { className: htmlFor === 'sideBar' ? css(labelLinkSidebar(!iconAfter)) : undefined },
                      props.label ? props.label : props.children
                    ),
                  iconAfter && htmlFor === 'sideBar'
                    ? React__default['default'].createElement(
                        IconAfterContainer,
                        { $itemHasLabel: !!props.label },
                        React__default['default'].createElement(Icon$1, {
                          icon: iconAfter,
                          color: 'var(--epods--color-brand-blue)',
                          style: !props.label ? { paddingLeft: 0 } : undefined,
                        })
                      )
                    : React__default['default'].createElement(Icon$1, {
                        icon: iconAfter || '',
                        color: 'var(--epods--color-brand-blue)',
                      })
                )
              )
        );
      }
    };

    var Link$2 = function (props) {
      return React__default['default'].createElement(View$z, __assign({}, props));
    };

    var View$A = function (props) {
      var _a = __read(React__default['default'].useState(props.itemSelected), 2),
        selected = _a[0],
        setSelected = _a[1];
      var _b = __read(React__default['default'].useState(props.isExpanded), 2),
        collapsed = _b[0],
        setCollapsed = _b[1];
      var _c = __read(React__default['default'].useState(false), 2),
        hoverCollapsed = _c[0],
        setHoverCollapsed = _c[1];
      var _d = __read(React__default['default'].useState({ status: false, item: '' }), 2),
        hoverItem = _d[0],
        setHover = _d[1];
      var _e = __read(useStyletron(), 1),
        css = _e[0];
      var collapseHandler = function (isExpanded) {
        setCollapsed(isExpanded);
        props.onExpand && props.onExpand(isExpanded || false);
      };
      React.useEffect(
        function () {
          setSelected(props.itemSelected);
          // TODO: fix lint error, disabled for the moment
          // eslint-disable-next-line react-hooks/exhaustive-deps
        },
        [props.itemSelected]
      );
      React.useEffect(
        function () {
          collapseHandler(props.isExpanded);
          // TODO: fix lint error, disabled for the moment
          // eslint-disable-next-line react-hooks/exhaustive-deps
        },
        [props.isExpanded]
      );
      var handleKeyDown = function (e, item) {
        if (e.key === 'Enter') {
          setSelected(item.name);
          return item.action();
        }
      };
      var Item = styletronReact.styled('div', function (_a) {
        var open = _a.open;
        return {
          backgroundColor: open ? 'var(--epods--color-sidebar-hover)' : 'inherit',
          color: 'var(--epods--color-grey-950)',
          ':hover': {
            backgroundColor: 'var(--epods--color-sidebar-hover)',
            borderRight: '4px solid var(--epods--color-sidebar-hover)',
          },
        };
      });
      var hasSubItems =
        props.items &&
        props.items.some(function (item) {
          return item.iconAfter;
        });
      var tabIndex = 1;
      var getItem = function (item, index) {
        var _a = item.wrap,
          ItemWrap = _a === void 0 ? React__default['default'].Fragment : _a,
          _b = item.wrapAnchor,
          ItemWrapAnchor = _b === void 0 ? React__default['default'].Fragment : _b,
          _c = item.wrapProps,
          itemWrapProps = _c === void 0 ? {} : _c,
          tooltip = item.tooltip;
        var Tooltip = React__default['default'].Fragment,
          tooltipProps = {};
        if (!item.wrap && tooltip) {
          Tooltip = StatefulTooltip$1;
          tooltipProps = __assign(
            { anchor: { Anchor: 'span', anchorProps: { style: { display: 'block' } } }, ignoreBoundary: true },
            tooltip
          );
        }
        return item.separator
          ? React__default['default'].createElement('hr', { key: index, className: css(separator(!collapsed)) })
          : React__default['default'].createElement(
              ItemWrap,
              __assign({ key: index }, itemWrapProps),
              React__default['default'].createElement(
                ItemWrapAnchor,
                null,
                React__default['default'].createElement(
                  Tooltip,
                  __assign({}, tooltipProps),
                  React__default['default'].createElement(
                    Item,
                    {
                      className:
                        selected === item.name ? css(sidebarItemSelected(collapsed)) : css(sidebarItem(collapsed)),
                      open: item.subItemsOpen === true,
                      key: item.name,
                      onClick: function () {
                        return item.name ? setSelected(item.name) : null;
                      },
                      tabIndex: tabIndex++,
                      onKeyDown: function (e) {
                        return handleKeyDown(e, item);
                      },
                    },
                    React__default['default'].createElement(Link$2, {
                      bold: true,
                      htmlFor: 'sideBar',
                      collapsed: collapsed || hasSubItems,
                      iconBefore: item.icon,
                      iconAfter: item.iconAfter,
                      label: !collapsed ? '' : item.label,
                      url: item.url,
                      onClick: item.action,
                      iconColor:
                        hoverItem.status && hoverItem.item === item.name
                          ? 'var(--epods--color-background-btn-outline-hover)'
                          : 'var(--epods--color-brand-dark)',
                      title: item.title,
                      tabIndex: -1,
                    })
                  )
                )
              )
            );
      };
      var listItems = function (items) {
        return (
          items &&
          items.map(function (item, index) {
            return item.itemsGroup
              ? React__default['default'].createElement(
                  React__default['default'].Fragment,
                  { key: index },
                  React__default['default'].createElement('hr', { className: css(separator(!collapsed)) }),
                  item.itemsGroup.map(function (item) {
                    return getItem(item, index);
                  }),
                  React__default['default'].createElement('hr', { className: css(separator(!collapsed)) })
                )
              : getItem(item, index);
          })
        );
      };
      return React__default['default'].createElement(
        'div',
        {
          className: collapsed
            ? css(sidebarWrapperExpanded(props.alignItems))
            : css(sidebarWrapperCollapsed(hasSubItems)),
        },
        React__default['default'].createElement(
          'div',
          { className: css(sidebarTitle) },
          collapsed &&
            props.title &&
            React__default['default'].createElement(
              'div',
              null,
              React__default['default'].createElement('h4', { className: css(title) }, props.title),
              React__default['default'].createElement('hr', { className: css(separator(!collapsed)) })
            )
        ),
        props.collapseButtonPosition === 'top' &&
          React__default['default'].createElement(
            'div',
            null,
            props.collapseButton !== false &&
              React__default['default'].createElement(
                'div',
                null,
                React__default['default'].createElement(
                  Item,
                  {
                    className: css(sidebarItem(collapsed)),
                    onClick: function () {
                      return collapseHandler(!collapsed);
                    },
                    onKeyDown: function (e) {
                      return e.key === 'Enter' && collapseHandler(!collapsed);
                    },
                    tabIndex: tabIndex++,
                  },
                  React__default['default'].createElement(Link$2, {
                    htmlFor: 'sideBar',
                    collapsed: collapsed || hasSubItems,
                    iconBefore: !collapsed ? 'navigate_next' : 'navigate_before',
                    label: !collapsed ? '' : props.collapseButtonLabel,
                    iconColor: hoverCollapsed
                      ? 'var(--epods--color-background-btn-outline-hover)'
                      : 'var(--epods--color-brand-dark)',
                    tabIndex: -1,
                  })
                )
              )
          ),
        React__default['default'].createElement(
          'div',
          { id: 'top', className: css(sidebarTopItems) },
          React__default['default'].createElement(
            'div',
            { id: 'list', className: css(sidebarTopList()) },
            listItems(props.items),
            props.children
          )
        ),
        props.collapseButtonPosition === 'bottom' &&
          React__default['default'].createElement(
            'div',
            { id: 'bottom', className: css(sidebarBottomItems) },
            listItems(props.bottomItems),
            props.collapseButton !== false &&
              React__default['default'].createElement(
                'div',
                { className: css(sidbarCollapse) },
                React__default['default'].createElement(
                  Item,
                  {
                    style: sidebarItem(collapsed),
                    onClick: function () {
                      return collapseHandler(!collapsed);
                    },
                    onKeyDown: function (e) {
                      return e.key === 'Enter' && collapseHandler(!collapsed);
                    },
                    tabIndex: tabIndex++,
                  },
                  React__default['default'].createElement(Link$2, {
                    htmlFor: 'sideBar',
                    collapsed: collapsed || hasSubItems,
                    iconBefore: !collapsed ? 'navigate_next' : 'navigate_before',
                    label: !collapsed ? '' : props.collapseButtonLabel,
                    iconColor: hoverCollapsed
                      ? 'var(--epods--color-background-btn-outline-hover)'
                      : 'var(--epods--color-brand-dark)',
                    tabIndex: -1,
                  })
                )
              )
          )
      );
    };
    View$A.defaultProps = {
      collapseButtonLabel: 'Collapse',
      collapseButtonPosition: 'bottom',
    };

    var SidebarLegacy = function (props) {
      return React__default['default'].createElement(View$A, __assign({}, props));
    };

    var headerRootStyles = function (props) {
      return {
        display: 'flex',
        justifyContent: 'space-between',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'var(--epods--color-border)',
        height: 'var(--epods--header-container-height)',
        alignItems: 'center',
        position: 'relative',
        backgroundColor: props.backgroundColor,
        zIndex: props.zIndex,
      };
    };
    var HeaderTitle = styletronReact.styled('h4', {
      marginBottom: '0',
      marginTop: '0',
      fontWeight: 100,
      fontFamily: 'var(--epods--font-base-semibold)',
      marginLeft: 'var(--epods--header-menu-margin-right)',
      paddingRight: '0',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    });

    var HeaderLogo = styled('img', function (_a) {
      var $theme = _a.$theme;
      return {
        height: '100%',
        width: 'auto',
      };
    });
    var HeaderContainer = function (_a) {
      var className = _a.className,
        children = _a.children,
        backgroundColor = _a.backgroundColor,
        zIndex = _a.zIndex,
        rest = __rest(_a, ['className', 'children', 'backgroundColor', 'zIndex']);
      var _b = __read(useStyletron(), 1),
        css = _b[0];
      var cssClass = css(headerRootStyles({ backgroundColor: backgroundColor, zIndex: zIndex }));
      if (className) {
        cssClass = css(headerRootStyles({ backgroundColor: backgroundColor, zIndex: zIndex })) + ' ' + className;
      }
      return React__default['default'].createElement(
        'header',
        __assign({ 'data-epo': 'epo-header-' + version, className: cssClass }, rest),
        children
      );
    };
    var HeaderSubContainerMain = styled('div', function (_a) {
      var $theme = _a.$theme;
      return {
        display: 'flex',
        height: '100%',
        alignItems: 'center',
        flex: 1,
      };
    });
    var HeaderSubContainer = styled('div', function (_a) {
      var $theme = _a.$theme;
      return {
        display: 'flex',
        height: '100%',
        alignItems: 'center',
      };
    });
    var HeaderGlobalMenu = function (_a) {
      var onClickDrawer = _a.onClickDrawer;
      var _b = __read(useStyletron(), 1),
        css = _b[0];
      var onClick = function (event) {
        if (onClickDrawer) {
          onClickDrawer(event);
        }
      };
      return React__default['default'].createElement(
        'button',
        {
          'aria-label': 'Global menu',
          onClick: function (event) {
            return onClick(event);
          },
          className: css({
            border: '0',
            backgroundColor: 'transparent',
            marginLeft: 'var(--epods--header-menu-margin-left)',
            padding: '0',
          }),
        },
        React__default['default'].createElement(MIcon, { icon: 'apps', color: 'var(--epods--header-menu-color)' })
      );
    };
    var View$B = function (props) {
      var logo = props.logo,
        appName = props.appName,
        globalMenu = props.globalMenu,
        onClickGlobalMenu = props.onClickGlobalMenu,
        leftSide = props.leftSide,
        rightSide = props.rightSide,
        _a = props.backgroundColor,
        backgroundColor = _a === void 0 ? 'var(--epods--color-bg)' : _a,
        rest = __rest(props, [
          'logo',
          'appName',
          'globalMenu',
          'onClickGlobalMenu',
          'leftSide',
          'rightSide',
          'backgroundColor',
        ]);
      return React__default['default'].createElement(
        HeaderContainer,
        __assign({ backgroundColor: backgroundColor }, rest),
        React__default['default'].createElement(
          HeaderSubContainerMain,
          null,
          logo &&
            React__default['default'].createElement(HeaderLogo, { alt: 'Logo European Patent Office', src: logo }),
          globalMenu && React__default['default'].createElement(HeaderGlobalMenu, { onClickDrawer: onClickGlobalMenu }),
          appName && React__default['default'].createElement(HeaderTitle, null, appName),
          leftSide
        ),
        React__default['default'].createElement(HeaderSubContainer, null, rightSide)
      );
    };

    var Header = function (props) {
      return React__default['default'].createElement(View$B, __assign({}, props));
    };

    var SplitButton = React__default['default'].forwardRef(function (props, ref) {
      var _a = props.labeledBy,
        labeledBy = _a === void 0 ? 'label' : _a,
        label = props.label,
        icon = props.icon,
        size = props.size,
        _b = props.theme,
        theme = _b === void 0 ? 'primary' : _b,
        _c = props.labelFromOptions,
        labelFromOptions = _c === void 0 ? false : _c,
        _d = props.toogleActionButton,
        toogleActionButton = _d === void 0 ? false : _d,
        onItemSelect = props.onItemSelect,
        onClickActionButton = props.onClickActionButton,
        items = props.items,
        rest = __rest(props, [
          'labeledBy',
          'label',
          'icon',
          'size',
          'theme',
          'labelFromOptions',
          'toogleActionButton',
          'onItemSelect',
          'onClickActionButton',
          'items',
        ]);
      var _e = __read(React__default['default'].useState({}), 2),
        buttonLabel = _e[0],
        setButtonLabel = _e[1];
      var _f = __read(React__default['default'].useState(false), 2),
        selected = _f[0],
        setSelected = _f[1];
      React.useEffect(function () {
        var _a;
        if (labeledBy) {
          setButtonLabel(((_a = props) === null || _a === void 0 ? void 0 : _a.items[0]) || {});
        }
      }, []);
      var _iconB =
        labeledBy === 'icon' || labeledBy === 'icon-label'
          ? {
              iconBefore: (!icon && buttonLabel.icon) || icon,
            }
          : {};
      var _label =
        labeledBy === 'label' || labeledBy === 'icon-label' ? (!label && buttonLabel.label) || label : undefined;
      return React__default['default'].createElement(
        ButtonGroup,
        __assign({}, rest, {
          'aria-label': 'button-group',
          ref: ref,
          theme: theme,
          size: size,
          selected: selected ? [0] : [],
          onClick: function (item, index) {
            if (index == 0) {
              toogleActionButton && setSelected(!selected);
              onClickActionButton && onClickActionButton(selected);
            }
          },
        }),
        React__default['default'].createElement(
          Button,
          __assign({ isSelected: selected, shape: 'first' }, _iconB, { text: _label })
        ),
        React__default['default'].createElement(DropdownButton, {
          buttongroupShape: 'last',
          styleListContainer: {
            width: '110px',
          },
          popoverPlacement: 'bottomRight',
          icon: null,
          onItemSelect: function (_a) {
            var item = _a.item;
            labelFromOptions && setButtonLabel(item);
            onItemSelect && onItemSelect(item);
          },
          items: items,
        })
      );
    });

    var analyseModel = function (modelToAnalyse, updateIfNeeded) {
      var prioTabset = undefined;
      var activeTabset = undefined;
      var rootRow = modelToAnalyse.getRoot();
      // find the tabset that is currently active, and also the first tabset (as fallback)
      modelToAnalyse.visitNodes(function (node) {
        if (!prioTabset && node.getType().toLowerCase() === 'tabset') prioTabset = node;
        if (!activeTabset && node.getType().toLowerCase() === 'tabset' && node.isActive()) {
          activeTabset = node;
        }
      });
      var result = {
        model: modelToAnalyse,
        activeTabset: activeTabset,
        prioTabset: prioTabset,
        rootRow: rootRow,
      };
      return result;
    };
    var cloneModel = function (modelToClone) {
      var saveCurrentJson = modelToClone.model.toJson();
      var clone = __assign({}, modelToClone);
      clone.model = flexlayoutReact.Model.fromJson(saveCurrentJson);
      return clone;
    };
    var stackZAxis = function (modelToAdapt) {
      var targetTabset = modelToAdapt.activeTabset ? modelToAdapt.activeTabset : modelToAdapt.prioTabset;
      var tabsToMove = [];
      var success = false;
      modelToAdapt.model.visitNodes(function (node) {
        var _a;
        console.log(node.getType() + ' is ' + node.getId());
        if (node.getParent()) {
          console.log(' and parent is: ' + node.getParent().getId());
        } else {
          console.log('none');
        }
        if (
          node.getType().toLowerCase() === 'tab' &&
          ((_a = node.getParent()) === null || _a === void 0 ? void 0 : _a.getId()) !== targetTabset.getId()
        ) {
          tabsToMove.push(node);
        }
      });
      tabsToMove.forEach(function (node) {
        var _a;
        var mv = flexlayoutReact.Actions.moveNode(
          node.getId(),
          (_a = targetTabset) === null || _a === void 0 ? void 0 : _a.getId(),
          flexlayoutReact.DockLocation.CENTER,
          -1,
          false
        );
        modelToAdapt.model.doAction(mv);
        success = true;
      });
      if (success) {
        return analyseModel(modelToAdapt.model);
      } else {
        return undefined;
      }
    };
    var stackYAxis = function (modelToAdapt) {
      var activeTabset = modelToAdapt.activeTabset ? modelToAdapt.activeTabset : modelToAdapt.prioTabset;
      var targetRow = modelToAdapt.rootRow;
      var tabSetsToMove = [];
      var success = false;
      if (targetRow) {
        modelToAdapt.model.visitNodes(function (node) {
          console.log(node.getType() + ' is ' + node.getId());
          if (node.getType().toLowerCase() === 'tabset' && node.getId() !== activeTabset.getId()) {
            tabSetsToMove.push(node);
          }
        });
        tabSetsToMove.forEach(function (node) {
          var mv = flexlayoutReact.Actions.moveNode(
            node.getId(),
            targetRow.getId(),
            flexlayoutReact.DockLocation.BOTTOM,
            -1
          );
          console.log(mv);
          console.log('before parent IS ' + node.getParent().getId());
          console.log('node is ');
          // console.log(node.toJson());
          modelToAdapt.model.doAction(mv);
          success = true;
          // targetRow = node.getParent();
          console.log('after parent IS ' + node.getParent().getId());
        });
      }
      if (success) {
        return analyseModel(modelToAdapt.model);
      } else {
        return undefined;
      }
    };
    var migrateModel = function (sourceModel, targetModel) {
      console.log('sourceModel', sourceModel);
      console.log('targetModel', targetModel);
      var actions = [];
      var lastTabSet;
      console.log('migrating model');
      // Which nodes need to be deleted from target?
      targetModel.model.visitNodes(function (node) {
        if (node.getType() === flexlayoutReact.TabNode.TYPE) {
          if (!sourceModel.model.getNodeById(node.getId())) {
            actions.push(flexlayoutReact.Actions.deleteTab(node.getId()));
          }
        } else if (node.getType() === flexlayoutReact.TabSetNode.TYPE) {
          lastTabSet = node;
        }
      });
      // which nodes need to added to the target?
      sourceModel.model.visitNodes(function (node) {
        if (node.getType() === flexlayoutReact.TabNode.TYPE) {
          if (!targetModel.model.getNodeById(node.getId())) {
            // add to the same parent if possible
            var parent_1 = node.getParent();
            if (
              parent_1.getType() === flexlayoutReact.TabSetNode.TYPE &&
              targetModel.model.getNodeById(parent_1.getId())
            ) {
              actions.push(
                flexlayoutReact.Actions.addNode(node, parent_1.getId(), flexlayoutReact.DockLocation.CENTER, -1, false)
              );
            } else {
              // Otherwise add to the last tabset in the model
              if (lastTabSet) {
                actions.push(
                  flexlayoutReact.Actions.addNode(
                    node,
                    lastTabSet.getId(),
                    flexlayoutReact.DockLocation.CENTER,
                    -1,
                    false
                  )
                );
              } else {
                actions.push(
                  flexlayoutReact.Actions.addNode(
                    node,
                    targetModel.model.getRoot().getId(),
                    flexlayoutReact.DockLocation.RIGHT,
                    -1,
                    false
                  )
                );
              }
            }
          }
        }
      });
      actions.forEach(function (action) {
        targetModel.model.doAction(action);
      });
    };

    var createUseMedia = function (effect) {
      return function (query, defaultState) {
        if (defaultState === void 0) {
          defaultState = false;
        }
        var _a = __read(React.useState(defaultState), 2),
          state = _a[0],
          setState = _a[1];
        effect(
          function () {
            var mounted = true;
            var mediaQueryList = window.matchMedia(query);
            var onChange = function () {
              if (!mounted) {
                return;
              }
              setState(Boolean(mediaQueryList.matches));
            };
            mediaQueryList.addListener(onChange);
            setState(mediaQueryList.matches);
            return function () {
              mounted = false;
              mediaQueryList.removeListener(onChange);
            };
          },
          [query]
        );
        return state;
      };
    };
    var useMedia = createUseMedia(React.useEffect);

    var Container = styletronReact.styled('div', {
      display: 'flex',
      flexDirection: 'column',
      width: '100vw',
      height: '100vh',
      overflow: 'auto',
    });
    var Outer = styletronReact.styled('div', {
      height: '100%',
      position: 'relative',
    });
    var Inner = styletronReact.styled('div', {
      left: '10px',
      top: '30px',
      right: '0px',
      bottom: '10px',
      position: 'absolute',
      fontSize: '12px',
      fontFamily: 'Arial, sans-serif',
    });

    var json = {
      global: {
        rootOrientationVertical: false,
      },
      layout: {
        type: 'row',
        weight: 100,
        children: [
          {
            type: 'tabset',
            weight: 50,
            selected: 0,
            children: [
              {
                type: 'tab',
                name: 'Things to try',
                component: 'text',
                config: {
                  text: '<ul><li>drag tabs</li><li>drag splitters</li><li>double click on tab to rename</li><li>double click on tabstrip to maximize</li><li>use the Add button to add another tab</li></ul>',
                  minWidth: 510,
                  minHeight: 350,
                },
              },
            ],
          },
          {
            type: 'tabset',
            weight: 50,
            selected: 0,
            children: [
              {
                type: 'tab',
                name: 'two',
                component: 'text',
                config: {
                  text: '',
                  minWidth: 510,
                  minHeight: 350,
                },
              },
            ],
          },
          {
            type: 'tabset',
            weight: 50,
            selected: 0,
            children: [
              {
                type: 'tab',
                name: 'three',
                component: 'text',
                config: {
                  text: '',
                  minWidth: 510,
                  minHeight: 350,
                },
              },
            ],
          },
        ],
      },
    };
    var templateModel = analyseModel(flexlayoutReact.Model.fromJson(json));
    var EpoFlexlayoutView = function () {
      var _a = __read(React.useState([templateModel]), 1),
        stashedModels = _a[0];
      var _b = __read(
          React.useState(function () {
            return stashedModels[0];
          }),
          2
        ),
        currentModel = _b[0],
        _setCurrentModel = _b[1];
      var _c = __read(React.useState({ height: false, width: false }), 2),
        canvasToggleAbs = _c[0],
        setCanvasToggleAbs = _c[1];
      var _d = __read(React.useState('Z'), 2),
        stackStrategy = _d[0],
        setStackStrategy = _d[1];
      var containerRef = React.useRef(null);
      var layoutRef = React.useRef(null);
      var setCurrentModel = React.useCallback(
        function () {
          // make sure that the current model is always pointing to the last in the stashed list
          _setCurrentModel(stashedModels[stashedModels.length - 1]);
        },
        [stashedModels]
      );
      // If the viewport is too narrow for the current model....
      var isTooNarrow = useMedia('(max-width: ' + currentModel.widthNeeded + 'px)');
      React.useEffect(
        function () {
          console.log('Too narrow: ' + isTooNarrow + ' ' + currentModel.widthNeeded);
          if (isTooNarrow) {
            var modelToAdapt = cloneModel(currentModel);
            // alter current model
            var alteredModel = void 0;
            switch (stackStrategy) {
              case 'X':
                setCanvasToggleAbs({ height: false, width: true });
                break;
              case 'Y':
                alteredModel = stackYAxis(modelToAdapt);
                break;
              case 'Z':
                alteredModel = stackZAxis(modelToAdapt);
                setCanvasToggleAbs({ height: false, width: false });
            }
            // If the adaption was successful, make this altered model the new current
            if (alteredModel) {
              stashedModels.push(alteredModel);
              console.log('Too Switching to NEW model: ' + stashedModels.length);
              setCurrentModel();
            }
          } else if (stackStrategy === 'X') {
            // No need for absolute width anymore
            setCanvasToggleAbs({ height: false, width: false });
          }
        },
        [currentModel, isTooNarrow, setCurrentModel, stackStrategy, stashedModels]
      );
      // is the viewport now wide enough to switch back to the previous model?
      var tooWide = stashedModels.length > 1 ? stashedModels[stashedModels.length - 2].widthNeeded : 9999999999;
      var isTooWide = useMedia('(min-width: ' + tooWide + 'px');
      React.useEffect(
        function () {
          console.log('Too wide: ' + isTooWide + ' ' + tooWide + ' (looking at ' + (stashedModels.length - 2) + ')');
          var widthNeeded = stashedModels.length > 1 ? stashedModels[stashedModels.length - 2].widthNeeded : 9999999999;
          if (isTooWide && widthNeeded < window.innerWidth) {
            console.log('Too Switching BACK to  model: ' + (stashedModels.length - 2));
            if (stashedModels.length < 2) {
              return;
            }
            migrateModel(currentModel, stashedModels[stashedModels.length - 2]);
            stashedModels.pop();
            setCurrentModel();
          }
        },
        [currentModel, isTooWide, setCurrentModel, stashedModels, tooWide]
      );
      // If too short for current model switch to absolute,
      var isTooShort = useMedia('(max-height: ' + currentModel.heightNeeded + 'px)');
      React.useEffect(
        function () {
          if (currentModel) {
            if (!isTooShort) {
              setCanvasToggleAbs({ height: false, width: canvasToggleAbs.width });
              console.log('REL CANVAS :' + currentModel.heightNeeded);
            } else {
              setCanvasToggleAbs({ height: true, width: canvasToggleAbs.width });
              console.log('ABS CANVAS :' + currentModel.heightNeeded);
            }
          }
        },
        [canvasToggleAbs.width, currentModel, isTooShort]
      );
      var factory = function (node) {
        var component = node.getComponent();
        if (component === 'text') {
          return React__default['default'].createElement('div', {
            dangerouslySetInnerHTML: { __html: node.getConfig().text },
          });
        }
      };
      var onAdd = function (event) {
        layoutRef.current.addTabWithDragAndDropIndirect(
          'Add panel<br>(Drag to location)',
          {
            component: 'text',
            name: 'added',
            config: { text: 'i was added', minHeight: 300, minWidth: 400 },
          },
          undefined
        );
      };
      var interceptAction = function (action) {
        console.log(action);
        // when tabs are moved by the user, this can lead to a "divide" whereby a new tabset is created automatically for the tab
        // this new tabset will not have a minimum size and so this needs to be set
        // also for deletion of tabs or addition of nodes, the size may be impacted
        setTimeout(function () {
          console.log('Too timer...');
          stashedModels[stashedModels.length - 1] = analyseModel(currentModel.model);
          setCurrentModel();
        }, 100);
        return action;
      };
      var changeStrategy = function (event) {
        setCanvasToggleAbs({ height: false, width: false });
        setStackStrategy(event.target.value);
      };
      var modelChanged = function (model) {
        console.log('Too model changed');
        console.log(model);
        stashedModels[stashedModels.length - 1] = analyseModel(currentModel.model);
        setCurrentModel();
      };
      var absStyle = {
        height: canvasToggleAbs.height ? currentModel.heightNeeded + 'px' : '100%',
        width: canvasToggleAbs.width ? currentModel.widthNeeded + 'px' : '100%',
      };
      return React__default['default'].createElement(
        Container,
        null,
        React__default['default'].createElement(
          Outer,
          { style: absStyle },
          React__default['default'].createElement('span', null, ' Stacking strategy:'),
          React__default['default'].createElement(
            'select',
            { value: stackStrategy, onChange: changeStrategy },
            React__default['default'].createElement('option', { value: 'X' }, 'X axis'),
            React__default['default'].createElement('option', { value: 'Y' }, 'Y axis'),
            React__default['default'].createElement('option', { value: 'Z' }, 'Z axis')
          ),
          React__default['default'].createElement('button', { onClick: onAdd }, 'Add'),
          React__default['default'].createElement(
            Inner,
            null,
            currentModel &&
              React__default['default'].createElement(flexlayoutReact.Layout, {
                ref: layoutRef,
                onAction: interceptAction,
                onModelChange: modelChanged,
                model: currentModel.model,
                factory: factory,
              })
          )
        )
      );
    };

    var EpoFlexlayout = function (props) {
      return React__default['default'].createElement(EpoFlexlayoutView, __assign({}, props));
    };

    (function (displayModes) {
      displayModes[(displayModes['DISABLE'] = 0)] = 'DISABLE';
      displayModes[(displayModes['HIDE'] = 1)] = 'HIDE';
    })(exports.displayModes || (exports.displayModes = {}));
    var withPermissions = function (WrapperComponent) {
      return /** @class */ (function (_super) {
        __extends(WithAuth, _super);
        function WithAuth() {
          return (_super !== null && _super.apply(this, arguments)) || this;
        }
        WithAuth.prototype.checkPermissions = function () {
          var allowed = this.props.allowed;
          if (allowed === false) {
            return false;
          }
          return true;
        };
        WithAuth.prototype.render = function () {
          var _a = this.props,
            denied = _a.denied,
            displayMode = _a.displayMode,
            _b = _a.allowed,
            rest = __rest(_a, ['denied', 'displayMode', 'allowed']);
          if (!('allowed' in this.props)) {
            return React__default['default'].createElement(WrapperComponent, __assign({}, rest));
          }
          if (this.checkPermissions()) {
            return React__default['default'].createElement(WrapperComponent, __assign({}, rest));
          } else {
            if (displayMode === 0) {
              return React__default['default'].createElement(WrapperComponent, __assign({}, rest, { disabled: true }));
            }
            if (displayMode === 1) {
              return React__default['default'].createElement(React__default['default'].Fragment, null);
            }
            return denied ? denied : null;
          }
        };
        return WithAuth;
      })(React__default['default'].Component);
    };

    var OCComponent = /** @class */ (function (_super) {
      __extends(OCComponent, _super);
      function OCComponent() {
        return (_super !== null && _super.apply(this, arguments)) || this;
      }
      // interface AllowActions
      OCComponent.prototype.render = function () {
        return this.props.children;
      };
      return OCComponent;
    })(React__default['default'].Component);
    var WithAuth = withPermissions(OCComponent);

    Object.defineProperty(exports, 'Column', {
      enumerable: true,
      get: function () {
        return column.Column;
      },
    });
    Object.defineProperty(exports, 'ColumnGroup', {
      enumerable: true,
      get: function () {
        return columngroup.ColumnGroup;
      },
    });
    Object.defineProperty(exports, 'Row', {
      enumerable: true,
      get: function () {
        return row.Row;
      },
    });
    exports.Accordion = Accordion;
    exports.ApplicationNumber = ApplicationNumber$1;
    exports.Avatar = Avatar;
    exports.Badge = Badge;
    exports.BaseProvider = BaseProvider;
    exports.Breadcrumbs = Breadcrumbs$1;
    exports.Button = Button;
    exports.ButtonGroup = ButtonGroup;
    exports.Card = Card;
    exports.Checkbox = Checkbox$1;
    exports.ColorPalette = ColorPalette$1;
    exports.ContextMenu = ContextMenu;
    exports.DataTable = DataTable;
    exports.DataTree = DataTree;
    exports.Datepicker = Datepicker$1;
    exports.Dialog = Dialog;
    exports.DossierInput = DossierInput;
    exports.Drawer = Drawer;
    exports.DrawerSubtitle = DrawerSubtitle;
    exports.DrawerTitle = DrawerTitle;
    exports.Dropdown = Dropdown;
    exports.DropdownButton = DropdownButton;
    exports.EpoFlexlayout = EpoFlexlayout;
    exports.Feedback = Feedback$1;
    exports.FileUpload = FileUpload;
    exports.FormControl = FormControl;
    exports.Header = Header;
    exports.Icon = MIcon;
    exports.Input = Input$1;
    exports.Link = Link$1;
    exports.List = List$1;
    exports.LocaleProvider = LocaleProvider;
    exports.NestedList = NestedList;
    exports.Notification = Notification;
    exports.Paginator = Paginator;
    exports.Panel = Panel$1;
    exports.Popover = Popover;
    exports.ProgressBar = ProgressBar;
    exports.Radio = Radio;
    exports.RadioGroup = RadioGroup;
    exports.Sidebar = Sidebar;
    exports.SidebarLegacy = SidebarLegacy;
    exports.Skeleton = Skeleton$1;
    exports.Slider = Slider;
    exports.Spinner = Spinner$1;
    exports.SplitButton = SplitButton;
    exports.StatefulPopover = StatefulPopover$1;
    exports.StatefulTooltip = StatefulTooltip$1;
    exports.Tab = Tab$1;
    exports.Tabs = Tabs;
    exports.Tag = Tag;
    exports.Textarea = Textarea;
    exports.Theme = Theme$1;
    exports.ThemeColors = ThemeColors$1;
    exports.Toggle = Toggle$1;
    exports.TreeView = TreeView$1;
    exports.WithAuth = WithAuth;
    exports.addTooltip = addTooltip;
    exports.styled = styled;
    exports.useStyletron = useStyletron;
    exports.withPermissions = withPermissions;
    exports.withStyle = withStyle;
    exports.withTooltip = withTooltip;

    Object.defineProperty(exports, '__esModule', { value: true });
  }
);
