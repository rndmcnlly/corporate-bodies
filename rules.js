/* global toml */
/* global story */

let domain;
let inventory;

function start(text) {
  domain = toml.parse(text);
  story.setTitle(domain.title);
  delete domain.title;
  if(Array.isArray(domain.introduction)) {
    for (let chunk of domain.introduction) {
      story.appendChunk(chunk);
    }
  } else {
    story.appendChunk(domain.introduction);
  }
  delete domain.introduction;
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

    if (inventory.has(key)) {
      continue;
    }

    const scene = domain[key];

    if (scene.requires && !evaluateCondition(scene.requires)) {
      continue;
    }

    if (scene.conflicts && evaluateCondition(scene.conflicts)) {
      continue;
    }

    choices.push({
      text: scene.name,
      target: key
    });
  }

  story.provideChoices(choices);
}

function evaluateCondition(expr) {
  if (typeof expr == "string") {
    expr = [expr]; // convert to conjunction of one item
  }

  if (typeof expr[0] == "string") {
    expr = [expr]; // convert to disjunction of one item
  }

  for (let term of expr) {
    let satisfied = true;
    for (let factor of term) {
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