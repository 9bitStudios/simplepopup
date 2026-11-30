SimplePopup.js
===========

A lightweight responsively-behaving popup in plain JavaScript (no jQuery or other dependencies), without all of the extra junk.

All you have to do is give a container element the CSS class of .simplePopup. Then on whatever event you like simply call simplePopup with this element (or a selector for it).

```javascript
document.querySelector('a.show1').addEventListener('click', function () {
    simplePopup('#pop1');
});
```

You can do this for as many different elements as you like...

```javascript
document.querySelector('a.show1').addEventListener('click', function () {
    simplePopup('#pop1');
});

document.querySelector('a.show2').addEventListener('click', function () {
    simplePopup(document.getElementById('pop2'), { centerPopup: false });
});
```

`simplePopup()` returns an object with a `close()` method if you need to close the popup from code.

### Options

Below is a listing of options you can set....

| Option | Value | Default Value | Description | Example |
| --- | --- | --- | --- | --- |
| centerPopup | Boolean | true | This setting configures whether the popup is dynamically centered in the viewport when opened | centerPopup: false |
| open | Function | function() { } | Callback function that fires when popup is opened | open: function() { console.log("Menu opened"); } |
| closed | Function | function() { } | Callback function that fires when popup is closed | closed: function() { console.log("Menu closed"); } |
