This project implements a simple [storylets](https://emshort.blog/2019/11/29/storylets-you-want-them/) engine. If all goes well, I'll use part of it as the base code for an upcoming programming assignment.

# story.toml

Stories are defined in [TOML](https://github.com/toml-lang/toml) syntax. The TOML document should define the following keys:

- `title` (required): The tile of the story (shown in a header and as the webpage title)
- `introduction` (required): A string or array of strings represesenting the initial narrative chunks shown to the player before making any choices.

- `storylets` (required): A sub-object mapping storylet identifiers to storylet objects.

Storylet objects should define the following keys:

- `name` (required): A short name for the storylet (visible to the player before they select it -- beware of embedding spoilers)

- `description` (required): A string or array of strings representing the narrative chunks shown to the player after chosing to play this storylet.

- `requires` (optional): A string, array of strings, or array-of-array of strings representing storylets that must have been previously selected before this storylet is available for chosing by the player

- `conflicts` (optional): A string, array of strings, or array-of-array of strings representing storylets that must *not* have been previously selected before this storylet is available for chosing by the player.

# Conditions in `requires`/`conflicts`

A storylet is available when its `requires` condition (if present) is satisfied and its `conflicts` condition (if present) is *not* satisfied.

A string condition is satisified if it is the identifier of of a storylet that has already been played.

An array of strings condition is interpreted as an and/conjunction: it is satisfied when every listed string condition has been satisfied. For example, `["a","b"]` is satisfied when the player has already played storylets `a` and `b`. 

An array-of-array of strings condition is interpret as an or/disjunction: it is satisfied when any of the sub-arrays (interpereted as conjunctions) is satisfied. For example, `[["a"],["b","c"]]` is satisfied when the player has played either `a` *or* both `b` and `c`.

# Termination

The story is over when no more storylets are available. Once a storylet has been played (at least in this engine), it cannot be played again.