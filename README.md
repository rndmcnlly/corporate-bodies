This project implements a simple [storylets](https://emshort.blog/2019/11/29/storylets-you-want-them/) engine. If all goes well, I'll use part of it as the base code for an upcoming programming assignment.

# story.toml

Stories are defined in [TOML](https://github.com/toml-lang/toml) syntax. The TOML document should define the following keys:

- `title` (required): The tile of the story (shown in a header and as the webpage title)
- `introduction` (required): A string or array of strings represesenting the initial narrative chunks shown to the player before making any choices.

- `storylets` (required): A sub-object mapping storylet identifiers to storylet objects.

Storylet objects should define the following keys:

- `name` (required): A short name for the storylet (visible to the player before they select it -- beware of embedding spoilers)

- `description` (required): A string or array of strings representing the narrative chunks shown to the player after chosing to play this storylet.

- `requires` (optional): A string