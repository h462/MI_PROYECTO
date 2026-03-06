import { stays } from './stays.js';
import { updateGuestCount, toggleSearchModal } from './utils.js';
import { filterStays, renderResults } from './filters.js';

export function setupEventListeners(elements) {
  const {
    buttonCloseSearch,
    modalSearch,
    barSearch,
    menuGuests,
    listLocation,
    buttonlocation,
    buttonguests,
    less,
    further,
    counter,
    less1,
    further1,
    counter1,
    infoguests,
    searchMobile,
    searchCompu,
    cardscontent,
    cardsCantidad,
    logo} = elements;

  let adultCount = 0;
  let childCount = 0;
  let selectedLocation = "";
  let totalGuests = "";

  buttonCloseSearch.addEventListener('click', toggleSearchModal);
  barSearch.addEventListener('click', toggleSearchModal);
  
  buttonlocation.addEventListener('click', () => listLocation.classList.toggle('hidden'));
  buttonguests.addEventListener('click', () => menuGuests.classList.toggle('hidden'));

  less.addEventListener('click', () => {
    if (adultCount > 0) {
      adultCount--;
      counter.innerText = adultCount;
      totalGuests = updateGuestCount(adultCount, childCount, infoguests);
    }
  });

  further.addEventListener('click', () => {
    adultCount++;
    counter.innerText = adultCount;
    totalGuests = updateGuestCount(adultCount, childCount, infoguests);
  });

  less1.addEventListener('click', () => {
    if (childCount > 0) {
      childCount--;
      counter1.innerText = childCount;
      totalGuests = updateGuestCount(adultCount, childCount, infoguests);
    }
  });

  further1.addEventListener('click', () => {
    childCount++;
    counter1.innerText = childCount;
    totalGuests = updateGuestCount(adultCount, childCount, infoguests);
  });

  searchMobile.addEventListener('click', () => {
    const matchingStays = filterStays(stays, selectedLocation, totalGuests);
    
    const count = renderResults(matchingStays, cardscontent);
    
    cardsCantidad.textContent = `${count} stays`;
    
    toggleSearchModal();
  });

  searchCompu.addEventListener('click', () => {
    const matchingStays = filterStays(stays, selectedLocation, totalGuests);
    
    
    const count = renderResults(matchingStays, cardscontent);
    
    
    cardsCantidad.textContent = `${count} stays`;
    
    
    toggleSearchModal();
  });

  logo.addEventListener('click', () => {
    const count = renderResults(stays, cardscontent);
    cardsCantidad.textContent = `${count} stays`;
    
    adultCount = 0;
    childCount = 0;
    counter.innerText = '0';
    counter1.innerText = '0';
    
    selectedLocation = '';
    infoguests.innerText = '0 guests';
  });
}

export function setupLocationList(stays, listLocation) {
  let locations = [];

  stays.forEach(({city, country}) => {
    const location = `${city}, ${country}`;
    if (!locations.includes(location)) {
      locations.push(location);

      const listItem = document.createElement('li');
      
      listItem.classList = 'flex items-center text-[14px] md:text-[18px] lg:text-[20px]';
      
      listItem.innerHTML = `
        <svg width="20px" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 21C15.5 17.4 19 14.1764 19 10.2C19 6.22355 15.866 3 12 3C8.13401 3 5 6.22355 5 10.2C5 14.1764 8.5 17.4 12 21Z" 
                stroke="#999999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" 
                stroke="#999999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        ${location}`;

      listItem.addEventListener('click', () => {
        const locationDisplay = document.getElementById('infolocation');
        locationDisplay.textContent = location;
        
        selectedLocation = location;
        
        listLocation.classList.add('hidden');
      });

      listLocation.appendChild(listItem);
    }
  });
}