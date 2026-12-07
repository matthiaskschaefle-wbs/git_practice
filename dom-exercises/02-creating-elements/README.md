# DOM API: Creating Elements

WBS Coding School, Chapter 2: The Browser. Starter files from the WBS Playground.

Open `index.html` with Live Server and work in `script.js`.

## Instructions

Build the whole page from scratch with JavaScript (`index.html` only has an empty `body`). Apply every style with `element.style`.

1. **HTML structure**
   - A `header` (class `header`) with a `nav` (class `nav`) inside it.
   - Inside the `nav`: an `a` with class `logo` and the text "Coffee Shop".
   - A `ul` with class `nav-list` holding four `li` (class `nav-item`), each with an `a`: "Home", "Menu", "About", "Contact".
2. **Hero section**
   - A `section` with class `hero`, containing a `div` with class `hero-content`.
   - Inside the div: `h1` "Welcome to Our Coffee Shop", `p` "Enjoy the best coffee in town.", `a` with class `btn` "Explore Our Menu".
3. **Footer**
   - A `footer` with class `footer` and a `p`: "© 2024 Coffee Shop. All rights reserved."
4. **Styles with `element.style`**
   - `.header`: background-color `#fff`, box-shadow `0 2px 4px rgba(0, 0, 0, 0.1)`, padding `1rem 0`
   - `.nav`: display `flex`, justify-content `space-between`, align-items `center`, max-width `1200px`, margin `0 auto`, padding `0 1rem`
   - `.logo`: font-size `1.5rem`, font-weight `bold`, color `#333`, text-decoration `none`
   - `.nav-list`: display `flex`, list-style `none`
   - `.nav-item`: margin-left `1.5rem`
   - `.nav-item a`: text-decoration `none`, color `#333`, font-weight `bold`
   - `.hero`: height `560px`, background `url("https://images.pexels.com/photos/2907301/pexels-photo-2907301.jpeg?auto=compress&cs=tinysrgb&w=640&h=853&dpr=1") no-repeat center center/cover`, color `#fff`
   - `.hero-content`: max-width `600px`, height `100%`, display `flex`, flex-direction `column`, justify-content `space-around`, align-items `center`, text-align `center`
   - `.hero-content h1`: font-size `2.5rem`, margin-bottom `1rem`
   - `.hero-content p`: font-size `1.2rem`, margin-bottom `2rem`
   - `.btn`: background-color `#333`, color `#fff`, padding `0.75rem 1.5rem`, text-decoration `none`, border-radius `5px`, transition `background-color 0.3s ease`
   - `.btn:hover`: background-color `#555` (tip: use a `mouseover` and a `mouseout` event)
   - `.footer`: background-color `#333`, color `#fff`, text-align `center`, padding `1rem 0`, margin-top `auto`
