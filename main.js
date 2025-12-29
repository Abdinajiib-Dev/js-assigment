// ===== HEADER =====
const topHeader = document.createElement("header");
topHeader.style.cssText = `
  background:linear-gradient(90deg,#667eea,#764ba2);
  color:white;
  padding:25px;
  font-size:26px;
  text-align:center;
  position:relative;
`;
topHeader.innerText = "JavaScript Assignment";
document.body.appendChild(topHeader);

// ===== MENU ICON =====
const toggleIcon = document.createElement("span");
toggleIcon.innerHTML = "☰";
toggleIcon.style.cssText = `
  position:absolute;
  left:20px;
  top:22px;
  font-size:30px;
  cursor:pointer;
`;
topHeader.appendChild(toggleIcon);

// ===== NAV BAR =====
const mainNav = document.createElement("nav");
mainNav.style.cssText = `
  background:#222;
  padding:14px;
  display:flex;
  justify-content:center;
  gap:25px;
  color:white;
`;
document.body.appendChild(mainNav);

const navItems = [
  { title: "Home", key: "home" },
  { title: "Chapters", key: "chapters" },
  { title: "Courses", key: "courses" },
  { title: "Contact", key: "contact" },
  { title: "About", key: "about" }
];

navItems.forEach(item => {
  const navBtn = document.createElement("span");
  navBtn.innerText = item.title;
  navBtn.style.cursor = "pointer";
  navBtn.onclick = () => renderSection(item.key);
  mainNav.appendChild(navBtn);
});

// ===== SIDE PANEL =====
const slideMenu = document.createElement("aside");
slideMenu.style.cssText = `
  position:fixed;
  top:0;
  left:-230px;
  width:210px;
  height:100%;
  background:#111;
  color:white;
  padding-top:90px;
  transition:.4s;
`;
document.body.appendChild(slideMenu);

let isOpen = false;
toggleIcon.onclick = () => {
  slideMenu.style.left = isOpen ? "-230px" : "0";
  isOpen = !isOpen;
};

navItems.forEach(item => {
  const sideItem = document.createElement("div");
  sideItem.innerText = item.title;
  sideItem.style.cssText = `
    padding:15px;
    border-bottom:1px solid #444;
    cursor:pointer;
  `;
  sideItem.onclick = () => {
    renderSection(item.key);
    slideMenu.style.left = "-230px";
    isOpen = false;
  };
  slideMenu.appendChild(sideItem);
});

// ===== MAIN CONTENT =====
const mainArea = document.createElement("main");
mainArea.style.padding = "30px";
document.body.appendChild(mainArea);

const contentBox = document.createElement("div");
contentBox.id = "contentBox";
contentBox.style.cssText = `
  border-radius:12px;
  padding:15px;
  max-width:150px;
  margin:auto;
`;
mainArea.appendChild(contentBox);

// ===== FOOTER =====
const bottomFooter = document.createElement("footer");
bottomFooter.style.cssText = `
  margin-top:130px;
  padding:10px;
  background:#333;
  color:white;
  text-align:center;
`;
bottomFooter.innerText = "Prepared by Abdinajiib Artan";
document.body.appendChild(bottomFooter);

