# Calculadora de Tarifas de Parking del Aeropuerto

**Como sistema de facturación del aeropuerto, quiero calcular el precio del ticket de aparcamiento según el sitio y la duración de la estancia, para cobrar correctamente al cliente al salir.**

## Reglas y ejemplos

### Regla: Debe cobrarse en Valet Parking una tarifa de 12,00 € para estancias de hasta cinco horas, y 18,00 € por cada periodo de 24 horas (o fracción) para estancias más largas.

| Duración de la estancia | Tarifa |
|---|---|
| 2 horas | 12,00 € |
| 5 horas (exactas) | 12,00 € |
| 6 horas | 18,00 € |
| 24 horas exactas | 18,00 € |
| 30 horas | 36,00 € |

La fila de "5 horas exactas" marca el límite: a partir de ahí ya se cobra tarifa diaria en vez de la tarifa de estancia corta. La fila de "30 horas" muestra que una fracción del segundo periodo de 24 horas se cobra como día completo.

---

### Regla: Debe cobrarse en Short-Term Parking 2,00 € por la primera hora y 1,00 € por cada media hora adicional o fracción (redondeada hacia arriba), con un máximo de 24,00 € al día.

| Duración | Tarifa |
|---|---|
| 45 min | 2,00 € |
| 1 hora exacta | 2,00 € |
| 1 h 10 min | 3,00 € |
| 1 h 45 min | 4,00 € |
| 13 horas | 24,00 € |

La fila de "13 horas" es el tope diario: por muy larga que sea la estancia, nunca se supera.

---

### Regla: Debe cobrarse en Long-Term Garage Parking, Long-Term Surface Parking y Economy Lot Parking 2,00 €/hora (redondeada hacia arriba a la hora completa), hasta alcanzar el tope diario propio de cada sitio.

| Sitio | Tarifa/hora | Tope diario | Duración | Tarifa resultante |
|---|---|---|---|---|
| Economy Lot | 2,00 € | 9,00 € | 3 horas | 6,00 € |
| Economy Lot | 2,00 € | 9,00 € | 10 horas | 9,00 € |
| Long-Term Surface | 2,00 € | 10,00 € | 2 h 15 min | 6,00 € |
| Long-Term Garage | 2,00 € | 12,00 € | 10 horas | 12,00 € |

Las filas de "10 horas" muestran el tope diario alcanzado en cada sitio; la fila de "2 h 15 min" muestra el redondeo hacia arriba a la hora completa.

---

### Regla: Debe cobrarse en Long-Term Garage Parking, Long-Term Surface Parking y Economy Lot Parking una tarifa semanal (séptimo día gratis) por cada periodo completo de 7 días, y los días sueltos restantes al tope diario normal.

| Sitio | Tope diario | Tarifa semanal | Estancia | Tarifa resultante |
|---|---|---|---|---|
| Long-Term Surface | 10,00 € | 60,00 € | 7 días | 60,00 € |
| Economy Lot | 9,00 € | 54,00 € | 7 días | 54,00 € |
| Long-Term Garage | 12,00 € | 72,00 € | 7 días | 72,00 € |
| Long-Term Surface | 10,00 € | 60,00 € | 10 días | 90,00 € (60,00 € de la semana + 3 × 10,00 € de días sueltos) |

- **Contraejemplo:** El caso en que un cliente aparca 5 días en Economy Lot Parking y paga 45,00 € (5 × 9,00 €) — la tarifa semanal no se aplica todavía porque no se ha completado una semana.

---

## Decisiones resueltas (para implementación)

- **Tope diario de Long-Term Garage Parking:** 12,00 € (corrige la inconsistencia del dato original de 2,00 €, alineándolo con el patrón tope-diario × 6 = tarifa semanal que sí cumplen Surface y Economy).
- **Redondeo de fracciones de media hora (Short-Term):** hacia arriba — cualquier minuto dentro de un nuevo tramo de media hora se cobra completo.
- **Redondeo de fracciones de hora (Garage / Surface / Economy):** hacia arriba a la hora completa.
- **Definición de "día":** periodo de 24 horas desde la hora de entrada (no día natural ni corte operativo fijo).
- **Estancias de más de una semana:** se cobra la tarifa semanal por cada semana completa, más los días sueltos restantes al tope diario normal.
- **Fuera de alcance:** validación de sitio de aparcamiento inválido, duraciones de estancia cero o negativas, cambios de zona horaria/horario de verano, promociones o tarifas especiales.
