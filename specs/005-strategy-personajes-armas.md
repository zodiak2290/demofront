# Spec 005: Strategy — Juego de personajes y armas

## Objetivo
Sección interactiva del patrón Strategy en Componentes: personajes que intercambian armas en tiempo de ejecución en un mini juego, con panel de qué pasa internamente.

## Contexto
Ruta /componentes/strategy, enlazada desde Componentes con el texto «Strategy — Personajes y armas». No se muestra en la landing ni en /home. Demo autocontenida sin Firestore. Estilo visual de la landing. Construir con componentes Angular reutilizables lo más que se pueda.

## Requisitos
1. Interfaz ArmaStrategy con atacar(): ResultadoAtaque (daño, alcance, descripción). Estrategias concretas EspadaStrategy, ArcoStrategy y HechizoStrategy. Clase Personaje con setArma(estrategia) y atacar() que delega en la estrategia activa. Nada de ifs por arma.
2. Personajes: Caballero, Arquera y Mago, cada uno con arma inicial distinta.
3. Arena: eliges personaje y arma, atacas a un objetivo con barra de vida. Daño y animación dependen de la estrategia activa: espada golpe cercano, arco flecha a distancia, hechizo efecto mágico. Animaciones con CSS, sin librerías.
4. Botón para cambiar de arma a mitad de partida sin recrear el personaje; el siguiente ataque ya usa la nueva estrategia.
5. Panel «Qué pasa internamente»: registro de eventos mostrando personaje.setArma(new ArcoStrategy()) al cambiar y personaje.atacar() delegando en la estrategia, con el daño resultante.
6. Botón Reiniciar: objetivo con vida completa y registro limpio.
7. Responsive en móvil sin desbordamiento, controles accesibles.
8. No tocar Firestore: ni colecciones ni reglas.

## Fuera de alcance
- Multijugador, guardar partidas, autenticación, otro patrón en la misma sección, rediseñar landing o /home.

## Criterios de aceptación
- [ ] Interfaz ArmaStrategy, tres estrategias concretas y Personaje con setArma() en TypeScript, sin ifs por arma.
- [ ] /componentes/strategy existe y Componentes enlaza «Strategy — Personajes y armas».
- [ ] Cambiar de arma cambia daño y animación sin recrear el personaje.
- [ ] Barra de vida del objetivo baja según la estrategia activa; Reiniciar la restaura.
- [ ] Panel interno registra setArma y la delegación de atacar().
- [ ] No aparece en landing ni en /home; móvil sin desbordamiento.
- [ ] Sin cambios en Firestore; PR enumera cada criterio.
