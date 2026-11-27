# Wedding wish page

One page: a welcome animation, an **Open** button, then a wish for the couple. No database, no login.

## Change the words

Edit only [public/xxsp6bw89k/text.js](public/xxsp6bw89k/text.js): the names, the date, the wish and the sign-off.

The opening picture is `welcome.gif` in the same folder. Set `openingImage: ""` to show the drawn couple instead. Only publish a picture you made or have permission to use.

The song is `music.mp3` in the same folder. It starts on the main page (most phones wait for the first tap) and repeats; set `music: ""` to turn it off. Only publish music you have permission to use.

## Preview on this Mac

Double-click `public/xxsp6bw89k/index.html`.

## Publish to Vercel (as a new project)

Run these in Terminal, one at a time:

```bash
cd ~/Documents/wedding-wishes
```

```bash
npx vercel@latest login
```

```bash
npx vercel@latest project add doa-pengantin-xxsp6
```

```bash
npx vercel@latest link --yes --project doa-pengantin-xxsp6
```

```bash
npx vercel@latest --prod
```

Share the **short** domain (shown as "Aliased", or under Domains in the Vercel dashboard) plus `/xxsp6bw89k/`, usually:

`https://doa-pengantin-xxsp6.vercel.app/xxsp6bw89k/`

Don't share the longer address with random letters; Vercel may ask visitors to sign in on that one. Test the link in a private window first.

If you edit the words later, run only the last command again.

## About the link

- The address is hard to guess and the page asks search engines not to list it (`noindex`).
- It is **not private**: anyone who has the link can open it, including people it is forwarded to.
- The bare domain shows "not found"; only the full link with the code works.
