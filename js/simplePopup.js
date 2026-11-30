/*
* File: simplePopup.js
* Version: 2.0.0
* Description: Create a simple popup to display content (vanilla JavaScript, no dependencies)
* Author: 9bit Studios
* Copyright 2012, 9bit Studios
* http://www.9bitstudios.com
* Free to use and abuse under the MIT license.
* http://www.opensource.org/licenses/mit-license.php
*/

(function (window, document) {

    var FAST = 200, SLOW = 600; // same durations as jQuery's "fast" / "slow"

    function fade(el, from, to, duration, done) {
        el.style.display = 'block';
        var anim = el.animate([{ opacity: from }, { opacity: to }], duration);
        anim.onfinish = function () {
            el.style.opacity = to;
            if (to === 0) el.style.display = 'none';
            if (done) done();
        };
    }

    // Usage: simplePopup(element | selector, { centerPopup, open, closed })
    function simplePopup(target, options) {

        var popup = typeof target === 'string' ? document.querySelector(target) : target;
        if (!popup) throw new Error('simplePopup: element "' + target + '" not found');

        var settings = Object.assign({
            centerPopup: true,
            open: function () {},
            closed: function () {}
        }, options);

        // background is shared by all popups; only add it once
        var background = document.querySelector('.simplePopupBackground');
        if (!background) {
            background = document.createElement('div');
            background.className = 'simplePopupBackground';
            document.body.insertBefore(background, document.body.firstChild);
        }

        var close = popup.querySelector('.simplePopupClose');
        if (!close) {
            close = document.createElement('div');
            close.className = 'simplePopupClose';
            close.textContent = 'X';
            popup.insertBefore(close, popup.firstChild);
        }

        function positionPopup() {
            var topPos = (window.innerHeight / 2) - (popup.offsetHeight / 2);
            var leftPos = (window.innerWidth / 2) - (popup.offsetWidth / 2);
            if (topPos < 30) topPos = 30;

            popup.style.position = 'absolute';
            popup.style.top = topPos + 'px';
            popup.style.left = leftPos + 'px';
        }

        function onResize() {
            if (settings.centerPopup) positionPopup();
        }

        function hidePopup() {
            close.removeEventListener('click', hidePopup);
            background.removeEventListener('click', hidePopup);
            window.removeEventListener('resize', onResize);

            fade(background, 0.7, 0, FAST);
            fade(popup, 1, 0, FAST, settings.closed);
        }

        close.addEventListener('click', hidePopup);
        background.addEventListener('click', hidePopup);
        window.addEventListener('resize', onResize);

        fade(background, 0, 0.7, FAST);
        fade(popup, 0, 1, SLOW, settings.open);
        if (settings.centerPopup) positionPopup(); // after fade() so the popup is displayed and has a size

        return { close: hidePopup };
    }

    window.simplePopup = simplePopup;

})(window, document);
