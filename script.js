/* global toml */
/* global titleContainer storyContainer choicesContainer */

const story = {
  setTitle: text => {
    titleContainer.textContent = text;
  },
  appendChunk: text => {
    let p = document.createElement("p");
    p.textContent = text;
    storyContainer.appendChild(p);
  },
  allowChoices: items => {
    choicesContainer.innerText = "";
    for (let item of items) {
      let button = document.createElement("button");
      button.textContent = item;
      choicesContainer.appendChild(button);
    }
  }
};

fetch("story.toml").then(async response => {
  setup(await response.text());
});


let domain;
let inventory;

function setup(text, story) {
  domain = toml.parse(text);
  
  story.setTitle(domain.title);
  for (let chunk in story.intro) {
    story.appendChunk(chunk);
  }
  
  inventory = [];
}

function applyChoice(chosenItem) {
  
}