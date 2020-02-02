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
    window.scrollTo(0,document.body.scrollHeight);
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
    for (let chunk of scene.description) {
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

    if (scene.requires && !evaluateCondition(scene.requires)) {
      continue;
    }

    if (scene.conflicts && evaluateCondition(scene.conflicts)) {
      continue;
    }

    choices.push(item);
  }

  story.provideChoices(choices);
}

function evaluateCondition(expr) {
  
  if(typeof expr == 'string') {
    expr = [ expr ]; // convert to conjunction of one item
  }
  
  if(typeof expr[0] == 'string') {
    expr = [ expr ]; // convert to disjunction of one item
  }
  
  
  for (let term of expr) {
    let satisfied = true;
    for(let factor of term) {
      if (!inventory.has(factor)) {
        satisfied = false;
      }
    }
    if (satisfied) {
      return true; // this term was satisfied
    }
  }
  return false; // no disjuncts satisfied
  
}