// ===== PAGE RENDER =====
function renderSection(section) {
  contentBox.innerHTML = "";
  contentBox.style = "";

  if (section === "home") {
    contentBox.style.cssText = `
      background:linear-gradient(120deg,#43cea2,#185a9d);
      color:white;
      text-align:center;
      box-shadow:0 10px 20px rgba(0,0,0,.3);
    `;
    contentBox.innerHTML = `
      <h1>Welcome</h1>
      <p> Ku soo dhawoow bogga JavaScript Assignment-kayga.  
  Halkaan waxaad ka heli doontaa chapters si cad loo habeeyay. </p>
      <button onclick="alert('Clicked!')" style="
        padding:10px 5px;
        border:none;
        border-radius:8px;
        cursor:pointer;
      ">Click</button>
    `;
  }


  else if (section === "chapters") {
    contentBox.innerHTML = "<h3>Chapters</h3>";
    [7,8,9].forEach(num => {
      let p = document.createElement("p");
      p.innerText = "Chapter " + num;
      p.style.cursor = "pointer";
      p.onclick = () => renderSection("ch" + num);
      contentBox.appendChild(p);
    });
  }
  
  else if (section === "courses") {
    contentBox.style.cssText = `
      background:#e3f2fd;
      border:2px solid #07568eff;
      box-shadow:0 6px 15px rgba(0,0,0,.2);
    `;
    contentBox.innerHTML = `
      <h2>Courses</h2>
      <ul style="line-height:1.8; font-size:18px;">
        <li>HTML Basics</li>
        <li>CSS Styling</li>
        <li>JavaScript Programming</li>
        <li>DOM Manipulation</li>
      </ul>
    `;
  }

else if (section === "contact") {
  // Style contentBox
  contentBox.style.background = "#e3f2fd";
  contentBox.style.boxShadow = "0 6px 15px rgba(0,0,0,.2)";
  contentBox.innerHTML = ""; // Clear previous content

  // Heading
  const heading = document.createElement("h2");
  heading.innerText = "Contact Me";
  contentBox.appendChild(heading);

  // Form
  const form = document.createElement("form");

  // Name input
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Your Name";
  nameInput.style.cssText = "width:100%; padding:10px; margin:8px 0;";
  form.appendChild(nameInput);
  form.appendChild(document.createElement("br"));

  // Email input
  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.placeholder = "Your Email";
  emailInput.style.cssText = "width:100%; padding:10px; margin:8px 0;";
  form.appendChild(emailInput);
  form.appendChild(document.createElement("br"));

  // Message textarea
  const messageTextarea = document.createElement("textarea");
  messageTextarea.placeholder = "Your Message";
  messageTextarea.rows = 4;
  messageTextarea.style.cssText = "width:100%; padding:10px; margin:8px 0;";
  form.appendChild(messageTextarea);
  form.appendChild(document.createElement("br"));

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.innerText = "Send Message";
  submitBtn.style.cssText =
    "padding:10px 20px; background:#1976d2; color:white; border:none; border-radius:6px; cursor:pointer;";
  form.appendChild(submitBtn);

  // JS validation on submit
  form.onsubmit = function (event) {
    event.preventDefault();

    // Check fields manually
    if (!nameInput.value.trim()) {
      alert("Please enter your name!");
      nameInput.focus();
      return;
    }
    if (!emailInput.value.trim()) {
      alert("Please enter your email!");
      emailInput.focus();
      return;
    }
    if (!messageTextarea.value.trim()) {
      alert("Please enter your message!");
      messageTextarea.focus();
      return;
    }

    // If all fields filled
    alert("Message Sent!");
    form.reset(); 
  };

  // Append form to contentBox
  contentBox.appendChild(form);
}

else if (section === "about") {
    contentBox.style.background = "#f4f4f4";
    contentBox.innerHTML = `
      <h1>About Me</h1>
      <div style=" gap:20px; align-items:center;">
        <img src="image.png" alt="My Photo" style=" border-radius: 10%; width: 300px; height: 240px; object-fit: cover; ">
        <p><b>Name:</b> Abdinajiib Artan Osman</p>
        <p><b>ID:</b> CS1500901</p>
        <p><strong>Phone:</strong> 619148829</p>
        <p><strong>Email:</strong> abdinajiibartan1@gmail.com</p>
        <p><strong>University:</strong> Jazeera University Class: B</p>
        <p><b>Skills:</b> Front-end dev, Graphic designer, Social media marketing</p>
        <p><strong>My Projects:</strong></p>
          <ul>
            <li><a href="https://salool.com/" target="_blank">Salool coffee</a></li>
            <li><a href="https://dilek.so/" target="_blank">Dilek coffe</a></li>
          </ul>
      </div>
    `;}
  // ===== CHAPTER 7 =====
else if (section === "ch7") {
  contentBox.innerHTML = `
    <h3>Chapter 7: Objects</h3>

    <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:15px;">
      <button onclick="ch7_ex1()">1. Object</button>
      <button onclick="ch7_ex2()">2. Object Literal</button>
      <button onclick="ch7_ex3()">3. Constructor Function</button>
      <button onclick="ch7_ex4()">4. Class</button>
      <button onclick="ch7_ex5()">5. JSON</button>
      <button onclick="ch7_ex6()">6. for...in</button>
      <button onclick="ch7_ex7()">7. Object.entries()</button>
      <button onclick="ch7_ex8()">8. Object.values()</button>
      <button onclick="ch7_ex9()">9. Object.keys()</button>
      <button onclick="ch7_ex10()">10. Object Methods</button>
    </div>

    <hr>
    <div id="ch7_output"></div>
  `;
}
// ===== CHAPTER 8 CONTENT =====
else if (section === "ch8") {
  contentBox.innerHTML = `
    <h3>Chapter 8: DOM Manipulation (Examples 1–17)</h3>

    <div class="cols">
      <p id="ex8_p1">Paragraph by ID</p>
      <button onclick="ex8_1()">Example 1</button>
    </div>

    <div class="cols">
      <p class="ex8_class">Class Item 1</p>
      <p class="ex8_class">Class Item 2</p>
      <button onclick="ex8_2()">Example 2</button>
    </div>

    <div class="cols">
      <p>Paragraph A</p>
      <p>Paragraph B</p>
      <button onclick="ex8_3()">Example 3</button>
    </div>

    <div class="cols">
      <div class="box">Box One</div>
      <div class="box">Box Two</div>
      <button onclick="ex8_4()">Example 4</button>
    </div>

    <div class="cols">
     <p id="ex8_colorMe">Color Me</p>

      <button onclick="ex8_5()">Example 5</button>
    </div>

    <div class="cols">
      <p id="ex8_alert">Alert Text</p>
      <button onclick="ex8_6()">Example 6</button>
    </div>

    <div class="cols">
      <a href="https://example.com" id="ex8_link">My Link</a>
      <button onclick="ex8_7()">Example 7</button>
    </div>

    <div class="cols">
      <a href="#" id="ex8_styleLink">Styled Link</a>
      <button onclick="ex8_8()">Example 8</button>
    </div>

    <div class="cols">
      <p id="ex8_text">Old Text</p>
      <button onclick="ex8_9()">Example 9</button>
    </div>

    <div class="cols">
      <a href="#" id="ex8_anchor">Anchor</a>
      <button onclick="ex8_10()">Example 10</button>
    </div>

    <div class="cols">
      <h1 id="ex8_h1">Heading</h1>
      <button onclick="ex8_11()">Example 11</button>
    </div>

    <div class="cols">
      <h2 id="ex8_h2">Sub Heading</h2>
      <button onclick="ex8_12()">Example 12</button>
    </div>

    <div class="cols">
      <div id="ex8_create"></div>
      <button onclick="ex8_13()">Example 13</button>
    </div>

    <div class="cols">
      <p id="ex8_remove">Remove this span <span id="ex8_span">SPAN</span></p>
      <button onclick="ex8_14()">Example 14</button>
    </div>

    <div class="cols">
      <p id="ex8_update">Paragraph to update</p>
      <button onclick="ex8_15()">Example 15</button>
    </div>

    <div class="cols">
      <p id="ex8_replace">Paragraph to replace</p>
      <button onclick="ex8_16()">Example 16</button>
    </div>

    <div class="cols">
      <p id="ex8_extra">Extra Example</p>
      <button onclick="ex8_17()">Example 17</button>
    </div>
  `;
}


  // ===== CHAPTER 9 =====
  else if (section === "ch9") {
    contentBox.innerHTML = `
      <h4>Chapter 9: Events</h4>

      <button id="ch9_myButton">Click Me!</button><br><br>

      <div id="ch9_myElement" style="
        width:100px;
        height:100px;
        background:black;
        color:white;
        line-height:100px;
        text-align:center;
      ">Hover Me</div><br>

      <input type="text" id="ch9_textInput" placeholder="Type something">
      <div id="ch9_output"></div><br>

      <input type="text" id="ch9_textInput1" placeholder="Focus / Blur test">
      <div id="ch9_output1"></div><br>

      <form id="ch9_myForm">
        <input type="text" id="ch9_textInput2" placeholder="type here">
        <button type="submit">Submit</button>
        <div id="ch9_output2"></div>
      </form><br>

      <ul id="ch9_parentList">
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
        <li>Item 4</li>
      </ul>
    `;

    ch9_init();
  }

}

