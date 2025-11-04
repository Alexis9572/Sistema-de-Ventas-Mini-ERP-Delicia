import chalk from 'chalk';
import promptSync from 'prompt-sync';
import { productos } from './data/productos.js';
import * as ventasService from './services/ventas.js';

const prompt = promptSync({ sigint: true });

function displayMenu() {
  console.log(chalk.blue.bold('\n====================================='));
  console.log(chalk.green.bold('¡Bienvenido al sistema Mini-ERP Delicia!'));
  console.log(chalk.blue.bold('====================================='));
  console.log(chalk.cyan('1. Registrar venta (Agregar/Eliminar productos)'));
  console.log(chalk.cyan('2. Listar productos (Catálogo)'));
  console.log(chalk.cyan('3. Buscar producto'));
  console.log(chalk.cyan('4. Ver carrito'));
  console.log(chalk.cyan('5. Calcular totales (Resumen de precios)'));
  console.log(chalk.cyan('6. Generar ticket y finalizar compra'));
  console.log(chalk.cyan('7. Reportes'));
  console.log(chalk.red('8. Salir'));
  console.log(chalk.blue('====================================='));
}

function registrarVenta() {
  console.log(chalk.yellow.bold('\n--- REGISTRO DE VENTA ---'));
  let adding = true;

  while (adding) {
    const productQuery = prompt(chalk.white('Buscar producto por ID o Nombre (o "e" para eliminar, "v" para ver carrito, "f" para finalizar): '));

    if (productQuery.toLowerCase() === 'f') {
      adding = false;
      continue;
    }
    if (productQuery.toLowerCase() === 'v') {
      ventasService.viewCart();
      continue;
    }
    if (productQuery.toLowerCase() === 'e') {
      const deleteQuery = prompt(chalk.yellow('ID o Nombre del producto a ELIMINAR del carrito: '));
      if (deleteQuery.trim() !== '') {
        ventasService.removeFromCart(isNaN(parseInt(deleteQuery, 10)) ? deleteQuery : parseInt(deleteQuery, 10));
      } else {
        console.log(chalk.red('[ERROR] Entrada vacía. Cancelando eliminación.'));
      }
      continue;
    }

    const product = ventasService.findProduct(productos, isNaN(parseInt(productQuery, 10)) ? productQuery : parseInt(productQuery, 10));
    if (!product) {
      console.log(chalk.red('[ERROR] Producto no encontrado en el catálogo.'));
      continue;
    }

    const quantityInput = prompt(chalk.white(`Cantidad de "${product.nombre}" a agregar: `));
    const quantity = parseInt(quantityInput, 10);
    if (isNaN(quantity) || quantity <= 0) {
      console.log(chalk.red('[ERROR] Cantidad inválida. Debe ser un número entero positivo.'));
      continue;
    }
    ventasService.addToCart(product, quantity);
    let another = prompt(chalk.white('¿Agregar otro producto? (s/n): ')).toLowerCase();
    if (another !== 's') adding = false;
  }
}

function listarProductos() {
  console.log(chalk.green.bold('\n--- CATÁLOGO DE PRODUCTOS ---'));
  console.log(chalk.white('ID\tProducto\t\t\tPrecio\t\tCategoría'));
  console.log(chalk.white('----------------------------------------------------------------'));
  productos.forEach(p => {
    const id = String(p.id).padEnd(4, ' ');
    const nombre = p.nombre.padEnd(20, ' ');
    const precio = `S/${p.precio.toFixed(2)}`.padEnd(10, ' ');
    console.log(`${id}\t${nombre}\t${precio}\t${p.categoria}`);
  });
  console.log(chalk.green('----------------------------------------------------------------\n'));
}

function buscarProducto() {
  console.log(chalk.yellow.bold('\n--- BÚSQUEDA DE PRODUCTO ---'));
  const query = prompt(chalk.white('Ingrese ID o Nombre del producto a buscar: '));
  if (query.trim() === '') {
    console.log(chalk.red('[ERROR] Búsqueda cancelada: entrada vacía.'));
    return;
  }
  const product = ventasService.findProduct(productos, isNaN(parseInt(query, 10)) ? query : parseInt(query, 10));
  if (product) ventasService.displayProductDetails(product);
  else console.log(chalk.red('\n[ERROR] Producto no encontrado en el catálogo.'));
}

function mostrarReportes() {
  console.log(chalk.magenta.bold('\n--- SUBMENÚ DE REPORTES ---'));
  console.log(chalk.magenta('1. Top 3 productos más caros (Catálogo)'));
  console.log(chalk.magenta('2. Productos más vendidos (Sesión)'));
  console.log(chalk.magenta('3. Resumen del carrito actual'));
  console.log(chalk.red('4. Volver al menú principal'));
  console.log(chalk.magenta('------------------------------'));
  const option = prompt(chalk.white('Seleccione una opción de reporte: '));

  switch (option.trim()) {
    case '1': ventasService.getTop3PricyProducts(productos); break;
    case '2': ventasService.getTopSellingProducts(productos); break;
    case '3': ventasService.getCartSummary(); break;
    case '4': console.log(chalk.yellow('Volviendo al menú principal...')); break;
    default: console.log(chalk.red('[ERROR] Opción no válida.'));
  }
}

let running = true;
console.log(chalk.green.bold('¡Bienvenido al sistema Mini-ERP Delicia!'));

while (running) {
  displayMenu();
  const choice = prompt(chalk.yellow('Seleccione una opción: '));
  switch (choice.trim()) {
    case '1': registrarVenta(); break;
    case '2': listarProductos(); break;
    case '3': buscarProducto(); break;
    case '4': ventasService.viewCart(); break;
    case '5': ventasService.calculateTotals(); break;
    case '6': ventasService.generateTicket(); break;
    case '7': mostrarReportes(); break;
    case '8': running = false; console.log(chalk.cyan.bold('\nGracias por usar el sistema Delicia. ¡Hasta pronto!')); break;
    default: console.log(chalk.red('[ERROR] Opción no válida.')); break;
  }
}
