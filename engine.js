/* global toml */
/* global titleContainer storyContainer choicesContainer */
/* global start applyChoice */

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
    window.scrollTo(0, document.body.scrollHeight);
  }
};



fetch(document.currentScript.dataset.domain).then(async response => {
  start(await response.text());
});

