import { stays } from "./stays.js";
import { filterStays } from "./filters.js";


function updateGuestInput(guestsInput, adultos, niños) {
  var total = adultos + niños;
  guestsInput.value = total > 0 ? total + ' guests' : '';
}

function showSearchResults(location, totalGuests) {
  const filteredStays = filterStays(stays, location, totalGuests);
  const searchEvent = new CustomEvent('searchUpdated', {
    detail: { filteredStays: filteredStays }
  });
  document.dispatchEvent(searchEvent);
}

// Header HTML
export const createHeader = () => {
  return `
    <header class="flex flex-col justify-center items-start sm:items-center sm:justify-between sm:flex-row py-2 px-6">
      <div id="logo" class="flex justify-center items-center cursor-pointer">
        <img class="md:h-15 md:w-30 lg:h-20 lg:w-40" src="src/images/icons/logo-f7862584.svg" alt="Windbnb logo" />
      </div>
      
      <div id="searchBar" class="flex m-3 shadow-md rounded-2xl justify-center items-center divide-x divide-gray-200">
        <div id="locationSection" class="px-4 py-2 rounded-l-lg cursor-pointer transition-all duration-200 hover:bg-gray-50">
          <input type="text" id="locationInput" class="w-full outline-none" placeholder="Location" readonly />
        </div>
        <div id="guestsSection" class="px-4 py-2 cursor-pointer transition-all duration-200 hover:bg-gray-50">
          <input type="text" id="guestsInput" class="w-full outline-none" placeholder="Add guests" readonly />
        </div>
        <button id="searchButton" class="hidden px-4 py-2 bg-red-500 text-white rounded-r-lg hover:bg-red-600 transition-all duration-200">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </header>

    <!-- Location Dropdown -->
    <div id="locationDropdown" class="hidden fixed left-0 top-20 w-full bg-white shadow-lg z-50">
      <div class="container mx-auto p-4">
        <div id="locationList" class="space-y-2">
          ${stays.reduce((acc, stay) => {
            const location = `${stay.city}, ${stay.country}`;
            if (!acc.includes(location)) {
              return acc + `
                <div class="location-item cursor-pointer p-2 hover:bg-gray-100 rounded">
                  <svg class="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  ${location}
                </div>
              `;
            }
            return acc;
          }, '')}
        </div>
      </div>
    </div>

    <!-- Guest Counter Dropdown -->
    <div id="guestDropdown" class="hidden fixed left-0 top-20 w-full bg-white shadow-lg z-50">
      <div class="container mx-auto p-4">
        <div class="space-y-4">
          <!-- Adults -->
          <div class="flex justify-between items-center">
            <div>
              <h3 class="font-bold">Adults</h3>
              <p class="text-gray-500">Ages 13 or above</p>
            </div>
            <div class="flex items-center space-x-3">
              <button id="adultMinus" class="w-8 h-8 border rounded-lg">-</button>
              <span id="adultCount">0</span>
              <button id="adultPlus" class="w-8 h-8 border rounded-lg">+</button>
            </div>
          </div>
          <!-- Children -->
          <div class="flex justify-between items-center">
            <div>
              <h3 class="font-bold">Children</h3>
              <p class="text-gray-500">Ages 2-12</p>
            </div>
            <div class="flex items-center space-x-3">
              <button id="childMinus" class="w-8 h-8 border rounded-lg">-</button>
              <span id="childCount">0</span>
              <button id="childPlus" class="w-8 h-8 border rounded-lg">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
};

export function initializeHeader() {

  var locationSection = document.getElementById('locationSection');
  var guestsSection = document.getElementById('guestsSection');
  var locationDropdown = document.getElementById('locationDropdown');
  var guestDropdown = document.getElementById('guestDropdown');
  var locationInput = document.getElementById('locationInput');
  var guestsInput = document.getElementById('guestsInput');
  var searchButton = document.getElementById('searchButton');
  
  // Encontrar valores
  var selectedLocation = '';
  var adultos = 0;
  var niños = 0;


  locationSection.addEventListener('click', () => {
    locationDropdown.classList.remove('hidden');
    guestDropdown.classList.add('hidden');
  });

  document.getElementById('locationList').addEventListener('click', (e) => {
    if (e.target.classList.contains('location-item')) {
      selectedLocation = e.target.textContent.trim();
      locationInput.value = selectedLocation;
      locationDropdown.classList.add('hidden');
      if (adultos + niños > 0) searchButton.classList.remove('hidden');
    }
  });

  // busqueda
  guestsSection.addEventListener('click', () => {
    guestDropdown.classList.remove('hidden');
    locationDropdown.classList.add('hidden');
  });

  
  document.getElementById('adultPlus').addEventListener('click', () => {
    adultos++;
    document.getElementById('adultCount').textContent = adultos;
    updateGuestInput(guestsInput, adultos, niños);
    if (selectedLocation) searchButton.classList.remove('hidden');
  });

  document.getElementById('adultMinus').addEventListener('click', () => {
    if (adultos > 0) {
      adultos--;
      document.getElementById('adultCount').textContent = adultos;
      updateGuestInput(guestsInput, adultos, niños);
      if (adultos + niños === 0) searchButton.classList.add('hidden');
    }
  });

  document.getElementById('childPlus').addEventListener('click', () => {
    niños++;
    document.getElementById('childCount').textContent = niños;
    updateGuestInput(guestsInput, adultos, niños);
    if (selectedLocation) searchButton.classList.remove('hidden');
  });

  document.getElementById('childMinus').addEventListener('click', () => {
    if (niños > 0) {
      niños--;
      document.getElementById('childCount').textContent = niños;
      updateGuestInput(guestsInput, adultos, niños);
      if (adultos + niños === 0) searchButton.classList.add('hidden');
    }
  });

  // Boton de buscar
  searchButton.addEventListener('click', () => {
    showSearchResults(selectedLocation, adultos + niños);
    locationDropdown.classList.add('hidden');
    guestDropdown.classList.add('hidden');
  });

  // Cerrar menu
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#searchBar') && 
        !e.target.closest('#locationDropdown') && 
        !e.target.closest('#guestDropdown')) {
      locationDropdown.classList.add('hidden');
      guestDropdown.classList.add('hidden');
    }
  });
}