/**
 * Aquí estará la lógica principal de la aplicación.
 * Este bloque de código contiene la funcionalidad principal
 * que define el comportamiento del programa.
 */
﻿import { stays } from './stays.js';
import { createHeader, initializeHeader } from './header.js';
import { createCardsSection } from './cards.js';
import { renderResults } from './filters.js';

var app = document.getElementById('app');

// Contenido de la pagina
app.innerHTML = createHeader() + createCardsSection();

initializeHeader();


const cardsContainer = document.getElementById('cards-content');
const stayCountDisplay = document.getElementById('cardsCantidad');


const initialCount = renderResults(stays, cardsContainer);
stayCountDisplay.textContent = `${initialCount} stays`;


document.addEventListener('searchUpdated', function(event) {  

  var filteredStays = event.detail.filteredStays;
  var count = renderResults(filteredStays, cardsContainer);
  stayCountDisplay.textContent = count + " stays";  
});