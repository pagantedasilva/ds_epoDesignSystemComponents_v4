/**
 * Fire a keyBoard event. IE11 does not support keyboardEvent() constructor
 * @param {element} el 
 * @param {typeArg} type 
 * @param {property} property 
 * @param {keyCode} keyValue 
 */
function triggerKeyboardEvent(el, type, property, keyValue) {
    if ((navigator.userAgent.indexOf("MSIE") != -1) || (!!document.documentMode == true)) {// IE 11
        var e = document.createEvent('HTMLEvents');
        if (property === 'keyCode')
            e.keyCode = keyValue;
        else if (property === 'key')
            e.key = keyValue
        e.initEvent(type, false, true);
        el.dispatchEvent(e);
    } else {
        el.dispatchEvent(new KeyboardEvent(type, { [property]: keyValue }));
    }
};
