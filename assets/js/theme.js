/* ==========================================================================
   theme.js  --  decides between the light and the dark colours.

   This is the only script loaded in <head>, and it is kept tiny on purpose:
   it has to run before the browser draws anything, otherwise someone who
   uses dark mode sees a white page for a moment on every click.

   Order of preference:
     1. what the visitor picked with the button last time (localStorage)
     2. the light/dark setting of their computer or phone
   The button itself is wired up later, in block 1 of main.js.
   ========================================================================== */

var savedTheme = null;

// localStorage can be blocked (private windows, strict settings), and
// reading it then throws an error. The site should still load.
try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {
  savedTheme = null;
}

var systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
var startTheme = savedTheme || (systemDark ? "dark" : "light");

// data-bs-theme is Bootstrap's own switch: its components (forms, tables,
// carousel, the hamburger icon) change with it, and style.css swaps my
// colour variables using the same attribute.
document.documentElement.setAttribute("data-bs-theme", startTheme);

// Marks that JavaScript works. style.css only shows the theme button and
// only hides the logo text for the typing effect when this class is there.
document.documentElement.classList.add("js");
