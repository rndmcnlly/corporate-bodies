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
  console.log(chosenItem.key);
  inventory.add(chosenItem.key);
  updateChoices();
}

function updateChoices() {
  console.log('update with', inventory);
  
  const choices = [];

  for (let key of Object.keys(domain)) {
    if (key == "title" || key == "intro") {
      continue;
    }

    const scene = domain[key];
    let item = scene.name;
    item.key = key;

    if (scene.requires) {
      if (scene.requires.match(/\|\|/)) {
        let disjuncts = scene.requires.split("||").map(s => s.trim());

        let sat = false;
        for (let item of disjuncts) {
          if (inventory.has(item)) {
            sat = true;
          }
        }
        if (!sat) {
          continue;
        }
      } else if (scene.requires.match("&&")) {
        let conjuncts = scene.requires.split("&&").map(s => s.trim());
        let sat = true;
        for (let item of conjuncts) {
          if (!inventory.has(item)) {
            sat = false;
          }
        }
        if (!sat) {
          continue;
        }
      } else {
        if (!inventory.has(scene.requires)) {
          continue;
        }
      }
    }

    choices.push(item);
  }

  story.provideChoices(choices);
}
