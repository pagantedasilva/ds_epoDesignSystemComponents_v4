/**
 * Fire a keyBoard event. IE11 does not support keyboardEvent() constructor
 * @param {element} el 
 * @param {typeArg} type 
 * @param {keyCode} keyCode 
 */
function triggerKeyboardEvent(el, type, keyCode) {
    if ((navigator.userAgent.indexOf("MSIE") != -1) || (!!document.documentMode == true)) {// IE 11
        var e = document.createEvent('HTMLEvents');
        e.keyCode = keyCode;
        e.initEvent(type, false, true);
        el.dispatchEvent(e);
    } else {
        el.dispatchEvent(new KeyboardEvent(type, { keyCode: keyCode }));
    }
};

