# <img src="assets/readme/icon.svg" width="36" alt="Folio Duet icon"> Folio Duet

Build a static portfolio in English and Arabic. Readers can switch direction without losing the selected project filter.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/hero.svg">
  <img src="assets/readme/hero.gif" width="100%" alt="English project cards switch to Arabic and right-to-left alignment.">
</picture>

## Try the language switch

1. Open [index.html](index.html) from a downloaded copy in a browser. No install or server is needed.
2. Select **Web** to isolate the print gallery.
3. Press **AR**. The layout moves right to left and the same project remains selected. Press **EN** to switch back.

![Folio Duet showing a sample print collection and project filters](preview.png)

## Choose what to edit

| File | Responsibility |
| --- | --- |
| [index.html](index.html) | Brand and page metadata |
| [gallery.js](gallery.js) | Translation pairs, categories and projects |
| [style.css](style.css) | Colors, progress width and responsive layout |

## Make it yours

1. Replace the brand and page description in **index.html**.
2. Edit **labels** in **gallery.js**. Each pair contains English first and Arabic second.
3. Add a project to the **projects** array. Use a category key defined in **categories**.

~~~js
{
  category: "tools",
  title: ["Print Planner", "مخطط الطباعة"],
  summary: ["Plan a print run by paper size.", "خطط للطباعة حسب حجم الورق."]
}
~~~

4. Adjust the colors in **style.css**. If you change the fictional studio counts, update the progress width in **.queue-bar** as well.

## Publish

Copy **index.html**, **gallery.js** and **style.css** to the same directory on a static host. The sample projects and studio counts are fictional. Everything in these files is public. This edition has no dashboard, tracking, uploads, contact form or data collection.

[Static banner](assets/readme/hero.svg)
