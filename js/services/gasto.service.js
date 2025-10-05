/**
 * gasto.service.js
 * Servicio que gestiona los gastos de combustible.
 * Autor: Jabier Zurro Aduriz
 * Fecha: 05/10/2025
 * Asignatura: DWEC
 */

"use strict"

import { GASTOS_DB } from "../data/gasto.data.js";
import { GastoCombustible } from "../models/gasto-combustible.model.js";

// Estado interno del servicio (por ahora en memoria; luego usaremos SessionStorage)
const gastoAnual = {
  2020: 0,
  2019: 0,
  2018: 0,
  2017: 0,
  2016: 0,
  2015: 0,
};

// Función para almacenar los gastos aleatorios
// Almacena todos los gastos iniciales en localStorage y actualiza los totales anuales
function almacenarGastos() {
  localStorage.clear();
  sessionStorage.clear();

  // Recorremos la base de datos
  for (let i = 0; i < GASTOS_DB.length; i++) {
    const gasto = GASTOS_DB[i];

    // Guardamos el gasto completo en localStorage (id → JSON)
    localStorage.setItem(gasto.id, JSON.stringify(gasto));

    // Obtenemos el año de la fecha
    const anio = gasto.date.getFullYear();

    // Sumamos el precio de ese año al total acumulado
    gastoAnual[anio] += gasto.precioViaje;
  }

  // Guardamos los totales por año en sessionStorage
  for (const anio in gastoAnual) {
    sessionStorage.setItem(anio, gastoAnual[anio]);
  }

  console.log("Gastos almacenados correctamente en LocalStorage y SessionStorage.");
}

// Función para procesar los gastos aleatorios.
function procesarGasto(jsonNuevoGasto) {
  // convertir JSON → GastoCombustible
  const datos = JSON.parse(jsonNuevoGasto);

  // Crear una nueva instancia de GastoCombustible
  const nuevoGasto = new GastoCombustible(
    datos.id,
    datos.vehicleType,
    datos.date,
    datos.kilometers,
    datos.precioViaje
  );

  const anio = nuevoGasto.date.getFullYear();

  const totalActual = parseFloat(sessionStorage.getItem(anio)) || 0;
  const nuevoTotal = totalActual + nuevoGasto.precioViaje;

  sessionStorage.setItem(anio, nuevoTotal);

  console.log(`Gasto del año ${anio} actualizado: ${totalActual} → ${nuevoTotal}`);
}


// Export con el nombre exacto que exige el enunciado
export const GastoService = {
  almacenarGastos,
  procesarGasto,
};