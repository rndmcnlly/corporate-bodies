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
      button.innerHTML = item.text;
      button.onclick = () => {
        applyChoice(item.target);
      };
      choicesContainer.appendChild(button);
    }
    choicesContainer.scrollIntoView(false);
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

function applyChoice(target) {
  inventory.add(target);
  let scene = domain[target];
  if (Array.isArray(scene.description)) {
    for(let chunk of scene.description) {
      story.appendChunk(chunk);
    }
  } else {
    story.appendChunk(scene.description);
  }
  
  updateChoices();
}

function updateChoices() {
  
  const choices = [];

  for (let key of Object.keys(domain)) {
    if (key == "title" || key == "intro") {
      continue;
    }
    
    if (inventory.has(key)) {
      continue;
    }

    const scene = domain[key];
    let item = {
      text: scene.name,
      target: key
    };
    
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
    
    if (scene.conflicts) {
      if(inventory.has(scene.conflicts)) {
        continue;
      }
    }

    choices.push(item);
  }

  story.provideChoices(choices);
}
