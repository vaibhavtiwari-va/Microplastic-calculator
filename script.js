let chart;

function analyzeData() {

    const file =
        document.getElementById('csvFile').files[0];

    if (!file) {
        alert("Please upload CSV file");
        return;
    }

    Papa.parse(file, {

        header: true,

        complete: function(results) {

            const data = results.data;

            let scores = [];

            let tableHTML = `
            <table>
            <tr>
                <th>Scatter</th>
                <th>Transmission</th>
                <th>Turbidity</th>
                <th>Score</th>
                <th>Status</th>
            </tr>
            `;

            data.forEach(row => {

                let scatter =
                    Number(row.scatter);

                let transmission =
                    Number(row.transmission);

                let turbidity =
                    Number(row.turbidity);

                let score =
                    (scatter * 0.6) +
                    (transmission * 0.3) +
                    (turbidity * 0.1);

                scores.push(score);

                let status;

                if(score < 30)
                    status="Safe";
                else if(score < 60)
                    status="Moderate";
                else
                    status="Dangerous";

                tableHTML += `
                <tr>
                    <td>${scatter}</td>
                    <td>${transmission}</td>
                    <td>${turbidity}</td>
                    <td>${score.toFixed(2)}</td>
                    <td>${status}</td>
                </tr>
                `;
            });

            tableHTML += "</table>";

            document.getElementById(
                "tableContainer"
            ).innerHTML = tableHTML;

            document.getElementById(
                "samples"
            ).innerText = scores.length;

            let avg =
                scores.reduce((a,b)=>a+b,0)
                / scores.length;

            document.getElementById(
                "avgScore"
            ).innerText =
                avg.toFixed(2);

            let overall;

            if(avg < 30)
                overall="Safe";
            else if(avg < 60)
                overall="Moderate";
            else
                overall="Dangerous";

            document.getElementById(
                "status"
            ).innerText = overall;

            createChart(scores);

        }

    });

}

function createChart(scores){

    const ctx =
        document.getElementById(
            'scoreChart'
        );

    if(chart)
        chart.destroy();

    chart =
        new Chart(ctx, {

        type:'bar',

        data:{
            labels:
                scores.map(
                    (_,i)=>"Sample "+(i+1)
                ),

            datasets:[{
                label:
                    'Microplastic Score',

                data:scores
            }]
        }

    });

}