
// 1. Contar caracteres de una frase publicitaria
let frase = "La tecnología avanza";
let longitud = frase.length;
console.log("La frase tiene 19 caracteres.");

// 2. Contar apariciones de una vocal en un título
let titulo = "Programación avanzada";
let vocal = "a";
let contadorVocal = 0;
let tituloMinuscula = titulo;
for (let i = 0; i < tituloMinuscula.length; i++) {
  if (tituloMinuscula[i] === vocal) {
    contadorVocal++;
  }
}
console.log("La vocal 'a' aparece 5 veces."); 

// 3. Invertir un nombre de producto
let producto = "Laptop";
let productoInvertido = "";
for (let i = producto.length - 1; i >= 0; i--) {
  productoInvertido += producto[i];
}
console.log(productoInvertido);

// 4. Comparar nombres de ciudades por longitud
let ciudad1 = "Milagro";
let ciudad2 = "Guayaquil";
if (ciudad1.length > ciudad2.length) {
  console.log("La palabra '" + ciudad1 + "' tiene más letras.");
} else if (ciudad2.length > ciudad1.length) {
  console.log("La palabra '" + ciudad2 + "' tiene más letras.");
} else {
  console.log("Ambas palabras tienen la misma cantidad de letras.");
}

// 5. Obtener iniciales de un cargo profesional
let cargo = "Director General Académico";
let palabrasCargo = cargo.split(" ");
let iniciales = "";
for (let i = 0; i < palabrasCargo.length; i++) {
  iniciales += palabrasCargo[i][0];
  if (i < palabrasCargo.length - 1) {
    iniciales += ".";
  }
}
iniciales += ".";
console.log(iniciales);


// 1.Contar caracteres de varias frases publicitarias 
let frases = ["La tecnología avanza" , "Innovar para crecer", "Calidad garantizada"];
for (let i = 0; i < frases.length; i++) {
    let cantidad = frases[i].length;
    console.log(frases[i] + " = " + cantidad + " caracteres" );
}

// 2. Contar apariciones de una vocal en cada titulo
let titulos = ["Programación avanzada", "Desarrollo web", "Análisis de datos"];
let letra = 'a';
for (let i = 0; i < titulos.length; i++) {
    let contador = 0;
    for (let j = 0; j < titulos[i].length; j++) {
        if (titulos[i][j] === vocal) {
            contador++;
        }
    }
    console.log(titulos[i] + " = " + contador + " veces la '" + vocal + "'");
}

// 3. Invertir los nombres de varios productos
let productos = ["Laptop", "Celular", "Tablet"];
for (let i = 0; i < productos.length; i++) {
    let invertido = '';
    for (let j = productos[i].length - 1; j >= 0; j--) {
        invertido += productos[i][j];
    }
    console.log(productos[i] + " = " + invertido);
}

// 4. Comparar longitudes de nombres de ciudades 
let ciudades = ["Milagro", "Guayaquil", "Quito", "Cuenca"];
let nombreMasLargo = ciudades[0];
for (let i = 1; i < ciudades.length; i++) {
    if (ciudades[i].length > nombreMasLargo.length) {
        nombreMasLargo = ciudades[i];
    }
}
console.log("La ciudad con más letras es " + nombreMasLargo + " (" + nombreMasLargo.length + " letras)")


// 5. Obtener iniciales de varios cargos profecionales 
let cargos = ["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"];
for (let i = 0; i < cargos.length; i++) {
    let palabras = cargos[i].split(" ");
    let iniciales = "";
    for (let j = 0; j < palabras.length; j++) {
        iniciales += palabras[j][0] + ".";
    }
    console.log(cargos[i] + " -> " + iniciales);
}


// 1.Promedio de calificacion mayores a 70 
let notas = [65, 80, 90, 50, 75];
let suma = 0;
let cantidadd = 0;
for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= 70) {
        suma += notas[i];
        cantidad++;
    }
}
let promedio = cantidad > 0 ? suma / cantidad : 0;
console.log("Promedio de notas >= 70: " + promedio);


// 2. Contar cuantos numeros negativos se ingresan
let valoress = [3, -5, 0, 7, -1, -8];
let negativos = 0;
for (let i = 0; i < valores.length; i++) {
    if (valores[i] < 0) {
        negativos++;
    }
}
console.log("Cantidad de negativos: " + negativos);

// 3. Promedio de edades: mayores vs menores de edad 
let n = 5;
console.log("Ingrese número de personas: " + n);

let edadees = [17, 20, 35, 15, 18];
console.log("Edades: " + edades.join(", "));

let sumaMayor = 0;
let sumaMenor = 0;
let cantMayores = 0;
let cantMenores = 0;

for (let i = 0; i < edades.length; i++) {
  if (edades[i] >= 18) {
    sumaMayor += edades[i];
    cantMayores++;
  } else {
    sumaMenor += edades[i];
    cantMenores++;
  }
}

let promedioMayoress = cantMayores > 0 ? (sumaMayores / cantMayores) : 0;
let promedioMenoress = cantMenores > 0 ? (sumaMenores / cantMenores) : 0;

