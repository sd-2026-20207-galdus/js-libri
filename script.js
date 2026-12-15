const listatoLibri = document.querySelector(".listato-libri")
const endpoint = "http://127.0.0.1:5500/libri.json"

// fetch(endpoint)
//     .then(response => response.json)
//     .then(data => console.log(data))

const response = await fetch(endpoint)

const libri = await response.json()

async function nomeFunc() {

}

console.log(libri)

// metodo che funziona, ma costa più risorse

// libri.array.forEach(libro => {
//     listatoLibri.innerHTML += ` 
//     <li class="libro">
// <article>
//       <div class="media">
//         <img src="${libro.foto}" alt="Copertina di ${libro.titolo}" />
//       </div>
//       <div class="meta">
//         <h2>${libro.titolo}</h2>
//         <p>${libro.autore}</p>
//         <p> ${libro.genere}
//         <a href="${libro.link_acquisto}">Visualizza dettaglio</a>
//       </div>
//     </article>
//             </li>

//     `

// });

listatoLibri.innerHTML = libri.map(libro => {
    const html = `
     <li class="libro">
    <article>
          <div class="media">
            <img src="${libro.foto}" alt="Copertina di ${libro.titolo}" />
          </div>
          <div class="meta">
            <h2>${libro.titolo}</h2>
            <p>${libro.autore}</p>
            <p> ${libro.genere} </p>
            <p> prezzo: ${libro.prezzo} € </p>
            <a href="${libro.link_acquisto}">Visualizza dettaglio</a>
          </div>
        </article>
                </li>`
    return html
}).join("")