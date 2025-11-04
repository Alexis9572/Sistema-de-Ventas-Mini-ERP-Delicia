import chalk from 'chalk';

let cart = [];

export function addToCart(product, quantity) {
  const existing = cart.find(p => p.id === product.id);
  if (existing) existing.cantidad += quantity;
  else cart.push({ ...product, cantidad: quantity });
  console.log(chalk.green(`Agregado ${quantity}x ${product.nombre} al carrito.`));
}

export function removeFromCart(query) {
  const index = cart.findIndex(p => p.id === query || p.nombre.toLowerCase() === String(query).toLowerCase());
  if (index >= 0) {
    const removed = cart.splice(index, 1)[0];
    console.log(chalk.yellow(`Eliminado: ${removed.nombre}`));
  } else console.log(chalk.red('Producto no encontrado en el carrito.'));
}

export function viewCart() {
  console.log(chalk.cyan.bold('\n--- CARRITO ACTUAL ---'));
  if (cart.length === 0) {
    console.log(chalk.yellow('Carrito vacío.'));
    return;
  }
  cart.forEach(p => console.log(`${p.cantidad}x ${p.nombre} - S/${(p.precio * p.cantidad).toFixed(2)}`));
  console.log(chalk.cyan('-------------------------\n'));
}

export function findProduct(lista, query) {
  return lista.find(p => p.id === query || p.nombre.toLowerCase() === String(query).toLowerCase());
}

export function displayProductDetails(p) {
  console.log(chalk.green(`\nProducto encontrado:`));
  console.log(`ID: ${p.id}`);
  console.log(`Nombre: ${p.nombre}`);
  console.log(`Precio: S/${p.precio}`);
  console.log(`Categoría: ${p.categoria}`);
}

export function calculateTotals() {
  if (cart.length === 0) {
    console.log(chalk.yellow('Carrito vacío.'));
    return { totalItems: 0 };
  }
  const totalItems = cart.reduce((acc, p) => acc + p.cantidad, 0);
  const subtotal = cart.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
  const discountPercentage = subtotal > 50 ? 10 : subtotal > 30 ? 5 : 0;
  const descuento = subtotal * (discountPercentage / 100);
  const igv = (subtotal - descuento) * 0.18;
  const totalGeneral = subtotal - descuento + igv;
  console.log(chalk.blue(`Subtotal: S/${subtotal.toFixed(2)}`));
  console.log(chalk.blue(`Descuento: ${discountPercentage}% (S/${descuento.toFixed(2)})`));
  console.log(chalk.blue(`IGV (18%): S/${igv.toFixed(2)}`));
  console.log(chalk.yellow.bold(`Total: S/${totalGeneral.toFixed(2)}`));
  return { totalItems, descuento, igv, totalGeneral, discountPercentage };
}

export function generateTicket() {
  console.log(chalk.magenta('\n--- TICKET DE COMPRA ---'));
  if (cart.length === 0) {
    console.log(chalk.yellow('No hay productos para generar ticket.'));
    return;
  }
  cart.forEach(p => console.log(`${p.cantidad}x ${p.nombre} - S/${(p.precio * p.cantidad).toFixed(2)}`));
  calculateTotals();
  console.log(chalk.magenta('Gracias por su compra!\n'));
  cart = [];
}

export function getTop3PricyProducts(lista) {
  console.log(chalk.green('\nTop 3 productos más caros:'));
  lista.sort((a, b) => b.precio - a.precio).slice(0, 3).forEach(p => console.log(`${p.nombre} - S/${p.precio}`));
}

export function getTopSellingProducts() {
  console.log(chalk.green('Productos más vendidos (simulación):'));
  console.log('1. Pan integral');
  console.log('2. Queso fresco');
  console.log('3. Galleta de vainilla');
}

export function getCartSummary() {
  console.log(chalk.green('\nResumen del carrito:'));
  viewCart();
}
