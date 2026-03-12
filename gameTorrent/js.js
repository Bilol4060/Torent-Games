let urlApi = "https://69984bfad66520f95f172819.mockapi.io/games"

let gameName = document.querySelector("#gameName")
let gameImg = document.querySelector("#gameImg")
let gameDate = document.querySelector("#gameDate")
let gameJanr = document.querySelector("#gameJanr")
let gameDesc = document.querySelector("#gameDesc")
let bigCard = document.querySelector("#big_card")
let addbtn = document.querySelector("#addbtn")
let searchbtn = document.querySelector("#search_btn")
let updateBtn = document.querySelector("#update")
let empty = []

async function getData() {
    try {
        let res = await fetch(urlApi)
        let data = await res.json()

        allData = data

        console.log(data);
        renderData(allData)
    } catch (err) {
        console.log(err);
    }
}

getData()

function renderData(data) {
    bigCard.innerHTML = ""
    data.map((item) => {
        let div = document.createElement("div")
        div.className = "group bg-slate-900 rounded-xl overflow-hidden shadow-lg"

        div.innerHTML = `


                        <div class="relative aspect-[3/4] overflow-hidden">
                            <img alt="Shadow Realm horror survival game artwork"
                                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                data-alt="Shadow Realm horror survival game artwork"
                                src="${item.gameImg}" />
                        </div>                
                        <div class="p-6">
                            <div class="flex justify-between items-start mb-2">
                                <h3 class="font-bold text-xl group-hover:text-primary transition-colors">${item.gameName}</h3>
                                <div class="flex items-center gap-1 text-amber-400">
                                    <span class="material-symbols-outlined !text-sm fill-current">star</span>
                                    <span class="text-xs font-bold text-slate-400">4.7</span>
                                </div>
                            </div>
                            <p class="text-sm text-slate-500 dark:text-slate-400 mb-6">${item.gameDesc}</p>
                            <button onclick="deleteData(${item.id})"
                                class="w-full py-2.5 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary text-primary hover:text-white font-bold text-sm transition-all">
                                View Details
                            </button>
                        </div> `
        div.addEventListener("click", () => {
            window.location.href = `infoPage.html?id=${item.id}`
        })
        bigCard.appendChild(div)
    })

}

async function deleteData(id) {
    try {
        let res = await fetch(`${urlApi}/${id}`, {
            method: "delete"
        })
    } catch (err) {
        console.log(err);

    }
}

function editData(id) {
    try {
        console.log(id);
        gameName.value = empty[id].gameName
        gameImg.value = empty[id].gameImg
        gameDate.value = empty[id].gameDate
        gameJanr.value = empty[id].gameJanr
        gameDesc.value = empty[id].gameDesc

        shpionId = empty[id].id

        addbtn.style.display = "none"
        updateBtn.style.display = "block"

    } catch (err) {

    }
}

async function updateData(id) {

    let newData = {
        gameName: gameName.value,
        gameImg: gameImg.value,
        gameDate: gameDate.value,
        gameJanr: gameJanr.value,
        gameDesc: gameDesc.value
    }

    try {
        let res = await fetch(`${urlApi}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newData)
        })
        getData()
    } catch (err) {
        console.log(err);
    }
}


searchbtn.addEventListener("click", () => {
    let value = document.querySelector("#search_inp").value.toLowerCase()
    filterData(value)
})

function filterData(value) {

    let filtered = allData.filter(item =>
        item.gameName.toLowerCase().includes(value)
    )

    renderData(filtered)
}