# NETWORK.md

Site: https://flo-69.github.io/sdg-local-impact/

All screenshots were taken in Chrome DevTools (Network tab) on my live site.

## 1. The page request
- Method: GET
- Status code: 200 (OK)
- The browser asks GitHub's server for `index.html` and the server sends it back.
- Screenshot: ![page request](network-page.png)

## 2. The data.json request
- Method: GET
- Status code: 200 (OK)
- `script.js` calls `fetch("data.json")` after the page loads, so this is a second request to the same server.
- Screenshot: ![data.json request](network-data.png)

## 3. Three response headers and what they mean
1. `content-type: text/html; charset=utf-8` tells the browser the file is an HTML page, written in UTF-8 text. (For `data.json` it says `application/json`, so the browser knows it is JSON.)
2. `cache-control: max-age=600` tells the browser it can keep its copy for 600 seconds (10 minutes) before asking the server again.
3. `server: GitHub.com` says which server answered. My site is hosted by GitHub Pages.

## 4. Second load
- Status on the second load: 304 Not Modified, or the file loaded "(from disk cache)".
- Why: the browser already has a copy of the file. Either it reuses it without asking (cache), or it asks the server "has this changed?" using the ETag, and the server answers 304 with no file body. Both save time and data.
- Screenshot: ![second load](network-second.png)

## 5. Anatomy of my page URL
`https://flo-69.github.io/sdg-local-impact/`
- Scheme: `https` (the protocol, HTTP with encryption)
- Host: `flo-69.github.io` (my GitHub username plus GitHub's domain)
- Path: `/sdg-local-impact/` (the repository name, which is the folder of my site; the server sends `index.html` from it)

## 6. DNS
Command: `nslookup flo-69.github.io`

```
paste the result from your terminal here
```

DNS turns the name `flo-69.github.io` into an IP address, because computers connect with numbers, not names. The result shows GitHub's servers, not my own computer. All `github.io` sites share these addresses.

## 7. Static or dynamic?
My site is **static**. The server sends the same HTML, CSS, JavaScript and JSON files to everyone and runs no code of its own. The page changes only in the browser, because `script.js` builds the cards from `data.json`. Records that a visitor adds are saved in their own browser (localStorage), not on the server.
