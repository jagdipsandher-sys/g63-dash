# G63 dash

A dash, drive recorder and car finder for a 2017 Mercedes AMG G63. It runs in the browser and installs to a phone's home screen.

- **Record a drive** with the phone's GPS alone, or with an OBD2 plug on a browser that supports Bluetooth or USB.
- **Review it** with a 3D car, telemetry, a route map and engine sound.
- **Show mode** and the **Sound** button run the car up and down its seven gears, with backfires.
- **Manual** is the owner's copy, encrypted. It opens only from the owner's private link.
- **My car** remembers where you parked and gives walking directions.

Drives, parking spots and settings stay on the device. Nothing is uploaded. Map pictures come from Esri.

The app only reads from the car. It cannot clear codes or change settings. It is not a safety device.

## Files

`index.html` is the app. `sw.js` makes it work offline: raise the version in it when any other file changes, including the encrypted pages in `man/`.

## Credits

- 3D car based on [Mercedes-AMG G 65](https://sketchfab.com/3d-models/mercedes-amg-g-65-46e4138a69604e348058b91c58cd488f) by Mona x Supercars, CC BY 4.0, repainted and changed
- Exhaust acoustics from [engine-sim](https://github.com/ange-yaghi/engine-sim), copyright 2022 AngeTheGreat (Ange Yaghi), MIT licence. Full notice in `LICENSES.txt`
- Forest photo from Poly Haven, CC0
- [three.js](https://threejs.org), MIT. [Leaflet](https://leafletjs.com), BSD 2 Clause
- Maps: Esri and partners. Sample route from OpenStreetMap contributors, ODbL

Not connected with or endorsed by Mercedes-Benz.
