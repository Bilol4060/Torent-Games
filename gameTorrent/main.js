const urlApi = "https://69984bfad66520f95f172819.mockapi.io/games"

let gameName = document.querySelector("#gameName")
let gameImg = document.querySelector("#gameImg")
let gameDate = document.querySelector("#gameDate")
let gameJanr = document.querySelector("#gameJanr")
let gameDesc = document.querySelector("#gameDesc")
let gamePrice = document.querySelector("#gamePrice")
let dashboard = document.querySelector("#dashboard")
let gamesManagement = document.querySelector("#gamesManagement")
let tbody = document.querySelector("#tbody")
let loginBtn = document.querySelector("#login")



async function addData() {

    let newData = {
        gameName: gameName.value,
        gameImg: gameImg.value,
        gameDate: gameDate.value,
        gameJanr: gameJanr.value,
        gameDesc: gameDesc.value,
        gamePrice: gamePrice.value
    }

    try {
        await fetch(urlApi, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(newData)
        })

        clearForm()
        getData()
    } catch (err) {
        console.log(err);
    }
}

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


function renderData(data) {
    tbody.innerHTML = ""

    data.forEach((item) => {
        let tr = document.createElement("tr")
        tr.className = "hover:bg-primary/5 transition-colors"
        tr.innerHTML = `
                            <td class="px-6 py-4">
                                <input
                                    class="rounded border-slate-300 dark:border-white/20 bg-transparent text-primary focus:ring-primary"
                                    type="checkbox" />
                            </td>
                            <td class="px-4 py-4 text-sm font-medium text-slate-400">#G-8802</td>
                            <td class="px-4 py-4">
                                <div class="w-12 h-16 rounded overflow-hidden bg-slate-800 border border-white/10 shadow-lg"
                                    data-alt="Neon cyberpunk city game cover art">
                                    <div
                                        class="w-full h-full bg-gradient-to-br from-indigo-600 to-primary/60 flex items-center justify-center">
                                        <img src="${item.gameImg}" alt="Game Cover" class="w-full h-full object-cover">
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <div class="font-bold text-slate-900 dark:text-slate-100">${item.gameName}</div>
                                <div class="text-xs text-slate-500">v1.4.2 stable</div>
                            </td>
                            <td class="px-6 py-4">
                                <span class="px-2 py-1 rounded bg-slate-100 dark:bg-white/10 text-xs font-medium">${item.gameJanr}</span>
                            </td>
                            <td class="px-6 py-4 text-sm">${item.gameDate}</td>
                            <td class="px-6 py-4 font-bold text-primary">${item.gamePrice}</td>
                            <td class="px-6 py-4">
                                <span
                                    class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                                    <span class="size-1.5 rounded-full bg-emerald-500"></span>
                                    Active
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <div class="flex items-center justify-end gap-2">
                                    <button
                                        class="p-2 rounded-lg hover:bg-primary/10 text-slate-400 hover:text-primary transition-all">
                                        <span class="material-symbols-outlined text-sm">edit</span>
                                    </button>
                                    <button
                                        class="p-2 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-all">
                                        <span class="material-symbols-outlined text-sm">delete</span>
                                    </button>
                                </div>
                            </td>
        `

        tbody.appendChild(tr)
    })
}
