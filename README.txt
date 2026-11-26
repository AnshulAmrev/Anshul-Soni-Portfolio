ANSHUL SONI — PORTFOLIO WEBSITE
================================

PREVIEW
  Double-click index.html to open it in your browser.
  (For the best result, use VS Code's "Live Server" extension or any local server.)

EDIT CONTENT  →  open content.js
  Everything on the site lives there: hero text, impact numbers, projects,
  skills, experience, certifications, blog posts, beyond-work cards, contact.
  Copy a { ... } block to add an item, delete one to remove it. Save + refresh.

CHANGE COLOURS  →  top of styles.css (the :root section)
REPLACE PHOTO / RESUME  →  put new files in assets/ with the same names
  (or change the file names in content.js)

CONTACT FORM
  Works now by opening the visitor's email app.
  To receive messages directly: create a free form at formspree.io,
  paste the form ID into content.js → contact.formspreeId,
  and set contact.formMode to "formspree".

PUBLISH FREE ON GITHUB PAGES
  1. Create a repo named AnshulAmrev.github.io
  2. Upload all files in this folder (keep the assets folder)
  3. Settings → Pages → Deploy from branch → main → / (root)
  4. Your site goes live at https://AnshulAmrev.github.io

KEYBOARD SHORTCUT
  Ctrl + K (⌘ + K on Mac) opens quick search across sections and projects.


COMPANY / COLLEGE LOGOS
-----------------------
Logos live in assets/brand/. Microsoft, Informatica and your college logos are included.
college, the logos are included (informatica.png, mmu.png). To change one, replace the file (or change the
"logo" path in content.js to match your file name). Until a file is there, a
coloured initials badge is shown automatically.

CERTIFICATION BADGES
--------------------
Badges are drawn automatically from the "level" and "badge" fields in content.js.
To use an official badge image instead, save it in assets/certs/ and add
image: "assets/certs/<file>.png" to that certification.

HOME-SCREEN TECH LOGOS
----------------------
The floating logos are the official Microsoft product icons (Power Platform,
Dynamics 365 and Azure icon sets), saved in assets/tech/. Edit the heroLogos
list in content.js to change, reorder or add logos.


LINK PREVIEW (when you share the site link)
-------------------------------------------
The preview picture is assets/og-image.jpg (1200 x 630). To change it, replace that file with
another 1200 x 630 image of the same name.
The title, description and picture address are in index.html, in the lines starting <meta property="og:...">.
Previews only work once the site is online. When it is, replace https://anshulamrev.github.io/
in those lines with your real address, then test it at https://www.linkedin.com/post-inspector/
