# Calculador de propinas

[Haz click para ver una demo de la app](https://demo.100jsprojects.com/tip-calculator). Esta versión usa un formulario y muestra tanto la propina como el total.

Abre `index.html` en el navegador. El HTML y el CSS ya están preparados: completa `index.js`.

## Qué debe hacer

1. El usuario escribe el importe de la cuenta y el porcentaje de propina.
2. Al enviar el formulario con **Calcular** o con **Enter**, se calcula la propina: `importe × porcentaje / 100`.
3. Se muestra la propina y el total a pagar (`importe + propina`) con dos decimales. Por ejemplo, con 40 € y 10 %, la propina es 4,00 € y el total es 44,00 €.
4. El formulario no debe recargar la página al calcular.

## Pistas

Recupera el formulario (`#tip-form`), los dos campos (`#bill` y `#tip`) y los elementos de resultado (`#tip-amount` y `#total`) con `document.querySelector`. Asocia el evento `submit` al **formulario**, no al botón:

```js
formulario.addEventListener("submit", function (event) {
  event.preventDefault(); // Evita el envío normal y la recarga de la página.
  // Lee los campos, calcula y muestra el resultado aquí.
});
```

Un `<input>` guarda lo que escribe el usuario en `.value`. Ese valor llega como **texto**, incluso si el campo es `type="number"`. Conviértelo antes de sumar:

```js
const importe = Number(document.querySelector("#bill").value);
```

Para escribir el resultado en la página, usa `.textContent` en el elemento de salida. Puedes usar `toFixed(2)` para mostrar dos decimales. Comprueba también un porcentaje 0 y varios importes con céntimos.

## Ayuda con IA

Antes de hacer tu pregunta a ChatGPT, copia y pega **todo** el contenido de [PROMPT-PARA-IA.md](PROMPT-PARA-IA.md). Así recibirás pistas paso a paso sin que la IA te entregue el ejercicio resuelto.

## Créditos

Adaptado del [Tip Calculator de 100 JS Projects](https://www.100jsprojects.com/project/tip-calculator).
