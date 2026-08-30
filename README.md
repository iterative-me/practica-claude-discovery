# practica-claude-discovery

Este repositorio es un proyecto creado para ilustrar la presentación "BDD a la velocidad de la IA" para la Conferencia [Testear.La 2026](https://testear.la)

El própósito es mostrar cómo la IA puede ayudarnos a:
- **Discovery de Requerimientos con IA:** usando Example Mapping y una skill `/discover` para convertir ejemplos e historias de usuario en especificaciones precisas con reglas, ejemplos, y contraejemplos. Hasta podría convertirse en el cuarto amigo (referencia a "Los 3 amigos" de BDD).
- **Convertir las especificaciones en código ejecutable de pruebas automatizadas:** escribir pruebas de aceptación directamente desde las especificaciones con feature files, page objects y step definitions.

# WebPark
Es una calculadora de costos de parking alojada en la web Practice Test Automation. [WebPark](https://practice.expandtesting.com/webpark). Tiene formulario con fecha/hora de entrada y salida, selector de tipo de estacionamiento, y un botón que calcula el costo.

Los 5 tipos de estacionamiento y sus reglas de negocio:
| Tipo | Reglas |
|--|--|
| Valet Parking |	18€/día · 12€ si son 5 horas o menos |
| Short-Term Parking |	2€ primera hora · 1€ cada 1/2 hora adicional · máximo 24€/día |
| Long-Term Garage | 2€/hora · máximo 12€/día · 72€/semana (7° día gratis) |
| Long-Term |	Surface	2€/hora · máximo 10€/día · 60€/semana (7° día gratis) |
| Economy Lot |	2€/hora · máximo 9€/día · 54€/semana (7° día gratis) |
 

---

## ¿Cómo está construido?

- WebdriverIO
- Claude Code

## Skills Utilizadas (`.claude/skills/`)

- Discover.
- Cucumber Fundamentals.
- Cucumber Step Definitions.
- Cucumber Best Practices.

Las skills **Cucumber** fueron tomadas de [The Bushido Collective](https://github.com/TheBushidoCollective/han/tree/main/plugins/tools/cucumber/skills) listado en [Skills.sh](https://www.skills.sh/).
La skill **Discover** fue tomada de [Cashback-rewards](https://github.com/serenity-dojo/cashback-rewards/tree/section-13/solution/.claude/skills/discover).


## Instalación 

Sigue los pasos en [BDD a la velocidad de la IA](https://iterative.me/bdd-ia/)


## Estructura del Proyecto

WebPark es un proyecto de pruebas automatizadas construido con **WebdriverIO** y **Cucumber** (BDD). La estructura sigue el patrón de Page Object Model con step definitions organizadas.

```
├── doc/
│   └── specs/                       # Especificaciones de características
│       └── calculadora-tarifas-parking-aeropuerto.md
│
├── test/
│   ├── features/                    # Feature files de Cucumber
│   │   ├── login.feature
│   │   ├── short-term-parking.feature
│   │   ├── long-term-hourly-fee.feature
│   │   ├── long-term-weekly-fee.feature
│   │   ├── valet-parking.feature
│   │   └── ...
│   │
│   ├── pageobjects/                 # Page Object Model
│   │   ├── page.js                  # Base page
│   │   ├── login.page.js
│   │   ├── parking.page.js
│   │   ├── secure.page.js
│   │   └── webpark.page.js
│   │
│   ├── step-definitions/            # Step definitions de Cucumber
│   │   ├── login.steps.js
│   │   ├── parking.steps.js
│   │   └── webpark.steps.js
│   │
│   └── support/                     # Utilidades y helpers
│       └── duration.js              # Helpers para cálculos de tiempo
│
├── wdio.conf.js                     # Configuración de WebdriverIO
├── package.json                     # Dependencias del proyecto
└── README.md
```

---

## Más Recursos

Paso a paso completo [BDD a la velocidad de la IA](https://iterative.me/bdd-ia/) 

Si prefieres el formato video puedes verlos en:
- [Como usar IA y Skills para el discovery de requerimientos de Behaviour Driven Development](https://www.youtube.com/watch?v=VI1He7PpsdY&t=787s)
- [BDD a la velocidad de la IA: De Gherkin al Código](https://www.youtube.com/watch?v=937hd5fL0gU).