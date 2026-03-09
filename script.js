//Programacion

let productos = [200,150,300,120,500];
console.log(productos)


productos.sort();
productos.shift();

console.log(productos,"<-eliminado el menor numero")

productos.unshift(600)

console.log(productos,"<-annadido producto nuevo al principio")

let nuevoArrayEnvio=[]

nuevoArrayEnvio = productos.map(envio => envio + 3.5);

console.log(nuevoArrayEnvio,"<-Precios de envio añadidos")

console.log("USANDO FOR EACH PARA MOSTRAR EL PRIMER ARRAY")
productos.forEach(valor => console.log(valor));

console.log("USANDO FOR EACH PARA MOSTRAR EL SEGUNDO ARRAY")
nuevoArrayEnvio.forEach(valor => console.log(valor));

