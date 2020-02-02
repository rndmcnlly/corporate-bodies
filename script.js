/* global toml */
/* global titleContainer storyContainer choicesContainer */

const story = {
  setTitle: (text) => {
    titleContainer.textContent = text;
  },
  appendChunk: (text) => {
    let p = document.createElement("p");
    p.textContent = text;
    storyContainer.appendChild(p);
  },
  allowChoices: (items) => {
    choicesContainer.innerText = '';
    for(let item of items) {
      let button = document.createElement("button");
      button.textContent = item;
      choicesContainer.appendChild(button);
    }
  }
};

fetch("story.toml").then(async response => {
  const text = await response.text();
  const domain = toml.parse(text);
});

let inventory = [];

function setup(domain, story) {
  story.setTitle(domain.title);
  for (let chunk in story.intro) {
    story.appendChunk(chunk);
  }
}