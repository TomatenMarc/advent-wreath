# Advent Wreath

A quiet, automatically illuminated Advent wreath. One more candle lights on each Advent Sunday according to the date in **Europe/Berlin**, regardless of the viewer's time zone. The candles stay lit through December 24 and go out on Christmas Day. The page checks the date every minute.

## Run with Docker

```sh
docker build -t advent-wreath .
docker run --rm -p 8080:80 advent-wreath
```

Open [http://localhost:8080](http://localhost:8080).

## GitHub Pages

The included workflow deploys pushes to `main`. In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The site will be available at `https://<owner>.github.io/<repository>/`.

## Test

With Node.js installed, run `npm test`. No packages need to be installed.
