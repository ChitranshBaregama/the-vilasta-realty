# The Vilasta Realty: website design sample

Property website for client review, in the client's chosen theme (A, Evening).
All properties, prices and pictures are examples, and the forms do not send anything unless the visitor uses WhatsApp.

- Live sample: https://chitranshbaregama.github.io/the-vilasta-realty/
- Starting values for contacts, cities, front pictures, pop-up timings and sample listings: `data.js`
- Words on each page: in the page itself. Parts marked `data-t` can be changed in the admin panel
- `sell.html` is for owners, `corporate.html` is Corporate Land Solutions
- `admin.html` (`admin.js`, `admin.css`) controls properties, enquiries, home page, pop-up, contacts, cities and page text. It is a demo: no login, and it saves only in that browser. All saving goes through `commit()` in `admin.js`, ready for a backend

After changing a CSS or JS file, change `?v=` in every HTML page so browsers load the new version.

Plain HTML, CSS and JavaScript, with no build step.
