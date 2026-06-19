document.addEventListener("DOMContentLoaded", () => {
    cargarTags();

    document.getElementById("categorias").addEventListener("change", (e) => {
        cargarProductos(e.target.value);
    });
});

function cargarTags() {

    const categorias = document.getElementById("categorias");

    fetch("https://dummyjson.com/recipes/tags")
        .then(res => res.json())
        .then(tags => {

            tags.forEach(tag => {
                categorias.appendChild(new Option(tag, tag));
            });

            cargarProductos(tags[0]);
        })
        .catch(error => console.log(error));

}

function cargarProductos(tag) {

    const listadereceta = document.getElementById("listadereceta");

    fetch(`https://dummyjson.com/recipes/tag/${tag}`)
        .then(res => res.json())
        .then(datos => {

            listadereceta.innerHTML = "";

            datos.recipes.forEach(receta => {

                const tarjeta = document.createElement("div");

                tarjeta.className = "tarjeta";

                tarjeta.innerHTML = `
                    <img src="${receta.image}" alt="${receta.name}" width="100%">

                    <div class="info">
                        <h3>${receta.name}</h3>

                        <p><b>Ingredientes:</b></p>
                        <ul>
                            ${receta.ingredients.map(i => `<li>${i}</li>`).join("")}
                        </ul>

                        <p><b>Instrucciones:</b></p>
                        <ol>
                            ${receta.instructions.map(i => `<li>${i}</li>`).join("")}
                        </ol>
                    </div>
                `;

                listadereceta.appendChild(tarjeta);

            });

        })
        .catch(error => console.log(error));

}