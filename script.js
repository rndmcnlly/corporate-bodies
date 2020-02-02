/* global toml */
/* global titleContainer storyContainer choicesContainer */

const story = {
  setTitle: text => {
    document.title = text;
    titleContainer.innerHTML = text;
  },
  appendChunk: text => {
    let p = document.createElement("p");
    p.innerHTML = text;
    storyContainer.appendChild(p);
  },
  provideChoices: items => {
    choicesContainer.innerText = "";
    for (let item of items) {
      const button = document.createElement("button");
      button.innerHTML = item;
      button.onclick = () => {
        applyChoice(item);
      }
      choicesContainer.appendChild(button);
    }
  }
};

fetch("story.toml").then(async response => {
  setup(await response.text());
});


let domain;
let inventory;

function setup(text) {
  domain = toml.parse(text);
  story.setTitle(domain.title);
  for (let chunk of domain.intro) {
    story.appendChunk(chunk);
  }
  inventory = new Set();
  updateChoices();
}

function applyChoice(chosenItem) {
  inventory.add(chosenItem);
  updateChoices();
}

function updateChoices() {
  for(let k of Object.keys(domain)) {
    console.log(k);
  }
}