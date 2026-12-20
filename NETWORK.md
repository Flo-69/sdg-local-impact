# NETWORK.md

Site: https://YOUR-USERNAME.github.io/sdg-local-impact/

(Replace every ___ and YOUR-USERNAME. Add your screenshots to the repo and link them like this: ![page request](network-page.png))

## 1. The page request
- Method: ___ (GET)
- Status code: ___ (200)
- Screenshot: ![page request](network-page.png)

## 2. The data.json request
- Method: ___
- Status code: ___
- Screenshot: ![data.json request](network-data.png)

## 3. Three response headers and what they mean
1. `content-type`: ___ means ___
2. `cache-control`: ___ means ___
3. `server`: ___ means ___

## 4. Second load
- Status on the second load: ___ (304 or "from cache")
- Why: ___ (the browser kept a copy, or asked the server if the file changed)
- Screenshot: ![second load](network-second.png)

## 5. Anatomy of my page URL
- Scheme: https
- Host: ___ (YOUR-USERNAME.github.io)
- Path: ___ (/sdg-local-impact/)

## 6. DNS
Command: `nslookup YOUR-USERNAME.github.io`

```
paste the result here
```

## 7. Static or dynamic?
___ (static), because ___
