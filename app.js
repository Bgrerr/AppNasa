const key = 'K0uI9RCA8bcVL6Wq3mo35H9RaLs8n81NmOoW7QNn'
const date = new Date ()
const formatDate = (d) => d.toISOString().split('T')[0]
const today = new Date(date)
async function APOD(){

    const day1 = new Date(date)
    const day2 = new Date(date)

    day1.setDate(date.getDate() - 1)
    day2.setDate(date.getDate() - 2)

    const startDate = formatDate(day2)
    const endDate = formatDate(today)

    const url = `https://api.nasa.gov/planetary/apod?api_key=${key}&start_date=${startDate}&end_date=${endDate}`

    const respuesta = await fetch(url)
    const datos = await respuesta.json()

    const contenedor = document.getElementById('apod-result')
    contenedor.innerHTML = ''

    datos.forEach(item => {
        if (item.media_type === 'image') {
            const elemento = document.createElement('div');
            elemento.innerHTML = `
                <img src="${item.url}" alt="Imagen del Día de la NASA"">
                <p>${item.explanation}</p>
                <hr/>
            `;
            contenedor.appendChild(elemento);
        }
    });

}

async function WMS() {
    const capas = [
    {
        nombre: "Color Real",
        url: `https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=MODIS_Terra_CorrectedReflectance_TrueColor&FORMAT=image/jpeg&WIDTH=800&HEIGHT=400&CRS=EPSG:4326&BBOX=-180,-90,180,90&TIME=${formatDate(today)}`
    },
    {
        nombre: "Temperatura de superficie",
        url: `https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=MODIS_Terra_Land_Surface_Temp_Day&FORMAT=image/png&WIDTH=800&HEIGHT=400&CRS=EPSG:4326&BBOX=-180,-90,180,90&TIME=${formatDate(today)}`
    },
    {
        nombre: "Aerosol",
        url: `https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=MODIS_Terra_Aerosol&FORMAT=image/png&WIDTH=800&HEIGHT=400&CRS=EPSG:4326&BBOX=-180,-90,180,90&TIME=${formatDate(today)}`
    },
    ];

    const contenedor = document.getElementById('wms-result');
    contenedor.innerHTML = '';

    capas.forEach(capa => {
        const elemento = document.createElement('div');
        elemento.innerHTML = `
            <h3>${capa.nombre}</h3>
            <img src="${capa.url}" alt="${capa.nombre}"">
            <hr/>
        `;
        console.log(capa)
        contenedor.appendChild(elemento);
    });

}

async function marsRovers(){
    const soles = [
        document.getElementById("mars-sol1").value,
        document.getElementById("mars-sol2").value,
        document.getElementById("mars-sol3").value
    ];

    const contenedor = document.getElementById('mars-rovers-result');
    contenedor.innerHTML = '';

    for (let sol of soles) {
        if (!sol) {
            contenedor.innerHTML += `<p>Ingresa un valor.</p>`;
            continue;
        }

        const url = `https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=${sol}&api_key=${key}`;
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        if (datos.photos.length === 0) {
            contenedor.innerHTML += `<p>No se encontraron fotos para el sol ${sol}</p>`;
            continue;
        }

        const foto = datos.photos[0];
        const div = document.createElement('div');
        div.innerHTML = `
            <h3>Sol ${sol}</h3>
            <img src="${foto.img_src}" alt="Marte">
            <p>Cámara: ${foto.camera.full_name}</p>
            <p>Vehículo: ${foto.rover.name}</p>
            <hr/>
        `;
        contenedor.appendChild(div);
    }
}

async function techtransfer(){
    const url = `https://api.nasa.gov/techtransfer/patent/?engine&api_key=${key}`

    const respuesta = await fetch(url)
    const datos = await respuesta.json()

    const contenedor = document.getElementById('tech-transfer-result')
    contenedor.innerHTML = ''

    datos.results.slice(0,5).forEach(patente => {
        const imagen = patente [10]
        const descripcionRaw = patente[3]
        const descripcion = descripcionRaw.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ')

        const div = document.createElement('div')
        div.innerHTML = `
            <h3>${patente[1]}</h3>
            <img src="${imagen}" alt="${patente}">
            <p>${descripcion}</p>
            <hr/>
        `
        contenedor.appendChild(div)
    })

}

document.querySelectorAll('.desplegable').forEach((boton, i) => {
    const contenido = document.querySelectorAll('.contenido')[i];
    boton.addEventListener('click', () => {
        if (contenido.style.display === "block") {
            contenido.style.display = "none";
        } else {
            contenido.style.display = "block";
        }
    });
});

async function init() {
    await APOD()
    await WMS()
    await marsRovers()
    await techtransfer()
}
document.addEventListener('DOMContentLoaded', init);