renderSection("home");

// ===== CHAPTER 7 FUNCTIONS =====
function ch7_out(html) {
  document.getElementById("ch7_output").innerHTML = html;
}
function ch7_ex1() {
  let laptop = { brand: "HP", ram: "8GB", price: 650 };
  ch7_out(`
    <h4>Object</h4>
    Brand: ${laptop.brand}<br>
    RAM: ${laptop.ram}<br>
    Price: $${laptop.price}
  `);
}

function ch7_ex2() {
  let school = { name: "Al-Najax", students: 450, city: "Hargeisa" };
  ch7_out(`
    <h4>Object Literal</h4>
    School: ${school.name}<br>
    Students: ${school.students}<br>
    City: ${school.city}
  `);
}

function ch7_ex3() {
  function Book(title, author) {
    this.title = title;
    this.author = author;
  }
  let b1 = new Book("JavaScript Basics", "Artan");
  ch7_out(`
    <h4>Constructor Function</h4>
    Title: ${b1.title}<br>
    Author: ${b1.author}
  `);
}

function ch7_ex4() {
  class Animal {
    constructor(type, sound) {
      this.type = type;
      this.sound = sound;
    }
  }
  let a1 = new Animal("Dog", "Bark");
  ch7_out(`
    <h4>Class</h4>
    Animal: ${a1.type}<br>
    Sound: ${a1.sound}
  `);
}

