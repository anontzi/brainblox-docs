# Terminal CHECK

<p class="sub">Las mismas revisiones de Lean y Rust desde una terminal dentro del bunker, con la IA explicando el resultado.</p>

<span class="pill soon">Próximamente</span>

::: info Aún no activo
La terminal CHECK está en construcción y todavía no está en el juego. El motor que hay detrás, [Lean checks](./lean), ya funciona por sí solo.
:::

<Fig src="/img/check-install.webp" caption="Un adelanto: la terminal ofrece instalar Lean o Rust cuando un repo los necesita." />

## Cómo funcionará

<div class="steps">

### Ejecuta el juego en tu ordenador
La terminal CHECK necesita la versión de terminal, porque una página web no puede ejecutar Lean o cargo en tu ordenador.

### Ve a CHECK en el bunker
Pulsa E en la terminal CHECK.

### Pega un enlace de GitHub
`check https://github.com/owner/repo` y responde `y`. Descarga solo lo que ese repo necesita y luego revisa sin conexión, con una barra de progreso mientras Lean compila.

### Lee el resultado
Una línea por proyecto, los primeros errores con archivo y línea, y la explicación de la IA. Si falta Lean o Rust, ofrece instalarlo.

</div>
