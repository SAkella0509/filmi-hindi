# Filmi Hindi

A complete course in spoken Hindi for English speakers, written in English letters and told as one Bollywood-style story.

**Open it here: https://sakella0509.github.io/filmi-hindi/**

It has 90 lessons, practice where you hear, write and speak whole sentences, grammar explained in plain English, and two original animated films: *Mirch Wali Chai* and *Andhere Mein Kaun?*

Works best in Microsoft Edge, which includes two natural Hindi voices. Progress is saved in your browser.

## Using it offline from a folder

On Windows, open `Start Filmi Hindi.bat`. It also starts a small local helper so YouTube videos can play.

## Editing

Lessons live in `content/`, with extra practice sentences in `content/more.txt`. The grammar pages are in `assets/js/knots.js` and film captions in `assets/js/myfilms.js`. After changing them, run `node tools/build.js`. Don't edit `assets/js/data.js` or `assets/js/translit.js` by hand.

## Credits

- Picture stories: African Storybook through Storybooks Canada, and Pratham Books' StoryWeaver, under Creative Commons licences. Each story page shows its authors, licence and changes.
- Videos play from their makers' own YouTube channels.
- Fonts: Mukta and Yatra One. Review scheduling: ts-fsrs. Their licences are in `assets/`.
