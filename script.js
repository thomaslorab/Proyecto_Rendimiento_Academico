
Papa.parse("StudentsPerformance.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,

    complete: function(resultado) {

        let estudiantes = resultado.data;

        // Crear las dos graficas
        let graficaMaterias = new Chart(document.getElementById("graficaMaterias"), {
            type: "bar",

            data: {
                labels: ["Matematicas", "Lectura", "Escritura"],

                datasets: [{
                    label: "Promedio de calificaciones",
                    data: [0, 0, 0],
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

        let graficaGenero = new Chart(document.getElementById("graficaGenero"), {
            type: "pie",

            data: {
                labels: ["Hombres", "Mujeres"],

                datasets: [{
                    data: [0, 0],
                    backgroundColor: ["#2563eb", "#ec4899"]
                }]
            },

            options: {
                responsive: true
            }
        });


        // Funcion para actualizar los resultados
        function actualizarResultados() {

            let generoSeleccionado = document.getElementById("genero").value;
            let grupoSeleccionado = document.getElementById("grupo").value;
            let educacionSeleccionada = document.getElementById("educacion").value;
            let preparacionSeleccionada = document.getElementById("preparacion").value;

            let estudiantesFiltrados = [];

            // Revisar los estudiantes
            for (let i = 0; i < estudiantes.length; i++) {

                let estudiante = estudiantes[i];

                if (generoSeleccionado != "todos" && estudiante.gender != generoSeleccionado) {
                    continue;
                }

                if (grupoSeleccionado != "todos" && estudiante["race/ethnicity"] != grupoSeleccionado) {
                    continue;
                }

                if (educacionSeleccionada != "todos" && estudiante["parental level of education"] != educacionSeleccionada) {
                    continue;
                }

                if (preparacionSeleccionada != "todos" && estudiante["test preparation course"] != preparacionSeleccionada) {
                    continue;
                }

                estudiantesFiltrados.push(estudiante);
            }


            // Calcular los resultados
            let totalMatematicas = 0;
            let totalLectura = 0;
            let totalEscritura = 0;

            let hombres = 0;
            let mujeres = 0;

            for (let i = 0; i < estudiantesFiltrados.length; i++) {

                totalMatematicas = totalMatematicas + Number(estudiantesFiltrados[i]["math score"]);

                totalLectura = totalLectura + Number(estudiantesFiltrados[i]["reading score"]);

                totalEscritura = totalEscritura + Number(estudiantesFiltrados[i]["writing score"]);

                if (estudiantesFiltrados[i].gender == "male") {
                    hombres = hombres + 1;
                } else if (estudiantesFiltrados[i].gender == "female") {
                    mujeres = mujeres + 1;
                }
            }


            // Calcular los promedios
            let promedioMatematicas = 0;
            let promedioLectura = 0;
            let promedioEscritura = 0;

            if (estudiantesFiltrados.length > 0) {

                promedioMatematicas = totalMatematicas / estudiantesFiltrados.length;
                promedioLectura = totalLectura / estudiantesFiltrados.length;
                promedioEscritura = totalEscritura / estudiantesFiltrados.length;
            }


            // Mostrar los resultados
            document.getElementById("total").textContent = estudiantesFiltrados.length;

            document.getElementById("matematicas").textContent = promedioMatematicas.toFixed(2);

            document.getElementById("lectura").textContent = promedioLectura.toFixed(2);

            document.getElementById("escritura").textContent = promedioEscritura.toFixed(2);
// Mostrar cantidad de estudiantes encontrados

document.getElementById("resultadosFiltro").textContent =
    "Mostrando " + estudiantesFiltrados.length + " de " + estudiantes.length + " estudiantes";


// Actualizar conclusion

if (estudiantesFiltrados.length > 0) {

    let promedios = [
        { materia: "Matemáticas", valor: promedioMatematicas },
        { materia: "Lectura", valor: promedioLectura },
        { materia: "Escritura", valor: promedioEscritura }
    ];

    let mayor = promedios[0];
    let menor = promedios[0];

    for (let i = 1; i < promedios.length; i++) {

        if (promedios[i].valor > mayor.valor) {
            mayor = promedios[i];
        }

        if (promedios[i].valor < menor.valor) {
            menor = promedios[i];
        }
    }

    document.getElementById("conclusionTexto").textContent =
        mayor.materia + " presenta el promedio más alto con " +
        mayor.valor.toFixed(2) + " puntos, mientras que " +
        menor.materia + " presenta el promedio más bajo con " +
        menor.valor.toFixed(2) + " puntos.";

} else {

    document.getElementById("conclusionTexto").textContent =
        "No se encontraron estudiantes con las características seleccionadas.";
}

            // Actualizar grafica de materias
            graficaMaterias.data.datasets[0].data = [
                promedioMatematicas,
                promedioLectura,
                promedioEscritura
            ];

            graficaMaterias.update();


            // Actualizar grafica de genero
            graficaGenero.data.datasets[0].data = [hombres, mujeres];

            graficaGenero.update();


            console.log("Estudiantes encontrados:", estudiantesFiltrados.length);
            console.log("Promedio de matematicas:", promedioMatematicas.toFixed(2));
            console.log("Promedio de lectura:", promedioLectura.toFixed(2));
            console.log("Promedio de escritura:", promedioEscritura.toFixed(2));
        }


        // Detectar cambios en los filtros
        document.getElementById("genero").addEventListener("change", actualizarResultados);

        document.getElementById("grupo").addEventListener("change", actualizarResultados);

        document.getElementById("educacion").addEventListener("change", actualizarResultados);

        document.getElementById("preparacion").addEventListener("change", actualizarResultados);


        // Mostrar los resultados iniciales
        actualizarResultados();

    }
});
// Boton para limpiar los filtros

document.getElementById("limpiarFiltros").addEventListener("click", function() {

    document.getElementById("genero").value = "todos";
    document.getElementById("grupo").value = "todos";
    document.getElementById("educacion").value = "todos";
    document.getElementById("preparacion").value = "todos";

    actualizarResultados();

});