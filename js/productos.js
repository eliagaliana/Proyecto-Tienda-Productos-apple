const sectionTodosProductos = document.querySelector("#todos");
const sectionProductosDestacados = document.querySelector("#favoritos");
const sectionFiltrados = document.querySelector("#filtrados");
const form = document.querySelector("#formulario");

function pintarProducto(array, lugar) {
  const articleProducto = document.createElement("article");
  articleProducto.classList.add("producto");
  const figure = document.createElement("figure");
  const img = document.createElement("img");
  const divStar = document.createElement("div");
  divStar.classList.add("star");
  const iStar = document.createElement("i");
  if (array.destacado === true) {
    iStar.className = "fa-solid fa-star starama";
  } else {
    iStar.className = "fa-regular fa-star";
  }
  const p = document.createElement("p");
  const pTipo = document.createElement("p");
  pTipo.classList.add("tipo");
  const h3 = document.createElement("h3");
  const pIdp = document.createElement("p");
  pIdp.classList.add("idp");
  const pStock = document.createElement("p");
  pStock.classList.add("stock");
  const pPrecio = document.createElement("p");
  pPrecio.classList.add("precio");

  img.src = array.imagen;
  p.textContent = "Destacado";
  pTipo.textContent = array.categoria;
  h3.textContent = array.nombre;
  pIdp.textContent = array.sku;
  pStock.textContent = `Stock: ${array.stock}`;
  pPrecio.textContent = `${array.precio}€`;

  articleProducto.append(figure, pTipo, h3, pIdp, pStock, pPrecio);
  figure.append(img, divStar);
  divStar.append(iStar, p);

  lugar.appendChild(articleProducto);

  divStar.addEventListener("click", () => {
    array.destacado = !array.destacado;
    iStar.className = array.destacado
      ? "fa-solid fa-star starama"
      : "fa-regular fa-star";
    repintar();
  });
}

function pintarTodosProductos(array, sectionhtml) {
  sectionhtml.innerHTML = "";
  for (let j = 0; j < array.length; j++) {
    pintarProducto(array[j], sectionhtml);
  }
}

function pintarProductosDestacados(array, lugar) {
  const destacados = array.filter((producto) => producto.destacado === true);
  lugar.innerHTML = "";
  destacados.forEach((producto) => pintarProducto(producto, lugar));
}

pintarTodosProductos(pApple, sectionTodosProductos);
pintarProductosDestacados(pApple, sectionProductosDestacados);

form.addEventListener("submit", obtenerDatosForm);

function obtenerDatosForm(event) {
  event.preventDefault();
  filtrarPorNombrePrecio(event, pApple);
}

function filtrarPorNombrePrecio(event, array) {
  sectionFiltrados.innerHTML = "";

  const name = document.querySelector("#nombre").value.toLowerCase().trim();
  const precioMinInput = document.querySelector("#preciomin").value;
  const precioMaxInput = document.querySelector("#preciomax").value;

  const precioMin = precioMinInput === "" ? undefined : Number(precioMinInput);
  const precioMax = precioMaxInput === "" ? undefined : Number(precioMaxInput);

  const filtrados = array.filter((prod) => {
    const coincideNombre =
      name === "" || prod.nombre.toLowerCase().includes(name);

    const precio = Number(prod.precio);

    const min = precioMin === undefined || precio >= precioMin;
    const max = precioMax === undefined || precio <= precioMax;

    return coincideNombre && min && max;
  });

  if (name === "" && precioMin === undefined && precioMax === undefined) {
    pintarTodosProductos(array, sectionTodosProductos);
    sectionFiltrados.innerHTML = "";
  } else {
    if (filtrados.length > 0) {
      pintarTodosProductos(filtrados, sectionFiltrados);
    } else {
      sectionFiltrados.textContent = "No se han encontrado productos";
    }
  }
}

function repintar() {
  pintarTodosProductos(pApple, sectionTodosProductos);

  pintarProductosDestacados(pApple, sectionProductosDestacados);

  const name = document.querySelector("#nombre").value.toLowerCase().trim();
  const precioMinInput = document.querySelector("#preciomin").value;
  const precioMaxInput = document.querySelector("#preciomax").value;

  const precioMin = precioMinInput === "" ? undefined : Number(precioMinInput);
  const precioMax = precioMaxInput === "" ? undefined : Number(precioMaxInput);

  if (name === "" && precioMin === undefined && precioMax === undefined) {
    sectionFiltrados.innerHTML = "";
    return;
  }

  const resultadoActual = pApple.filter((prod) => {
    const coincideNombre =
      name === "" || prod.nombre.toLowerCase().includes(name);
    const precio = Number(prod.precio);
    const min = precioMin === undefined || precio >= precioMin;
    const max = precioMax === undefined || precio <= precioMax;
    return coincideNombre && min && max;
  });

  if (resultadoActual.length > 0) {
    pintarTodosProductos(resultadoActual, sectionFiltrados);
  } else {
    sectionFiltrados.textContent = "No se han encontrado productos";
  }
}
