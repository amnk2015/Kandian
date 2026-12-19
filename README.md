# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Wedding images, animation and music outside Lovable

The `.asset.json` files are pointers, not the media files themselves. The invitation
uses full URLs to this project's published site so images, the opening video and
the uploaded MP3 work on localhost or another host with an internet connection.
Keep that published site available while using these hosted media URLs.

To keep your own local copies (Node.js and `curl` required), run this once while online:

```sh
node scripts/download-wedding-media.mjs
```

Then add this line to `.env.local` and restart `npm run dev`:

```dotenv
VITE_WEDDING_ASSET_BASE_URL=/media
```

The script saves all media under `public/media`, including older animation assets.
Keep this folder when moving or hosting the exported project. The current second
screen is intentionally an illustrated card, not the older couple entrance video.
Local copies remove the media's dependency on Lovable; Google Maps and the remote
web fonts still need internet. To replace a file in code, pass a local URL such as
`/my-video.mp4` through `weddingAssetUrl`, or use its existing `.asset.json` pointer.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
