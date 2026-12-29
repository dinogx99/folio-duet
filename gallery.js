// Each pair contains English first and Arabic second.
const labels = {
  "hero-subtitle": ["Independent design & development", "تصميم وتطوير مستقل"],
  "hero-title": ["Tools for small studios", "أدوات للاستوديوهات الصغيرة"],
  "hero-body": ["I build simple ways to plan a shoot, organize a collection and share finished work.", "أصمّم أدوات لتخطيط جلسات التصوير وتنظيم المجموعات وعرض الأعمال."],
  "hero-primary": ["Browse projects", "تصفح المشاريع"],
  "signal-status": ["Studio notes", "ملاحظات الاستوديو"],
  "signal-label": ["Demo", "نموذج"],
  "manual-label": ["Collection", "المجموعة"],
  "manual-counter": ["24", "٢٤"],
  "manual-caption": ["Prints to catalog", "لوحة للفهرسة"],
  "auto-label": ["Published", "تم النشر"],
  "auto-counter": ["18", "١٨"],
  "auto-caption": ["Online exhibits", "معرضاً رقمياً"],
  "queue-label": ["Current edition", "الإصدار الحالي"],
  "queue-caption": ["75% of the collection is online.", "نُشر ٧٥٪ من المجموعة."],
  "projects-subtitle": ["Archive", "الأرشيف"],
  "projects-title": ["Selected work", "أعمال مختارة"],
  "projects-body": ["Filter the collection by discipline.", "اختر مجالاً لتصفية الأعمال."]
};

const categories = {
  all: ["All", "الكل"],
  web: ["Web", "ويب"],
  tools: ["Tools", "أدوات"]
};

const projects = [
  {category: "web", title: ["Paper Index", "فهرس الورق"],
   summary: ["A searchable gallery of limited edition prints.", "معرض قابل للبحث للمطبوعات محدودة الإصدار."]},
  {category: "tools", title: ["Light List", "قائمة الضوء"],
   summary: ["A shot planner that groups scenes by lighting setup.", "مخطط يجمع المشاهد بحسب إعدادات الإضاءة."]},
  {category: "tools", title: ["Frame Desk", "مكتب الإطارات"],
   summary: ["A calculator for print sizes and frame margins.", "حاسبة لأحجام المطبوعات وهوامش الإطارات."]}
];

const byId = id => document.getElementById(id);
let language = 0;
let filter = "all";

function element(tag, text, style = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = style;
  return node;
}

function render() {
  document.documentElement.lang = language ? "ar" : "en";
  document.documentElement.dir = document.body.dir = language ? "rtl" : "ltr";
  byId("lang-toggle").textContent = language ? "EN" : "AR";
  for (const [id, pair] of Object.entries(labels)) byId(id).textContent = pair[language];

  const filters = byId("project-filters");
  filters.replaceChildren();
  for (const [key, pair] of Object.entries(categories)) {
    const button = element("button", pair[language], "filter-chip");
    button.setAttribute("aria-pressed", String(filter === key));
    button.onclick = () => {
      filter = key;
      render();
      filters.querySelector('[aria-pressed="true"]').focus({preventScroll: true});
    };
    filters.append(button);
  }

  const grid = byId("project-grid");
  grid.replaceChildren();
  for (const project of projects) {
    if (filter !== "all" && project.category !== filter) continue;
    const card = element("article", "", "project-card");
    card.append(element("span", categories[project.category][language], "eyebrow"),
                element("h3", project.title[language]), element("p", project.summary[language]));
    grid.append(card);
  }
}

byId("lang-toggle").onclick = () => {
  language = 1 - language;
  render();
};
render();
