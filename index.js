const indonesiaCoor = [-2.548926, 118.0148634];
const jakartaCoor = [-6.2088, 106.8456];
const nurulFikriCoor = [-6.362649, 106.844439]


const myMap = L.map('map', {
    zoom: 17,
    center: nurulFikriCoor,
});

const nurulfikriMarker = L.marker(nurulFikriCoor)
nurulfikriMarker.bindTooltip("STT Terpadu Nurulfikri")
nurulfikriMarker.addTo(myMap)

let myPopUp = L.popup()
let tempMarker = null

myMap.on('click', (event) => {
    const { lat, lng } = event.latlng;

    // Isi input form
    document.getElementById('lat').value = lat.toFixed(6);
    document.getElementById('lng').value = lng.toFixed(6);

    // Hapus marker sementara sebelumnya
    if (tempMarker) {
        myMap.removeLayer(tempMarker);
    }

    // Marker sementara (preview)
    tempMarker = L.marker([lat, lng]).addTo(myMap);
    tempMarker.bindTooltip(`Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}`).openTooltip();
});

const locations = [];
function addMarker(location) {
    const marker = L.marker([location.lat, location.lng]).addTo(myMap);

    marker.bindPopup(`
        <strong>${location.name}</strong><br>
        Jenis: ${location.type}<br>
        Lat: ${location.lat}<br>
        Lng: ${location.lng}
    `);
}


const rasterTileURL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

const baseTile = L.tileLayer(rasterTileURL, {
    foo: 'bar', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',

    scrollWheelZoom: false,
}).addTo(myMap);

let form = document.getElementById('locationForm')

form.addEventListener('submit', function (event) {
    event.preventDefault()

    let name = document.getElementById('name').value.trim();
    let type = document.getElementById('type').value;
    let lat = parseFloat(document.getElementById('lat').value)
    let lng = parseFloat(document.getElementById('lng').value)

    if (!name) {
        alert('Nama harus diisi')
        return;
    }

    if (isNaN(lat) || isNaN(lng)) {
        alert('Latitude dan Longitude harus berupa angka.');
        return;
    }

    const newLocation = { name, type, lat, lng };

    // Simpan ke array (simulasi penyimpanan data)
    locations.push(newLocation);

    // Tambahkan ke peta
    addMarker(newLocation);

    if (tempMarker) {
        myMap.removeLayer(tempMarker);
        tempMarker = null;
    }


    // Reset form
    form.reset();

    alert('Lokasi berhasil ditambahkan ke peta.');

})