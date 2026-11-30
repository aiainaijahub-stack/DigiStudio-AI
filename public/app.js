
// DigiStudio AI - Main Application

const products = [
  ["📚", "Ebooks", "Digital books and guides"],
  ["📝", "Workbooks", "Exercises and practical guides"],
  ["📋", "Templates", "Editable business templates"],
  ["🎓", "Mini Courses", "Lessons and training materials"],
  ["🎁", "Product Bundles", "Combine products into packages"],
  ["🎨", "Product Design", "Covers and page layouts"],
  ["📅", "Planners", "Daily, weekly and monthly planners"],
  ["💰", "Financial Trackers", "Budgets and expense trackers"],
  ["🏢", "Business Plans", "Business plans and proposals"],
  ["📱", "Social Media Kits", "Content calendars and captions"],
  ["🍲", "Recipe Books", "Recipes and meal plans"],
  ["📖", "Study Guides", "Learning and revision materials"],
  ["🧩", "Activity Books", "Puzzles and activities"],
  ["📊", "Reports", "Professional reports and research"],
  ["💌", "Invitations", "Cards and digital invitations"],
  ["🎯", "Checklists", "Practical step-by-step checklists"],
  ["🖥️", "Presentation Slides", "Slides and teaching materials"],
  ["✨", "Custom Product", "Describe any product you want"]
];

const workspace = document.getElementById("workspaceSection");
const productsContainer = document.querySelector(".products");
const savedList = document.getElementById("savedProjectsList");

// Navigation
function showSection(page) {
  const sections = {
    dashboard: ["dashboardSection", "productsSection"],
    products: ["productsSection"],
    saved: ["savedSection"],
    design: ["designSection"]
  };

  document.querySelectorAll(
    "#dashboardSection, #productsSection, #savedSection, #designSection, #workspaceSection"
  ).forEach(section => {
    section.style.display = "none";
  });

  (sections[page] || sections.dashboard).forEach(id => {
    const section = document.getElementById(id);
    if (section) section.style.display = "block";
  });

  document.querySelectorAll("#mainNavigation button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("#mainNavigation button").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.page);
  });
});

// Product library
function displayProducts() {
  productsContainer.innerHTML = "";

  products.forEach(([emoji, name, description]) => {
    const card = document.createElement("div");
    card.className = "product";
    card.dataset.name = name.toLowerCase();

    card.innerHTML = `
      <div class="emoji">${emoji}</div>
      <h3>${name}</h3>
      <p>${description}</p>
    `;

    card.addEventListener("click", () => {
      openWorkspace(name);
    });

    productsContainer.appendChild(card);
  });
}

// Product search
document.getElementById("productSearch")
  .addEventListener("input", event => {
    const query = event.target.value.toLowerCase();

    document.querySelectorAll(".product").forEach(card => {
      card.style.display = card.dataset.name.includes(query)
        ? "block"
        : "none";
    });
  });

// Open product workspace
function openWorkspace(productName) {
  workspace.style.display = "block";

  workspace.innerHTML = `
    <button class="btn btn-secondary" id="backToProducts">
      ← Back to Products
    </button>

    <h2 style="margin-top:20px;">Create ${productName}</h2>

    <p>Tell us about the digital product you want to create.</p>

    <form id="productForm">
      <label>Product title</label>
      <input id="productTitle" required
        placeholder="Enter your product title"
        style="width:100%;padding:12px;margin:8px 0 15px;border:1px solid #ddd;border-radius:8px;">

      <label>Problem your product solves</label>
      <textarea id="productProblem" required
        placeholder="Describe the problem..."
        style="width:100%;padding:12px;margin:8px 0 15px;border:1px solid #ddd;border-radius:8px;min-height:90px;"></textarea>

      <label>Target audience</label>
      <input id="productAudience" required
        placeholder="Who will use this product?"
        style="width:100%;padding:12px;margin:8px 0 15px;border:1px solid #ddd;border-radius:8px;">

      <label>Design style</label>
      <select id="productStyle"
        style="width:100%;padding:12px;margin:8px 0 20px;border:1px solid #ddd;border-radius:8px;">
        <option>Modern and professional</option>
        <option>Minimalist</option>
        <option>Colourful and creative</option>
        <option>Elegant and premium</option>
        <option>Simple and educational</option>
      </select>

      <button class="btn" type="submit">
        Save Product Details
      </button>
    </form>

    <div id="productMessage" style="margin-top:15px;"></div>
  `;

  document.getElementById("backToProducts")
    .addEventListener("click", () => {
      workspace.style.display = "none";
      showSection("products");
    });

  document.getElementById("productForm")
    .addEventListener("submit", event => {
      event.preventDefault();

      const details = {
        type: productName,
        title: document.getElementById("productTitle").value.trim(),
        problem: document.getElementById("productProblem").value.trim(),
        audience: document.getElementById("productAudience").value.trim(),
        design: document.getElementById("productStyle").value,
        pages: []
      };

      const savedProduct = DigiStudioEditor.saveProduct(details);

      displaySavedProjects();
      showPageEditor(savedProduct);
    });

  workspace.scrollIntoView({ behavior: "smooth" });
}

