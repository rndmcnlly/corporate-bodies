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
      };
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
  inventory.add(chosenItem.item);
  updateChoices();
}

function updateChoices() {
  const choices = [];
    
  for (let key of Object.keys(domain)) {
    if (key == "title" || key == "intro") {
      continue;
    }
    
    const scene = domain[key];
    let item = scene.name;
    scene.key = key;
    
    if (scene.requires) {
      if (scene.requies.match(/||/)) {
        let disjuncts = scene.requires.split("||").map(s => s.trim());
        consolel
      }
      let conjuncts = scene.requires.split("&&").map(s => s.trim());
      console.log(conjuncts);
    }
    
    choices.push(item);
  }
  
  story.provideChoices(choices);
}
