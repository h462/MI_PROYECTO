import { createFilteredCard } from './utils.js';

export function filterStays(stays, location, guestCount) {
  var splitLocation = location.split(", ");
  var city = splitLocation[0];
  var country = splitLocation[1];
  if (city) city = city.trim();
  if (country) country = country.trim();
  
  var numberOfGuests = parseInt(guestCount);
  if (!numberOfGuests) numberOfGuests = 0;
  
  return stays.filter((stay) => {
    const locationMatches = 
      stay.city.toLowerCase() === city.toLowerCase() &&
      stay.country.toLowerCase() === country.toLowerCase();
           const hasEnoughRoom = stay.maxGuests >= numberOfGuests;
    
    return locationMatches && hasEnoughRoom;
  });
}

// lugares disonibles
export function renderResults(stays, container) {
  
  var count = 0;  
  
  
  container.innerHTML = "";


  if (stays.length > 0) {
    
    for(var i = 0; i < stays.length; i++) {
      container.innerHTML = container.innerHTML + createFilteredCard(stays[i]);  
      count = count + 1;  
  } 
}else {
    container.innerHTML = `
      <div class="flex fixed justify-center items-center text-4xl h-full w-full">
        <div class="fixed flex items-center justify-center bg-white max-h-[50%] w-[80%] shadow-2xl py-3 px-4 rounded-2xl">
          <h1 class="text-4xl font-serif text-gray-400">
            Lo sentimos no fue encontrado.
          </h1>
        </div>
      </div>`;
  }

  return count;
}