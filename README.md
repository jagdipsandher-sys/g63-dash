# G63 dash

A dash, drive recorder and car finder for a 2017 Mercedes AMG G63. It runs in the browser and installs to a phone's home screen.

- **Record a drive** with the phone's GPS alone, or with an OBD2 plug on a browser that supports Bluetooth or USB.
- **Review it** with a 3D car, telemetry, a route map and engine sound.
- **My car** remembers where you parked and gives walking directions.

Drives, parking spots and settings stay on the device. Nothing is uploaded. Map pictures come from Esri.

The app only reads from the car. It cannot clear codes or change settings. It is not a safety device.

## Files

`index.html` is the app. `sw.js` makes it work offline: raise the version in it when any other file changes.

## Credits

- 3D car based on [Mercedes-AMG G 65](https://sketchfab.com/3d-models/mercedes-amg-g-65-46e4138a69604e348058b91c58cd488f) by Mona x Supercars, CC BY 4.0, repainted and changed
- Engine sound cut from a real V8 recording, [Corvette C5 INOX 2001](https://freesound.org/people/Galarne/sounds/360451/) by Galarne, CC0
- Forest photo from Poly Haven, CC0
- [three.js](https://threejs.org), MIT. [Leaflet](https://leafletjs.com), BSD 2 Clause
- Maps: Esri and partners. Sample route from OpenStreetMap contributors, ODbL

Not connected with or endorsed by Mercedes-Benz.
