const urlApi = "https://69984bfad66520f95f172819.mockapi.io/games"

let ctx = document.querySelector('#Chart')
let ctx2 = document.querySelector('#Chart2')



async function fetchData() {
    try {
        const response = await fetch(urlApi)
        const data = await response.json()
        console.log(data);

        const dataChart = {
            labels: data.map(item => item.gameName),
            datasets: [{
                label: 'My First Dataset',
                data: [65, 59, 80, 81, 56, 55, 40],
                borderColor: '#c210fe',
                tension: 0.1
            }]
        };
                
        new Chart(ctx, {
            type: 'line',
            data: dataChart,

        });

        // const dataChart2 = {
        //     labels: data.map(item => item.gameName),
        //     datasets: [{

        //         label: 'My First Dataset',
        //         data: [11, 16, 7, 3, 14],
        //         backgroundColor: [
        //             'rgb(255, 99, 132)',
        //             'rgb(75, 192, 192)',
        //             'rgb(255, 205, 86)',
        //             'rgb(201, 203, 207)',
        //             'rgb(54, 162, 235)'
        //         ],

        //     }]
        // };
        // new Chart(ctx2, {
        //     type: 'polarArea',
        //     data: dataChart2,
        //     options: {}
        // });
    } catch (err) {
        console.log(err);
    }
}

fetchData()





