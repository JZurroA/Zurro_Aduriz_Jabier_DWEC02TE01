/**
 * gasto-combustible.model.js
 * Clase del modelo GastoCombustible
 * Autor: Jabier Zurro Aduriz
 * Fecha: 05/10/2025
 * Asignatura: DWEC
 */

"use strict"

export class GastoCombustible {
    constructor(id, vehicleType, date, kilometers, precioViaje) {
        this.id = id;
        this.vehicleType = vehicleType;
        this.date = new Date(date);
        this.kilometers = kilometers;
        this.precioViaje = precioViaje;
    }
}