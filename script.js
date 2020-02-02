/* global toml */

fetch("story.toml").then(async response => {
  const text = await response.text();
  const domain = toml.parse(text);
  console.log(domain);
});

let inventory = [];
let 

function setup(domain, story) {
  story.setTitle(domain.title);
  for (let chunk in story.intro) {
    story.appendChunk(chunk);
  }
}

function updateStory(domain, state) {
  return {
    next_state: state,
    choices: []
  }
}