function ch7_ex5() {
  let user = { username: "admin", role: "editor" };
  ch7_out(`
    <h4>JSON</h4>
    <pre>${JSON.stringify(user, null, 2)}</pre>
  `);
}

function ch7_ex6() {
  let marks = { math: 80, english: 75, science: 90 };
  let txt = "<h4>for...in</h4>";
  for (let s in marks) txt += `${s}: ${marks[s]}<br>`;
  ch7_out(txt);
}

function ch7_ex7() {
  let country = { name: "Somalia", capital: "Mogadishu" };
  let txt = "<h4>Object.entries()</h4>";
  Object.entries(country).forEach(([k, v]) => txt += `${k}: ${v}<br>`);
  ch7_out(txt);
}

function ch7_ex8() {
  let colors = { first: "Red", second: "Green", third: "Blue" };
  ch7_out(`<h4>Object.values()</h4>${Object.values(colors).join(" | ")}`);
}

function ch7_ex9() {
  let account = { user: "Ali", status: "Active", level: "Admin" };
  ch7_out(`<h4>Object.keys()</h4>${Object.keys(account).join("<br>")}`);
}

function ch7_ex10() {
  let calculator = { add(a, b) { return a + b; } };
  ch7_out(`<h4>Object Method</h4>5 + 3 = ${calculator.add(5, 3)}`);
}
// ===== CHAPTER 8 FUNCTIONS =====

// Example 1: Change background and text of a paragraph by ID
function ex8_1() {
  let el = document.getElementById("ex8_p1");
  if (el) {
    el.style.background = "blue";
    el.style.color = "white";
  }
}

// Example 2: Add border to all elements with class "ex8_class"
function ex8_2() {
  let elems = document.getElementsByClassName("ex8_class");
  for (let i = 0; i < elems.length; i++) {
    elems[i].style.border = "2px dashed red";
  }
}

// Example 3: Add border to all <p> in the section (Paragraph A & B)
function ex8_3() {
  document.querySelectorAll(".cols p").forEach(p => {
    p.style.border = "1px solid green";
  });
}

// Example 4: Change border of all boxes
function ex8_4() {
  let boxes = document.querySelectorAll(".box");
  boxes.forEach(box => box.style.border = "2px solid black");
}

// Example 5: Change color of all <p> in the 5th div
function ex8_5() {
  let p = document.getElementById("ex8_colorMe");
  if (p) p.style.color = "blue";
}

// Example 6: Alert paragraph text
function ex8_6() {
  let el = document.getElementById("ex8_alert");
  if (el) alert(el.innerText);
}

// Example 7: Alert link href
function ex8_7() {
  let link = document.getElementById("ex8_link");
  if (link) alert(link.href);
}

// Example 8: Style the link
function ex8_8() {
  let el = document.getElementById("ex8_styleLink");
  if (el) {
    el.style.background = "blue";
    el.style.color = "white";
    el.style.textDecoration = "none";
  }
}

// Example 9: Change paragraph text
function ex8_9() {
  let el = document.getElementById("ex8_text");
  if (el) el.innerText = "Text Changed Successfully";
}

// Example 10: Change anchor class
function ex8_10() {
  let el = document.getElementById("ex8_anchor");
  if (el) el.className = "anchor-class";
}

// Example 11: Change H1 style
function ex8_11() {
  let el = document.getElementById("ex8_h1");
  if (el) {
    el.style.background = "green";
    el.style.color = "white";
  }
}

// Example 12: Change H2 class
function ex8_12() {
  let el = document.getElementById("ex8_h2");
  if (el) el.className = "demoClass";
}

// Example 13: Create a new paragraph inside container
function ex8_13() {
  let area = document.getElementById("ex8_create");
  if (area) {
    let p = document.createElement("p");
    p.innerText = "Created Element";
    area.appendChild(p);
  }
}

// Example 14: Remove a span
function ex8_14() {
  let span = document.getElementById("ex8_span");
  if (span) span.remove();
}

// Example 15: Update paragraph text
function ex8_15() {
  let p = document.getElementById("ex8_update");
  if (p) p.innerText = "Paragraph Updated";
}

// Example 16: Replace paragraph with a new one
function ex8_16() {
  let p = document.getElementById("ex8_replace");
  if (!p) return;

  let newP = document.createElement("p");
  newP.id = "ex8_replace";
  newP.innerText = "Paragraph Replaced";
  p.parentNode.replaceChild(newP, p);
}