console.log("Promedio de mayores de edad: " + promedioMayores.toFixed(2));
console.log("Promedio de menores de edad: " + promedioMenores.toFixed(2));




// 4. Mostrar la tabla de multiplicar de un numero 
let numero = 4;
console.log("Ingrese un número: " + numero);
console.log("Tabla del 4:");

for (let i = 1; i <= 10; i++) {
  console.log(numero + " × " + i + " = " + (numero * i));
}



// 5. Promedio de numeros pares e impares 
let cantidad = 6;
console.log("Ingrese cantidad de números: " + cantidad);

let valores = [2, 5, 8, 9, 4, 7];
console.log("Valores: " + valores.join(", "));

let sumPares = 0;
let sumImpares = 0;
let cantPares = 0;
let cantImpares = 0;
for (let i = 0; i < valores.length; i++) {
  if (valores[i] % 2 === 0) {
    sumPares += valores[i];
    cantPares++;
  } else {
    sumImpares += valores[i];
    cantImpares++;
  }
}

let promPares = cantPares > 0 ? (sumaPares / cantPares) : 0;
let promImpares = cantImpares > 0 ? (sumaImpares / cantImpares) : 0;

console.log("Promedio de pares: " + promPares.toFixed(2));
console.log("Promedio de impares: " + promImpares.toFixed(2));



// 1. Promedio de calificaciones mayores o iguales a 70
let calificaciones = [65, 80, 90, 50, 75];
let sumaCalif70 = 0;
let contadorCalif70 = 0;
for (let i = 0; i < calificaciones.length; i++) {
  if (calificaciones[i] >= 70) {
    sumaCalif70 += calificaciones[i];
    contadorCalif70++;
  }
}
let promedioCalif70 = contadorCalif70 > 0 ? (sumaCalif70 / contadorCalif70) : 0;
console.log("Promedio de calificaciones ≥ 70: " + promedioCalif70.toFixed(2));

// 2. Contar números negativos en una lista
let numeross = [3, -5, 0, 7, -1, -8];
let contadorNegativos = 0;
for (let i = 0; i < numeross.length; i++) {
  if (numeross[i] < 0) {
    contadorNegativos++;
  }
}
console.log("Cantidad de números negativos: " + contadorNegativos);

// 3. Promedio de edades: mayores vs menores de edad
let Edades = [17, 20, 35, 15, 18];
let sumMayores = 0;
let contadorMayores = 0;
let sumMenores = 0;
let contadorMenores = 0;
for (let i = 0; i < edades.length; i++) {
  if (edades[i] >= 18) {
    sumMayores += edades[i];
    contadorMayores++;
  } else {
    sumMenores += edades[i];
    contadorMenores++;
  }
}
let promMayores = contadorMayores > 0 ? (sumMayores / contadorMayores) : 0;
let promMenores = contadorMenores > 0 ? (sumMenores / contadorMenores) : 0;
console.log("Promedio de mayores de edad: " + promMayores.toFixed(2));
console.log("Promedio de menores de edad: " + promMenores.toFixed(2));



// 3. Promedio de edades: mayores vs menores de edad
let edades = [17, 20, 35, 15, 18];
let sumaMayores = 0;
let cantidadMayores = 0;
let sumaMenores = 0;
let cantidadMenores = 0;

for (let i = 0; i < edades.length; i++) {
  if (edades[i] >= 18) {
    sumaMayores += edades[i];
    cantidadMayores++;
  } else {
    sumaMenores += edades[i];
    cantidadMenores++;
  }
}

let promedioMayores = cantidadMayores > 0 ? sumaMayores / cantidadMayores : 0;
let promedioMenores = cantidadMenores > 0 ? sumaMenores / cantidadMenores : 0;

console.log("Promedio de mayores de edad: " + promedioMayores.toFixed(2));
console.log("Promedio de menores de edad: " + promedioMenores.toFixed(2));

// 4. Mostrar tablas de multiplicar de varios números
let numeros = [3, 5];

for (let i = 0; i < numeros.length; i++) {
  console.log("Tabla del " + numeros[i] + ":");
  let tabla = "";
  for (let j = 1; j <= 10; j++) {
    let producto = numeros[i] * j;
    tabla += producto;
    if (j < 10) tabla += ", ";
  }
  console.log(tabla);
}

// 5. Promedio de números pares e impares
let numeros2 = [2, 5, 8, 9, 4, 7];
let sumaPares = 0;
let cantidadPares = 0;
let sumaImpares = 0;
let cantidadImpares = 0;

for (let i = 0; i < numeros2.length; i++) {
  if (numeros2[i] % 2 === 0) {
    sumaPares += numeros2[i];
    cantidadPares++;
  } else {
    sumaImpares += numeros2[i];
    cantidadImpares++;
  }
}

let promedioPares = cantidadPares > 0 ? sumaPares / cantidadPares : 0;
let promedioImpares = cantidadImpares > 0 ? sumaImpares / cantidadImpares : 0;

console.log("Promedio de pares: " + promedioPares.toFixed(2));
console.log("Promedio de impares: " + promedioImpares.toFixed(2));


