/* global toml */

fetch("story.toml").then(async response => {
  const text = await response.text();
  const domain = toml.parse(text);
  console.log(domain);
});

