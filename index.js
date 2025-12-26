const indonesiaCoor = [-2.548926, 118.0148634];
const jakartaCoor = [-6.2088, 106.8456];
const nurulFikriCoor = [-6.362649, 106.844439]

const myMap = L.map('map', {
    zoom: 17,
    center: nurulFikriCoor,
});

const nurulfikriMarker = L.marker(nurulFikriCoor)
nurulfikriMarker.addTo(myMap)

let tempMarker = null
let myPopUp = L.popup()

myMap.on('click', (event) => {
    if (tempMarker) {
        myMap.removeLayer(tempMarker);
    }
    tempMarker = L.marker(event.latlng).addTo(myMap);
    tempMarker.bindTooltip(`${event.latlng.toString()}`)
});

const rasterTileURL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

const baseTile = L.tileLayer(rasterTileURL, { foo: 'bar', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    
      scrollWheelZoom: false,
 }).addTo(myMap);
