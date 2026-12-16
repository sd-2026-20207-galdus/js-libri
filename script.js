const listatoLibri = document.querySelector(".listato-libri")
const endpoint = "http://127.0.0.1:5500/libri.json"

// fetch(endpoint)
//     .then(response => response.json)
//     .then(data => console.log(data))

// const response = await fetch(endpoint)

// const libri = await response.json()

let isLoading = false



async function fetchData() {
  try {
    isLoading = true
    listatoLibri.innerHTML = "caricamento in corso"
    const response = await fetch(endpoint)

    const libri = await response.json()
    console.log(libri)

    return libri

  }

  catch (error) {
    console.error(error)
    listatoLibri.innerHTML = "i libri non si sono caricati, riprova più tardi"

  }

  finally {
    isLoading = false
    console.log("operazione completata")
  }

}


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

// qui devo dichiarare la variabile libri, perchè anche se libri è nel return, comunque non è disponibile globalmente,
// all'interno della funzione non è accessibile all'esterno.
// Uso await per aspettare che la Promise venga risolta e recuperare il valore.
// posso usare await fuori da una funzione async, perchè è un top level await introdotto tramite un javascript module nell'html quando ho collegato lo script:  <script src="script.js" type="module"></script>
const libri = await fetchData()

console.log(libri)

if (isLoading) {
  listatoLibri.innerHTML = "caricamento in corso"
} else {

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
}