// Example 17: Append a span to a paragraph
function ex8_17() {
  let p = document.getElementById("ex8_extra");
  if (p) {
    let span = document.createElement("span");
    span.innerText = " New Span ";
    p.appendChild(span);
  }
}


// ===== CHAPTER 9 =====
function ch9_init() {
  const btn = document.getElementById("ch9_myButton");
  btn.addEventListener("click", () => alert("Button Clicked"));

  const elem = document.getElementById("ch9_myElement");
  elem.addEventListener("mouseover", () => elem.style.backgroundColor = "green");
  elem.addEventListener("mouseout", () => elem.style.backgroundColor = "blue");

  const input = document.getElementById("ch9_textInput");
  const output = document.getElementById("ch9_output");
  input.addEventListener("keydown", e => output.innerText = `keydown: ${e.key}`);
  input.addEventListener("keypress", e => output.innerText += `\nkeypress: ${e.key}`);
  input.addEventListener("keyup", e => output.innerText += `\nkeyup: ${e.key}`);

  const input1 = document.getElementById("ch9_textInput1");
  const output1 = document.getElementById("ch9_output1");
  input1.addEventListener("focus", () => update1("Element Focused", "valid"));
  input1.addEventListener("blur", () => update1("Element Blurred", "invalid"));
  function update1(msg, cls) { output1.innerText = msg; output1.className = cls; }

  const input2 = document.getElementById("ch9_textInput2");
  const output2 = document.getElementById("ch9_output2");
  const form = document.getElementById("ch9_myForm");
  input2.addEventListener("input", () => {
    if(input2.value!=="") update2("input changed!","valid");
    else update2("input empty!","invalid");
  });
  form.addEventListener("submit", e => { e.preventDefault(); update2("Form submitted!","valid"); });
  function update2(msg, cls){ output2.innerText=msg; output2.className=cls; }

  document.getElementById("ch9_parentList").addEventListener("click", e=>{
    if(e.target.tagName==="LI") alert("Clicked on: "+e.target.innerText);
  });
}
// ===== ADD GLOBAL STYLES USING JS =====
const style = document.createElement("style");
style.innerHTML = `
/* body */
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f5f5f5;
}

/* CENTER MAIN CONTENT */
main {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 30px 15px;
}

/* CONTENT BOX */
#contentBox {
  max-width: 700px;
  width: 100%;
  margin: auto;
  padding: 20px;
  border-radius: 12px;
  box-sizing: border-box;
  text-align: center;
  box-shadow: 0 6px 15px #0000001a;
  background: white;
}

/* COLUMN LAYOUT */
.cols {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
  gap: 10px;
}

/* BOXES */
.box,
.example-area {
  display: inline-block;
  padding: 15px;
  margin: 5px;
  min-width: 120px;
  background: #eee;
  border-radius: 8px;
  text-align: center;
}

/* BUTTONS */
button {
  padding: 8px 15px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: #1976d2;
  color: white;
  font-weight: bold;
}

/* HEADINGS */
h1, h2, h3, h4 {
  margin: 10px 0;
}

/* INPUT FIELDS */
input[type="text"],
input[type="email"],
textarea {
  width: 100%;
  max-width: 100%;
  padding: 8px;
  margin: 5px 0;
  box-sizing: border-box;
  border-radius: 5px;
  border: 1px solid #ccc;
}

/* LINKS */
a {
  color: #1976d2;
  text-decoration: none;
}
.anchor-class {
  color: red;
  font-weight: bold;
  text-decoration: underline;
}
.demoClass {
  color: green;
  background: yellow;
  padding: 5px;
}

/* FOOTER */
footer {
  text-align: center;
  padding: 12px 0;
  background: #333;
  color: white;
  margin-top: 10px;
}

/* CHAPTER 9 ELEMENT */
#ch9_myElement {
  margin: 0 auto 15px;
  cursor: pointer;
}

/* VALID / INVALID */
.valid {
  color: green;
  font-weight: bold;
}
.invalid {
  color: red;
  font-weight: bold;
}

/* LIST ITEMS */
#ch9_parentList {
  list-style: none;
  padding: 0;
}
#ch9_parentList li {
  display: inline-block;
  padding: 8px 12px;
  background: #eee;
  margin: 5px;
  border-radius: 6px;
  cursor: pointer;
}
#ch9_parentList li:hover {
  background: #ddd;
}

li {
  list-style: none;
}
`;
document.head.appendChild(style);
