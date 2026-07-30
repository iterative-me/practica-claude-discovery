# Example Mapping — método y nivel de calidad

Example Mapping es una conversación breve y estructurada que descompone una historia de usuario en las reglas que la rigen, fundamenta cada regla con ejemplos concretos y expone las preguntas que bloquean el acuerdo. Produce un entendimiento compartido *antes* de escribir cualquier prueba o código. Los cuatro bloques se corresponden con las clásicas cuatro tarjetas de color:

| Tarjeta (color) | Qué es | En nuestras especificaciones |
|---|---|---|
| **Historia** (amarillo) | La historia de usuario en discusión | El encabezado `Como… quiero… para…` |
| **Regla** (azul) | Una restricción de negocio comprobable | `### Regla: Debe/Debería …` |
| **Ejemplo** (verde) | Una instancia concreta que hace inequívoca una regla | `El caso en que …` o una fila de tabla |
| **Pregunta** (rojo) | Algo desconocido que solo el usuario puede resolver | `Preguntas:` — se elimina antes de guardar |

Un mapa saludable tiene un puñado de reglas, cada una con uno o dos ejemplos, y pocas o ninguna pregunta pendiente. Muchas tarjetas rojas significan que la historia no está lista para construirse.

## Reglas

- Una regla = una restricción de negocio comprobable. Si una frase necesita un "y" para unir dos restricciones independientes, divídela en dos reglas.
- Formula cada regla como **"Debería…"** o **"Debe…"** para que se lea como una obligación.
- Las reglas tratan sobre comportamiento de negocio, no sobre mecanismo. Sin endpoints, pantallas, SQL ni nombres de clases.
- Una especificación posterior puede **sustituir** a una regla de una anterior — dilo explícitamente y nombra la especificación, en lugar de contradecirla silenciosamente.

## Ejemplos

- Un ejemplo hace concreta y verificable una regla. Usa por defecto la forma de frase **"El caso en que…"**: *El caso en que un cliente paga $80 en GreenGrocer (socio, 3%) y gana $2.40.*
- Cuando las entradas de una regla **varían de forma independiente**, usa una tabla en markdown en su lugar — una columna por entrada, una por salida. Las tablas son más densas y revelan huecos:

  | Tasa del comercio | Importe de compra | Cashback |
  |---|---|---|
  | 5%   | $100.00 | $5.00 |
  | 2.5% | $40.00  | $1.00 |
  | 0%   | $100.00 | $0.00 |

- Cubre primero el **caso normal**. Añade más ejemplos solo para un límite o un resultado de negocio genuinamente distinto.
- Cada ejemplo debe mostrar un comportamiento de negocio, límite de regla o resultado de decisión **distinto**. NO añadas ejemplos que solo difieran en importe, redacción, nombre del comercio o canal cuando el resultado es el mismo.

## Contraejemplos

- Un contraejemplo es un **límite o exclusión válida del negocio** — una entrada que la regla deliberadamente NO cubre, o donde el resultado se invierte. Nunca es un reporte de error.
- Da al menos uno por regla **donde exista un caso límite válido significativo** (por ejemplo, comercio no asociado, compra de $0, reembolso vs. reversión, tope alcanzado).
- Una **fila límite en una tabla** (la fila `0%` de arriba, una fila de redondeo exacto en `.5`) ya satisface el requisito de contraejemplo para esa regla — no la repitas como una viñeta aparte.

## Preguntas

- Plantea una pregunta cuando la regla dependa de una decisión que no puedes tomar por el negocio: ventanas de retención, manejo de zonas horarias, si los totales pueden ser negativos, quién puede leer los datos de quién, etc.
- Durante la sesión, resuelve las preguntas **una a una** con la herramienta `AskUserQuestion`, ofreciendo de 3 a 4 opciones razonables.
- Incorpora cada respuesta a las reglas/ejemplos afectados y luego **elimina la sección de Preguntas**. La especificación guardada no debe contener preguntas abiertas.

## Lista de calidad (aplicar antes de mostrar o guardar)

- [ ] Lenguaje de negocio sencillo en todo momento. Sin pasos de interfaz de usuario, sin detalles de implementación.
- [ ] Cada regla empieza con "Debería" o "Debe" y expresa una sola restricción.
- [ ] El caso normal aparece primero en cada regla.
- [ ] Ningún par de ejemplos difiere solo en importe, redacción, comercio o canal.
- [ ] Una regla con entradas que varían de forma independiente es una tabla, no una lista de viñetas.
- [ ] Cuando una regla es una tabla, los mismos escenarios NO se listan también como viñetas — una viñeta aparece solo si añade un límite de regla o resultado distinto que la tabla no pueda capturar.
- [ ] Cada regla con un caso límite significativo tiene al menos un contraejemplo (una fila límite de tabla cuenta).
- [ ] Los ejemplos duplicados o casi duplicados se han fusionado — el conjunto es **mínimo pero completo**.
- [ ] No queda ninguna pregunta sin resolver en la especificación final.

El objetivo es el conjunto más pequeño de reglas y ejemplos que fije por completo el comportamiento — lo bastante compacto para leerse en un minuto, lo bastante completo para guiar las pruebas de aceptación.
