
Papa.parse("StudentsPerformance.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,

    complete: function(resultado) {

        let estudiantes = resultado.data;

        let totalMatematicas = 0;
        let totalLectura = 0;
        let totalEscritura = 0;

        let hombres = 0;
        let mujeres = 0;

        for (let i = 0; i < estudiantes.length; i++) {

            totalMatematicas = totalMatematicas + Number(estudiantes[i]["math score"]);

            totalLectura = totalLectura + Number(estudiantes[i]["reading score"]);

            totalEscritura = totalEscritura + Number(estudiantes[i]["writing score"]);

            if (estudiantes[i].gender == "male") {
                hombres = hombres + 1;
            } else if (estudiantes[i].gender == "female") {
                mujeres = mujeres + 1;
            }
        }

        let promedioMatematicas = totalMatematicas / estudiantes.length;
        let promedioLectura = totalLectura / estudiantes.length;
        let promedioEscritura = totalEscritura / estudiantes.length;

        document.getElementById("total").textContent = estudiantes.length;

        document.getElementById("matematicas").textContent = promedioMatematicas.toFixed(2);

        document.getElementById("lectura").textContent = promedioLectura.toFixed(2);

        document.getElementById("escritura").textContent = promedioEscritura.toFixed(2);

        console.log("Total de estudiantes:", estudiantes.length);
        console.log("Promedio de matematicas:", promedioMatematicas.toFixed(2));
        console.log("Promedio de lectura:", promedioLectura.toFixed(2));
        console.log("Promedio de escritura:", promedioEscritura.toFixed(2));
        console.log("Hombres:", hombres);
        console.log("Mujeres:", mujeres);

        new Chart(document.getElementById("graficaMaterias"), {
            type: "bar",

            data: {
                labels: ["Matematicas", "Lectura", "Escritura"],

                datasets: [{
                    label: "Promedio de calificaciones",
                    data: [
                        promedioMatematicas,
                        promedioLectura,
                        promedioEscritura
                    ],
                    backgroundColor: ["#2563eb", "#16a34a", "#f59e0b"]
                }]
            },

            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });

        new Chart(document.getElementById("graficaGenero"), {
            type: "pie",

            data: {
                labels: ["Hombres", "Mujeres"],

                datasets: [{
                    data: [hombres, mujeres],
                    backgroundColor: ["#2563eb", "#ec4899"]
                }]
            },

            options: {
                responsive: true
            }
        });

    }
});
