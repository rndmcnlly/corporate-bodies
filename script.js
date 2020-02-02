/* global toml */

fetch("story.toml").then(async response => {
  const text = await response.text();
  const domain = toml.parse(text);
  console.log(domain);
});

let inventory = [];

function startStory(domain) {
  return {
    title: domain.title,
    state: []
  }
}

function updateStory(domain, state) {
  return {
    next_state: state,
    choices: []
  }
}