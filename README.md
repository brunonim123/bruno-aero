# Bruno Aero use case

![The old website, then the new 3D version with the aircraft and the drones](.github/before-after.webp)

Someone from the community came to us with a website and no idea where to take it. They had the projects and the words, but no creative direction for how the site should look or feel.

So we thought: let's just build it live.

This is the result. Four separate screens became one continuous 3D flight that you control by scrolling.

## Follow us

Want to learn how to build things like this, or bring us your own idea? Come and join in.

- **Skool:** [Alchemy AI Hub](https://www.skool.com/alchemyaihub)
- **Instagram:** [@alchemycreativeai](https://www.instagram.com/alchemycreativeai/)

## What it does

- The aircraft builds itself from scattered points, to a drawing, to solid metal, then opens up part by part.
- A drone comes apart to show what is inside it.
- Hundreds of drones organise themselves, one leaves its track, and the visitor decides what happens next.
- The drones finish by forming the year 2029 above a live countdown.
- Visitors who ask for less motion get a calmer version. Browsers without 3D get a still image and all of the text.

## Run it on your computer

1. Click the green **Code** button above, then **Download ZIP**, and unzip it.
2. Install [Node.js](https://nodejs.org/) if you do not have it.
3. Open a terminal in the unzipped folder and run:

```
npx serve
```

4. Open the address it shows in your browser.

Opening `index.html` by double-clicking will not work, because browsers block the 3D files when they are loaded that way.

## Make it your own

| To change | Look in |
|---|---|
| Words and sections | `index.html` |
| Colours, type and spacing | `css/tokens.css` |
| Camera moves and 3D scene | `js/scene.js` |
| The drones | `js/drone.js` and `js/swarm.js` |

It is plain HTML, CSS and JavaScript with no build step. The 3D uses [Three.js](https://threejs.org/) and the text animation uses [GSAP](https://gsap.com/).

## Good to know

This is a design prototype. The aircraft and drone system are concept illustrations with sample data, not finished products. The privacy, terms, cookies and refunds pages are drafts, so do not reuse them as legal text.

It is shared so you can learn from it. The BRUNO AERO name, logo, writing and aircraft model belong to BRUNO AERO, so please swap in your own. Three.js, GSAP and the fonts keep their own licences.