// Escape text before inserting it into HTML
function escapeHTML(value) {
  const element = document.createElement("div");
  element.textContent = value || "";
  return element.innerHTML;
}

// Saved projects
function displaySavedProjects() {
  const saved = DigiStudioEditor.getProducts();

  savedList.innerHTML = "";

  if (saved.length === 0) {
    savedList.textContent = "You have no saved projects yet.";
    return;
  }

  saved.forEach(product => {
    const item = document.createElement("div");

    item.style.cssText =
      "padding:15px;margin:12px 0;border:1px solid #e5eaf1;border-radius:9px;";

    const title = document.createElement("h3");
    title.textContent = product.title;

    const type = document.createElement("p");
    type.textContent = product.type;

    const viewButton = document.createElement("button");
    viewButton.textContent = "Open Project";
    viewButton.className = "btn";

    viewButton.addEventListener("click", () => {
      showPageEditor(product);
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete Project";
    deleteButton.className = "btn";
    deleteButton.style.cssText =
     "margin:8px 0 0 8px;background:#b42318;";

    deleteButton.addEventListener("click", () => {
      if (confirm("Delete this saved project?")) {
        DigiStudioEditor.deleteProduct(product.id);
        displaySavedProjects();
      }
    });

    item.append(title, type, viewButton, deleteButton);
    savedList.appendChild(item);
  });
}
// DigiStudio Product Outline Builder

function generateProductOutline(product) {
  const type = (product.type || "").toLowerCase();

  let outline = [];

  if (type === "ebooks") {
    outline = [
      "Introduction",
      "Understanding the Problem",
      "Why This Problem Happens",
      "Practical Solutions",
      "Step-by-Step Action Plan",
      "Common Mistakes to Avoid",
      "Conclusion and Next Steps"
    ];
  } else if (type === "workbooks") {
    outline = [
      "Introduction",
      "How to Use This Workbook",
      "Exercise 1: Understanding Your Situation",
      "Exercise 2: Planning Your Solution",
      "Exercise 3: Taking Action",
      "Progress Review",
      "Final Action Plan"
    ];
  } else if (type === "product bundles") {
    outline = [
      "Main Guide",
      "Quick Start Checklist",
      "Practical Worksheet",
      "Tracking Template",
      "Instructions for Using the Bundle"
    ];
  } else if (type === "financial trackers") {
    outline = [
      "Getting Started",
      "Income Records",
      "Expense Records",
      "Budget Tracker",
      "Profit and Loss Summary",
      "Monthly Review"
    ];
  } else {
    outline = [
      "Introduction",
      "How to Use This Product",
      "Main Section 1",
      "Main Section 2",
      "Practical Action Steps",
      "Review and Next Steps"
    ];
  }

  return outline;
      }
// Product page editor

function showPageEditor(product) {
  if (!product.pages) {
    product.pages = [];
  }

  workspace.style.display = "block";

  document.querySelectorAll(
    "#dashboardSection, #productsSection, #savedSection, #designSection"
  ).forEach(section => {
    section.style.display = "none";
  });

  workspace.innerHTML = `
    <button class="btn btn-secondary" id="backToProjects">
      ← Back to Projects
    </button>

    <h2 style="margin-top:20px;">📖 Edit Your Product</h2>

    <p><strong>${escapeHTML(product.title)}</strong></p>
    <button class="btn" id="generateOutlineButton">
  Generate Product Outline
</button>
<button class="btn btn-secondary" id="addOutlinePagesButton" style="margin-top:10px;">
  Add Outline Sections as Pages
</button>
<div id="productOutline" style="margin:15px 0;"></div>

    <div id="pageList" style="margin:15px 0;"></div>

    <button class="btn" id="addPageButton">
      + Add New Page
    </button>

    <div id="pageEditor" style="margin-top:20px;"></div>

    <button class="btn" id="savePagesButton"
      style="margin-top:15px;">
      Save All Pages
    </button>

    <p id="saveMessage" style="margin-top:12px;"></p>
  `;

  document.getElementById("backToProjects")
    .addEventListener("click", () => {
      workspace.style.display = "none";
      showSection("saved");
    });

  const pageList = document.getElementById("pageList");
  const pageEditor = document.getElementById("pageEditor");
const generateOutlineButton = document.getElementById("generateOutlineButton");
const productOutline = document.getElementById("productOutline");
const addOutlinePagesButton = document.getElementById("addOutlinePagesButton");

addOutlinePagesButton.addEventListener("click", () => {
  const outline = generateProductOutline(product);
  let added = 0;

  outline.forEach(section => {
    const exists = product.pages.some(
      page => page.title === section
    );

    if (!exists) {
      DigiStudioPages.addPage(product, section, "");
      added++;
    }
  });

  renderPages();

  pageEditor.textContent =
    added > 0
      ? `${added} outline pages added. Open each page to edit it, then save.`
      : "These outline pages already exist.";
});
generateOutlineButton.addEventListener("click", () => {
  const outline = generateProductOutline(product);

  productOutline.innerHTML = "";

  const heading = document.createElement("h3");
  heading.textContent = "Suggested Product Outline";
  productOutline.appendChild(heading);

  outline.forEach((section, index) => {
    const item = document.createElement("p");
    item.textContent = `${index + 1}. ${section}`;
    productOutline.appendChild(item);
  });
});
  function renderPages() {
    pageList.innerHTML = "";

    if (product.pages.length === 0) {
      pageList.textContent = "No pages added yet. Add your first page.";
      return;
    }

    product.pages.forEach((page, index) => {
      const button = document.createElement("button");
      button.textContent = `Page ${index + 1}: ${page.title}`;
      button.className = "btn btn-secondary";
      button.style.margin = "5px 5px 5px 0";

      button.addEventListener("click", () => {
        editPage(page);
      });

      pageList.appendChild(button);
    });
  }

  
function editPage(page) {
  if (!page.layout) page.layout = "standard";

  const layoutOptions = {
    "Ebooks": [
      ["standard", "Reading page"],
      ["chapter", "Chapter opener"],
      ["quote", "Quote page"],
      ["section", "Section divider"]
    ],
    "Workbooks": [
      ["standard", "Reading page"],
      ["exercise", "Exercise page"],
      ["worksheet", "Worksheet"],
      ["reflection", "Reflection page"]
    ],
        "Templates": [
      ["standard", "Standard document"],
      ["business-document", "Business document"],
      ["proposal", "Business proposal"],
      ["invoice", "Invoice"],
      ["checklist", "Checklist"]
    ],
    "Planners": [
      ["standard", "Notes page"],
      ["daily", "Daily planner"],
      ["weekly", "Weekly planner"],
      ["tracker", "Tracker page"]
    ],
    "Financial Trackers": [
      ["standard", "Notes page"],
      ["budget", "Budget summary"],
      ["tracker", "Tracker page"],
      ["table", "Table layout"]
    ],
    "Presentation Slides": [
      ["slide", "Title slide"],
      ["standard", "Content slide"],
      ["quote", "Quote slide"]
    ]
  };

  const options = layoutOptions[product.type] || [
    ["standard", "Standard page"],
    ["chapter", "Heading page"],
    ["section", "Section divider"],
    ["table", "Structured page"]
  ];

  pageEditor.innerHTML = `
    <h3>Design Your Page</h3>

    <label>Page title</label>
    <input id="pageTitle"
      value="${escapeHTML(page.title)}"
      style="width:100%;padding:12px;margin:8px 0;">

    <label>Page content</label>
    <textarea id="pageContent"
      style="width:100%;min-height:180px;padding:12px;margin:8px 0;">${escapeHTML(page.content)}</textarea>

    <label>Choose page layout</label>
    <select id="pageLayout"
      style="width:100%;padding:12px;margin:8px 0 15px;border:1px solid #ddd;border-radius:8px;">
      ${options.map(([value, label]) =>
        `<option value="${value}" ${page.layout === value ? "selected" : ""}>${label}</option>`
      ).join("")}
    </select>

    <h3>Live Page Preview</h3>

    <div id="interiorPreview"
      style="min-height:300px;max-width:600px;margin:10px auto;padding:28px;background:white;border:1px solid #ddd;box-shadow:0 3px 12px #0001;">
      <h2 id="previewTitle"></h2>
      <div id="previewContent"
        style="white-space:pre-wrap;line-height:1.8;"></div>
      <div id="previewExtra"></div>
    </div>
    <button class="btn" id="generatePageContentButton"
      style="background:#157347;margin-bottom:10px;">
      Generate Page Content
    </button>
    <button class="btn" id="updatePageButton">
      Update Page
    </button>

    <button class="btn" id="deletePageButton"
      style="background:#b42318;margin-top:8px;">
      Delete Page
    </button>
  `;

  const titleInput = document.getElementById("pageTitle");
  const contentInput = document.getElementById("pageContent");
  const layoutInput = document.getElementById("pageLayout");

  function updatePreview() {
    const title = titleInput.value.trim() || "Your Page Title";
    const content = contentInput.value || "Your page content will appear here.";

    const preview = document.getElementById("interiorPreview");
    const previewTitle = document.getElementById("previewTitle");
    const previewContent = document.getElementById("previewContent");
    const extra = document.getElementById("previewExtra");

    previewTitle.textContent = title;
    previewContent.textContent = content;
    extra.innerHTML = "";

    preview.style.background = "#ffffff";
    preview.style.color = "#263238";
    preview.style.borderTop = "1px solid #ddd";
    previewTitle.style.textAlign = "left";
    previewTitle.style.fontFamily = "Georgia, serif";
    previewTitle.style.borderBottom = "2px solid #e5eaf1";
    previewTitle.style.paddingBottom = "12px";

    const layout = layoutInput.value;
if (
  (
    product.type === "Workbooks" &&
    ["exercise", "worksheet", "reflection"].includes(layout)
  ) ||
  (
    product.type === "Ebooks" &&
    ["standard", "chapter", "quote", "section"].includes(layout)
  ) ||
  (
    product.type === "Templates" &&
    ["business-document", "proposal", "invoice", "checklist"].includes(layout)
  )
) {
  DigiStudioInterior.render(layout, {
    preview: preview,
    title: previewTitle,
    content: previewContent,
    extra: extra
  });

  return;
}
    if (layout === "chapter") {
      preview.style.borderTop = "8px solid #287a52";
      previewTitle.style.textAlign = "center";
      previewTitle.style.marginTop = "35px";
    }

    if (layout === "quote") {
      preview.style.background = "#f7f2e9";
      previewTitle.style.textAlign = "center";
      previewContent.style.fontStyle = "italic";
      previewContent.style.textAlign = "center";
      previewContent.style.padding = "35px 10px";
    } else {
      previewContent.style.fontStyle = "normal";
      previewContent.style.textAlign = "left";
      previewContent.style.padding = "10px 0";
    }

    if (layout === "section") {
      preview.style.background = "#14213d";
      preview.style.color = "#ffffff";
      previewTitle.style.color = "#ffffff";
      previewTitle.style.textAlign = "center";
      previewTitle.style.marginTop = "75px";
      previewTitle.style.borderBottom = "none";
    }

if (layout === "exercise") {
  preview.style.background = "#f8fbff";
  preview.style.borderTop = "6px solid #287a52";
  preview.style.padding = "30px";

  previewTitle.style.color = "#17613f";
  previewTitle.style.fontFamily = "Arial, sans-serif";
  previewTitle.style.fontSize = "25px";
  previewTitle.style.textAlign = "left";
  previewTitle.style.borderBottom = "2px solid #d7e9df";

  const heading = document.createElement("h3");
  heading.textContent = "✍️ Exercise Time";
  heading.style.color = "#17613f";
  heading.style.marginTop = "25px";
  extra.appendChild(heading);

  const instruction = document.createElement("p");
  instruction.textContent = "Read each question carefully and write your answer in the space provided.";
  instruction.style.color = "#52645a";
  instruction.style.lineHeight = "1.6";
  extra.appendChild(instruction);

  for (let i = 1; i <= 4; i++) {
    const card = document.createElement("div");
    card.style.background = "#ffffff";
    card.style.border = "1px solid #dce9e1";
    card.style.borderRadius = "8px";
    card.style.padding = "12px";
    card.style.marginTop = "15px";

    const question = document.createElement("strong");
    question.textContent = `Question ${i}`;
    question.style.color = "#17613f";
    card.appendChild(question);

    const prompt = document.createElement("p");
    prompt.textContent = "Write your answer:";
    prompt.style.margin = "10px 0 0";
    card.appendChild(prompt);

    for (let j = 0; j < 2; j++) {
      const line = document.createElement("div");
      line.style.borderBottom = "1px solid #b8c9bf";
      line.style.height = "28px";
      card.appendChild(line);
    }

    extra.appendChild(card);
  }
      }

if (layout === "worksheet") {
  preview.style.background = "#f4f8fc";
  preview.style.borderTop = "6px solid #287a52";
  preview.style.padding = "30px";

  previewTitle.style.color = "#17613f";
  previewTitle.style.fontFamily = "Arial, sans-serif";
  previewTitle.style.fontSize = "25px";
  previewTitle.style.borderBottom = "2px solid #d7e9df";

  const heading = document.createElement("h3");
  heading.textContent = "📋 Practice Worksheet";
  heading.style.color = "#17613f";
  heading.style.marginTop = "25px";
  extra.appendChild(heading);

  const instruction = document.createElement("p");
  instruction.textContent = "Complete each task and tick the box when finished.";
  instruction.style.color = "#52645a";
  instruction.style.lineHeight = "1.6";
  extra.appendChild(instruction);

  for (let i = 1; i <= 5; i++) {
    const card = document.createElement("div");
    card.style.background = "#ffffff";
    card.style.border = "1px solid #dce9e1";
    card.style.borderRadius = "8px";
    card.style.padding = "15px";
    card.style.marginTop = "12px";

    const task = document.createElement("strong");
    task.textContent = `☐  Task ${i}`;
    task.style.color = "#17613f";
    card.appendChild(task);

    const answer = document.createElement("div");
    answer.textContent = "Your answer:";
    answer.style.marginTop = "12px";
    card.appendChild(answer);

    const line = document.createElement("div");
    line.style.borderBottom = "1px solid #b8c9bf";
    line.style.height = "25px";
    card.appendChild(line);

    extra.appendChild(card);
  }
  }

if (layout === "reflection") {
  preview.style.background = "#fbf8ff";
  preview.style.borderTop = "6px solid #8064a2";
  preview.style.padding = "30px";

  previewTitle.style.color = "#624583";
  previewTitle.style.fontFamily = "Arial, sans-serif";
  previewTitle.style.fontSize = "25px";
  previewTitle.style.borderBottom = "2px solid #e4d9f0";

  const heading = document.createElement("h3");
  heading.textContent = "💭 My Reflection Journal";
  heading.style.color = "#624583";
  heading.style.marginTop = "25px";
  extra.appendChild(heading);

  const instruction = document.createElement("p");
  instruction.textContent = "Take a moment to think about what you have learned. Write your thoughts below.";
  instruction.style.color = "#685b75";
  instruction.style.lineHeight = "1.6";
  extra.appendChild(instruction);

  const questions = [
    "1. What did I learn?",
    "2. What was challenging?",
    "3. How will I use what I learned?"
  ];

  questions.forEach(questionText => {
    const card = document.createElement("div");
    card.style.background = "#ffffff";
    card.style.border = "1px solid #e4d9f0";
    card.style.borderLeft = "5px solid #8064a2";
    card.style.borderRadius = "8px";
    card.style.padding = "15px";
    card.style.marginTop = "16px";

    const question = document.createElement("strong");
    question.textContent = questionText;
    question.style.color = "#624583";
    card.appendChild(question);

    for (let i = 0; i < 3; i++) {
      const line = document.createElement("div");
      line.style.borderBottom = "1px solid #cfc4dc";
      line.style.height = "28px";
      card.appendChild(line);
    }

    extra.appendChild(card);
  });
}

    if (layout === "daily" || layout === "weekly") {
      const note = document.createElement("p");
      note.textContent = layout === "daily"
        ? "Today's priorities and tasks"
        : "Weekly goals and tasks";
      note.style.marginTop = "25px";
      extra.appendChild(note);

      for (let i = 0; i < 5; i++) {
        const line = document.createElement("div");
        line.textContent = "☐  ______________________________";
        line.style.padding = "12px 0";
        extra.appendChild(line);
      }
    }

    if (layout === "tracker" || layout === "budget" || layout === "table") {
      const table = document.createElement("table");
      table.style.width = "100%";
      table.style.marginTop = "20px";
      table.style.borderCollapse = "collapse";

      for (let i = 0; i < 5; i++) {
        const row = table.insertRow();
        for (let j = 0; j < 2; j++) {
          const cell = row.insertCell();
          cell.textContent = i === 0
            ? (j === 0 ? "Item" : "Details")
            : "________________";
          cell.style.border = "1px solid #ccc";
          cell.style.padding = "10px";
        }
      }

      extra.appendChild(table);
    }

    if (layout === "slide") {
      preview.style.background = "#14213d";
      preview.style.color = "#ffffff";
      previewTitle.style.color = "#ffffff";
      previewTitle.style.textAlign = "center";
      previewContent.style.color = "#ffffff";
      previewContent.style.textAlign = "center";
      previewTitle.style.marginTop = "65px";
    }
  }

  titleInput.addEventListener("input", updatePreview);
  contentInput.addEventListener("input", updatePreview);
  layoutInput.addEventListener("change", updatePreview);
document.getElementById("generatePageContentButton")
  .addEventListener("click", () => {
    const pageTitle = titleInput.value.trim();
    const type = product.type || "Custom Product";
    const audience = product.targetCustomer || "the target customer";
    const productTitle = product.title || "this product";

    let draft = "";

    if (type === "Workbooks") {
      draft = `# ${pageTitle}

## Learning Objective
This section will help you understand and work through ${pageTitle.toLowerCase()}.

## Your Task
Take time to examine your current situation and write down your thoughts.

## Exercise
1. What do you already know about this topic?
2. What challenges are you currently facing?
3. What practical step can you take today?

## Action Plan
Write down one action you will take, when you will take it, and how you will measure your progress.

## Reflection
Review your answers and identify what you have learned.`;
    } else if (type === "Financial Trackers") {
      draft = `# ${pageTitle}

## Purpose
Use this section of ${productTitle} to organize and monitor your financial information.

## Records to Track
- Date
- Description
- Amount
- Category
- Notes

## Instructions
Record your financial information regularly. Check entries for accuracy and keep supporting records where available.

## Review
Compare your records and identify areas that need attention.`;
    } else if (type === "Planners") {
      draft = `# ${pageTitle}

## Planning Priorities
Write down the most important things you need to accomplish.

## Tasks
1. ______________________
2. ______________________
3. ______________________

## Schedule
- Task:
- Deadline:
- Status:

## Notes
Record ideas, reminders and important information here.

## Review
What have you completed? What needs to be moved to another date?`;
    } else if (type === "Checklists") {
      draft = `# ${pageTitle}

## Checklist

[ ] Step 1: Identify what needs to be done.

[ ] Step 2: Gather the materials or information you need.

[ ] Step 3: Complete the main task.

[ ] Step 4: Review your work.

[ ] Step 5: Confirm that everything is complete.

## Notes
Use this space to record important reminders.`;
    } else if (type === "Presentation Slides") {
      draft = `# ${pageTitle}

## Main Message
Explain the main idea of this slide in one clear sentence.

## Key Points
- First important point
- Second important point
- Third important point

## Example
Add a practical example that helps the audience understand.

## Speaker Notes
Explain what you will say when presenting this slide.`;
    } else if (type === "Templates") {
      draft = `# ${pageTitle}

## Purpose
This template helps ${audience} organize information and complete an important task.

## Information to Complete
- Date:
- Name:
- Purpose:
- Details:

## Instructions
Fill in each section with accurate and relevant information. Adapt the template to your situation.

## Notes
Add additional information where needed.`;
    } else if (type === "Product Bundles") {
      draft = `# ${pageTitle}

## Purpose
This component is part of ${productTitle}.

## How to Use
1. Read the instructions carefully.
2. Use the included tool or worksheet.
3. Apply it to your own situation.
4. Review your progress.

## Practical Activity
Write down what you need to do and begin working through the steps.

## Next Step
Use the other components in this bundle to continue.`;
    } else {
      draft = `# ${pageTitle}

## Introduction
This section of ${productTitle} focuses on ${pageTitle.toLowerCase()}.

## Understanding the Topic
Explain the main idea in simple language. Identify why it matters and how it relates to the needs of ${audience}.

## Practical Steps
1. Identify the problem or goal.
2. Examine the available options.
3. Choose a practical approach.
4. Apply the approach.
5. Review the results.

## Practical Example
Provide a realistic example that demonstrates how this approach can be used.

## Action Steps
Write down three actions you can take:

1. ______________________
2. ______________________
3. ______________________

## Summary
Review the key ideas and decide what to do next.`;
    }

    contentInput.value = draft;
    updatePreview();

  });
  document.getElementById("updatePageButton")
    .addEventListener("click", () => {
      DigiStudioPages.updatePage(
        product,
        page.id,
        titleInput.value.trim(),
        contentInput.value
      );

      page.layout = layoutInput.value;
      renderPages();

      pageEditor.textContent =
        "Page and design updated. Remember to save your changes.";
    });

  document.getElementById("deletePageButton")
    .addEventListener("click", () => {
      if (confirm("Delete this page?")) {
        DigiStudioPages.deletePage(product, page.id);
        renderPages();
        pageEditor.textContent =
          "Page deleted. Remember to save your changes.";
      }
    });

  updatePreview();
}


  document.getElementById("addPageButton")
    .addEventListener("click", () => {
      const page = DigiStudioPages.addPage(
        product,
        `Page ${product.pages.length + 1}`,
        ""
      );

      renderPages();
      editPage(page);
    });

  document.getElementById("savePagesButton")
    .addEventListener("click", () => {
      const saved = DigiStudioPages.savePages(product);

      document.getElementById("saveMessage").textContent =
        saved
          ? "All pages saved successfully!"
          : "Could not save pages. Please try again.";

      if (saved) {
        displaySavedProjects();
      }
    });

  renderPages();
  workspace.scrollIntoView({ behavior: "smooth" });
}
// ProblemFinder AI Research Import
 
document.getElementById("importProblemFinderBtn")
  .addEventListener("click", () => {
    const fileInput = document.getElementById("problemFinderImport");
    const file = fileInput.files[0];

    if (!file) {
      alert("Please select a ProblemFinder JSON file first.");
      return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
      try {
        const data = JSON.parse(event.target.result);

        const opportunities = Array.isArray(data.opportunities)
          ? data.opportunities
          : data.opportunity
            ? [data.opportunity]
            : [];

        if (opportunities.length === 0) {
          alert("Invalid ProblemFinder export file.");
          return;
        }

        const productTypes = [
          "Ebooks",
          "Workbooks",
          "Templates",
          "Mini Courses",
          "Product Bundles",
          "Product Design",
          "Planners",
          "Financial Trackers",
          "Business Plans",
          "Social Media Kits",
          "Recipe Books",
          "Study Guides",
          "Activity Books",
          "Reports",
          "Invitations",
          "Checklists",
          "Presentation Slides",
          "Custom Product"
        ];

        function detectProductType(opp) {
          const text = JSON.stringify(opp).toLowerCase();

          if (
            (text.includes("spreadsheet") ||
             text.includes("google sheets") ||
             text.includes("calculator")) &&
            (text.includes("checklist") ||
             text.includes("printable pdf") ||
             text.includes("pdf"))
          ) {
            return "Product Bundles";
          }

          if (text.includes("mini course") ||
              text.includes("online course")) {
            return "Mini Courses";
          }

          if (text.includes("financial tracker") ||
              text.includes("expense tracker")) {
            return "Financial Trackers";
          }

          if (text.includes("social media kit")) {
            return "Social Media Kits";
          }

          if (text.includes("business plan")) {
            return "Business Plans";
          }

          if (text.includes("workbook")) {
            return "Workbooks";
          }

          if (text.includes("planner")) {
            return "Planners";
          }

          if (text.includes("checklist")) {
            return "Checklists";
          }

          if (text.includes("spreadsheet") ||
              text.includes("google sheets") ||
              text.includes("excel template")) {
            return "Templates";
          }

          if (text.includes("template")) {
            return "Templates";
          }

          if (text.includes("ebook") ||
              text.includes("e-book")) {
            return "Ebooks";
          }

          if (text.includes("recipe book")) {
            return "Recipe Books";
          }

          if (text.includes("study guide")) {
            return "Study Guides";
          }

          if (text.includes("activity book")) {
            return "Activity Books";
          }

          if (text.includes("presentation slides")) {
            return "Presentation Slides";
          }

          if (text.includes("report")) {
            return "Reports";
          }

          return "Custom Product";
        }

        const newProjects = [];

        opportunities.forEach((opp, index) => {
          const title = opp.title || "Imported Opportunity";
          const detectedType = detectProductType(opp);

          const choice = prompt(
            "Opportunity: " + title +
            "\n\nDetected product format: " + detectedType +
            "\n\nEnter a product type to confirm or change it:\n\n" +
            productTypes.join(", "),
            detectedType
          );

          if (choice === null) {
            return;
          }

          const selectedType = productTypes.find(
            type => type.toLowerCase() === choice.trim().toLowerCase()
          );

          if (!selectedType) {
            alert("Invalid product type. This opportunity was skipped.");
            return;
          }

          newProjects.push({
            id: Date.now().toString() + "-" + index,
            title: title,
            type: selectedType,
            problem: opp.specificProblem || "",
            audience: opp.targetCustomer || "",
            design: "Modern and professional",
            pages: [
              {
                title: "Research",
                content: JSON.stringify(opp, null, 2)
              }
            ],
            createdAt: new Date().toISOString()
          });
        });

        if (newProjects.length === 0) {
          alert("No opportunities were imported.");
          return;
        }

        const saved = JSON.parse(
          localStorage.getItem("digistudio_products") || "[]"
        );

        saved.unshift(...newProjects);

        localStorage.setItem(
          "digistudio_products",
          JSON.stringify(saved)
        );

        alert(
          newProjects.length +
          " research opportunity project(s) imported successfully!"
        );

        displaySavedProjects();
        showSection("saved");

      } catch (error) {
        console.error(error);
        alert("Import failed. Please check your JSON file.");
      }
    };

    reader.readAsText(file);
  });
       
          
  
// Start application
displayProducts();
displaySavedProjects();
showSection("dashboard");

console.log("DigiStudio AI application loaded.");
