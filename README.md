# Folio Duet

A static English and Arabic portfolio with right-to-left layouts and a filterable project gallery.

![Folio Duet showing a sample print collection and project filters](preview.png)

## Preview

Open **index.html** directly in a modern browser. No build step, account, web fonts or backend is required. Select **Web** to show the sample gallery project, then switch to **AR**. The filter stays active as the page switches direction.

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
