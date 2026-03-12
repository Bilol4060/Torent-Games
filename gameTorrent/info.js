let urlApi = "https://69984bfad66520f95f172819.mockapi.io/games"
let gameName = document.querySelector("#gameName")
let gameImg = document.querySelector("#gameImg")
let gamePrice = document.querySelector("#gamePrice")
let gameDate = document.querySelector("#gameDate")
let gameJanr = document.querySelector("#gameJanr")
let gameDesc = document.querySelector("#gameDesc")

async function getData() {
    try {
        let res = await fetch(urlApi, {
            method: "GET"
        })

        let data = await res.json()
        console.log(data);
        renderData(data)
    } catch (err) {
        console.log(err);
    }
}

getData()

let params = new URLSearchParams(window.location.search)
let id = params.get("id")

function renderData(data) {

    let div = document.createElement("div")
    div.innerHTML = `

                    `
                        

}

renderData(data)