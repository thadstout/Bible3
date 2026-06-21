# Bible 3.0

Bible 3.0 is a Netlify-ready Bible answer app.

It is designed to answer questions from the King James Bible with a strict Scripture-only constitution.

## Exact GitHub Root Structure

Your GitHub repository must show these items at the top level:

```text
index.html
app.js
styles.css
package.json
netlify.toml
netlify/
README.md
```

Inside the `netlify` folder:

```text
netlify/functions/answer.cjs
netlify/functions/ai-test.cjs
netlify/functions/bibleSearch.cjs
netlify/functions/constitution.cjs
netlify/functions/health.cjs
netlify/functions/search.cjs
```

Do not move the function files to the root.

## Netlify Setup

1. Create or open your GitHub repository.
2. Delete the old files if needed.
3. Upload everything inside this `Bible-3.0` folder to the root of the repo.
4. In Netlify, connect the repo.
5. Build command: leave blank.
6. Publish directory: leave blank or use `.`.
7. Add Environment Variable:

```text
OPENAI_API_KEY = your OpenAI API key
```

8. Deploy.

## Test URLs

After deployment, test these in your browser:

```text
https://YOUR-SITE.netlify.app/api/health
https://YOUR-SITE.netlify.app/api/ai-test
```

You can also test the raw Netlify function:

```text
https://YOUR-SITE.netlify.app/.netlify/functions/health
```

If `/api/health` works but `/api/ai-test` fails, your Netlify function is working but the OpenAI key is missing or invalid.

If both say page not found, the `netlify/functions` folder is not in the repo root.

## Bible 3.0 Constitution

1. The King James Bible is the authority for answers in this app.
2. Scripture interprets Scripture.
3. Context comes before isolated proof-texting.
4. Go where the Bible goes and stop where the Bible stops.
5. Clear Scripture gives clear answers; silence does not create a command.
6. Do not use commentaries, historians, religious tradition, or outside authorities.
7. Speak truthfully, plainly, and graciously.
8. Provide Scripture references and concise explanation.
9. If the question is outside the app's Bible-answer scope, say so briefly and ask for a Bible-related question.
10. If Scripture gives principles but not a direct command, say that clearly.

## Important

This version includes a small KJV seed passage bank. It is functional for testing and can be expanded later with a full KJV passage database.
