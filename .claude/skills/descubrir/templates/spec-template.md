# <Título de la funcionalidad>

**Como <rol>, quiero <capacidad> para <beneficio>.**

<!--
  Estilo de la casa para doc/specs/. Mantén esta estructura para cada especificación:
    - Título H1 (Title Case), luego la historia de usuario en negrita en una línea.
    - Una sección "## Reglas y ejemplos" que contenga todas las reglas.
    - Un "### Regla: Debe/Debería …" por cada regla, separadas por una línea "---".
    - Ejemplos como viñetas "El caso en que …", O una tabla en markdown cuando las entradas de la regla varían de forma independiente.
    - Al menos un "Contraejemplo" por cada regla que tenga un caso límite significativo (una fila límite de tabla cuenta y no hace falta repetirla como viñeta).
    - SIN sección "Preguntas": toda pregunta debe resolverse antes de guardar.
  Elimina todos los comentarios (incluido este bloque) de la especificación final.
-->

## Reglas y ejemplos

### Regla: Debe <una única restricción comprobable formulada como obligación>

<Aclaración opcional de una o dos frases: alcance, un término clave, o cómo se relaciona esta regla con / sustituye a una regla de otra especificación. Omitir si la regla es evidente por sí misma.>

<!-- Forma de tabla — usar cuando las entradas varían de forma independiente. Incluir una fila límite. -->

| <Entrada A> | <Entrada B> | <Salida> |
|---|---|---|
| <normal>   | <normal>   | <resultado> |
| <variante>  | <variante>  | <resultado> |
| <límite> | <límite> | <resultado> |

<Una línea que nombre la fila límite y explique por qué importa.>

---

### Regla: Debería <una única restricción comprobable formulada como obligación>

<!-- Forma de viñetas — usar cuando hay un único escenario principal más exclusiones. -->

- **Ejemplo:** El caso en que <caso normal concreto con valores reales y el resultado>.
- **Contraejemplo:** El caso en que <límite o exclusión válida del negocio — no un error — y el resultado correspondiente>.

---

<!-- Opcional. Añadir solo una vez resueltas las preguntas y cuando las decisiones afecten a la construcción. -->
## Decisiones resueltas (para implementación)

- **<Decisión>:** <la respuesta que eligió el usuario durante el descubrimiento>
- **Fuera de alcance:** <cualquier cosa explícitamente excluida de esta historia>
