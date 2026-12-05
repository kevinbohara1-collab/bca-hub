import { topic, type Subject } from "./types";

export const dataAndWeb: Subject[] = [
  {
    id: "web-technology",
    title: "Web Technology",
    officialTitle: "Web Technology I",
    code: "BCAC245",
    semester: 4,
    theme: "peach",
    art: "web",
    description: "Bring ideas to the web with HTML, CSS, and JavaScript.",
    overview:
      "Understand the three layers of a web page: meaningful HTML structure, responsive CSS presentation, and JavaScript interaction. Start small and make your page work on different screens.",
    topics: [
      topic(
        "semantic-html",
        "Semantic HTML",
        "HTML describes the structure and meaning of a document. Semantic elements explain what content is, not just how it looks.",
        "Use main for primary page content, nav for navigation, and article for a self-contained piece of writing. Headings describe the hierarchy. A real button supports keyboard interaction automatically, while a generic styled container does not.",
        "A study note fits inside an article. Its title belongs in a heading and its explanation in paragraphs. The structure remains meaningful even without a stylesheet.",
        [
          "Which element best represents primary navigation links?",
          ["nav", "strong", "aside"],
          0,
          "The nav element identifies a navigation region for readers and assistive technologies.",
        ],
        {
          language: "HTML",
          text: "<main>\n  <article>\n    <h1>Understanding HTML</h1>\n    <p>HTML gives a page its structure.</p>\n  </article>\n</main>",
        },
      ),
      topic(
        "box-model",
        "The CSS box model",
        "Every element is drawn as a box made up of content, padding, a border, and a margin.",
        "Padding creates space inside the border. Margin creates space outside it. With content-box sizing, the declared width refers only to content. With border-box, that width includes padding and border, making layouts easier to predict.",
        "A 240-pixel panel with border-box sizing, 16 pixels of padding on each side, and a 1-pixel border has a content width of 206 pixels: 240 - 32 - 2.",
        [
          "Which property creates space between the content and the border?",
          ["margin", "gap", "padding"],
          2,
          "Padding is inside the border. Margin separates an element from its surroundings.",
        ],
        {
          language: "CSS",
          text: ".study-note {\n  box-sizing: border-box;\n  width: 240px;\n  padding: 16px;\n  border: 1px solid #d6d2df;\n}",
        },
      ),
      topic(
        "dom-events",
        "JavaScript and DOM events",
        "The Document Object Model represents a page as objects. Events let JavaScript respond to actions such as clicking a button.",
        "Find an element using querySelector, then attach an event listener. Its callback runs when the event occurs, not when the listener is registered. Use textContent to update plain text without interpreting it as markup.",
        "Place the script after a button with id 'answer' and a paragraph with id 'result'. Clicking the button changes the paragraph without loading a new page.",
        [
          "When does the callback passed to addEventListener run?",
          [
            "Whenever the file is saved",
            "When the click event occurs",
            "Before the button exists",
          ],
          1,
          "Registration connects a callback to the event. The browser invokes it when the event occurs.",
        ],
        {
          language: "JavaScript",
          text: "const button = document.querySelector('#answer');\nconst result = document.querySelector('#result');\n\nbutton.addEventListener('click', () => {\n  result.textContent = 'The answer is 42.';\n});",
        },
      ),
      topic(
        "responsive-design",
        "Responsive layouts",
        "A responsive page adapts to available space instead of assuming a single screen size.",
        "Begin with a readable narrow-screen layout. Flexible widths, wrapping, and CSS Grid let content expand naturally. Choose breakpoints where content needs a different arrangement, rather than targeting specific phone models.",
        "A subject list can use one column by default and switch to two columns when space allows. Both layouts use the same HTML, so their content stays consistent.",
        [
          "What should guide the choice of a layout breakpoint?",
          [
            "When content needs a different layout",
            "The number of HTML files",
            "The site's domain name",
          ],
          0,
          "Content-based breakpoints keep the interface readable between common device sizes too.",
        ],
        {
          language: "CSS",
          text: ".subjects {\n  display: grid;\n  gap: 1rem;\n}\n\n@media (min-width: 700px) {\n  .subjects { grid-template-columns: 1fr 1fr; }\n}",
        },
      ),
    ],
  },
];
