export const createSearchModal = () => {
  return `
    <div id="modalSearch" class="cursor-pointer hidden h-full w-full bg-black/50 inset-0 fixed" aria-modal="true" role="dialog">
      <div class="flex fixed flex-col h-[610px] md:h-[625px] lg:h-[650px] min-h-[352px] lg:min-h-[265px] w-full p-2 bg-white">
        <div class="flex flex-col p-2">
          <div class="flex md:hidden justify-between items-center">
            <h2 class="text-[12px] md:text-[14px] lg:text-[18px]">Edit your search</h2>
            <div id="buttonclosesearch">
              <svg width="23px" height="23px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Close search">
                <path d="M6 6L18 18" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M18 6L6 18" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>

          <div class="flex flex-col lg:flex-row lg:justify-around lg:items-center shadow-sm p-4 rounded-2xl gap-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-300">
            <div id="buttonlocation" class="p-3">
              <h2 class="text-[10px] md:text-[14px] lg:text-[18px] text-gray-500">LOCATION</h2>
              <h4 id="infolocation" class="text-[10px] md:text-[14px] lg:text-[18px] text-gray-400">Add, Location</h4>
            </div>
            <div id="buttonguests" class="p-3">
              <h2 class="text-[10px] md:text-[14px] lg:text-[18px] text-gray-500">GUESTS</h2>
              <h4 id="infoguests" class="text-[10px] md:text-[14px] lg:text-[18px] text-gray-400">0 guests</h4>
            </div>
            
            <!-- Desktop Search Button -->
            <div id="searchCompu" class="hidden lg:flex flex-row justify-center items-center bg-[#eb5757] rounded-lg py-px px-3 h-[30px] text-white gap-2">
              <svg width="20px" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.7955 15.8111L21 21M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z" 
                  stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              search
            </div>
          </div>
        </div>

        <!-- Guest Menu -->
        <div id="menuguests" class="hidden flex-col justify-center items-center p-3 gap-3 w-full">
          <div class="text-[12px] flex flex-col lg:justify-center lg:items-center">
            <div class="p-1 gap-2 flex flex-col lg:justify-center lg:items-center">
              <h2 class="text-[12px] md:text-[17px] lg:text-[20px] m-2">Adults</h2>
              <h3 class="text-[12px] md:text-[17px] lg:text-[20px] text-gray-500 m-2">ages 13 or above</h3>
              <div class="flex justify-between items-center h-6 md:h-8 lg:h-9 w-16 md:w-22 lg:w-30 m-2">
                <button id="less" class="flex justify-center items-center bg-gray-200 border border-gray-400 text-gray-500 md:text-[17px] lg:text-[20px] h-5 w-5 md:h-7 md:w-7 lg:h-8 lg:w-8 rounded-sm cursor-pointer" aria-label="Decrease adults">-</button>
                <div id="counter" class="cursor-default md:text-[17px] lg:text-[20px] m-2" aria-live="polite">0</div>
                <button id="further" class="flex justify-center items-center bg-gray-200 border border-gray-400 text-gray-500 md:text-[17px] lg:text-[20px] h-5 w-5 md:h-7 md:w-7 lg:h-8 lg:w-8 rounded-sm cursor-pointer" aria-label="Increase adults">+</button>
              </div>
            </div>
          </div>

          <div class="text-[12px] flex flex-col lg:justify-center lg:items-center">
            <div class="p-1 gap-3 flex flex-col lg:justify-center lg:items-center">
              <h2 class="text-[12px] md:text-[17px] lg:text-[20px] m-2">Children</h2>
              <h3 class="text-[12px] md:text-[17px] lg:text-[20px] text-gray-500 m-2">ages 2-12</h3>
              <div class="flex justify-between items-center h-6 md:h-8 lg:h-9 w-16 md:w-22 lg:w-30 m-2">
                <button id="less1" class="flex justify-center items-center bg-gray-200 border border-gray-400 text-gray-500 md:text-[17px] lg:text-[20px] h-5 w-5 md:h-7 md:w-7 lg:h-8 lg:w-8 rounded-sm cursor-pointer" aria-label="Decrease children">-</button>
                <div id="counter1" class="cursor-default md:text-[17px] lg:text-[20px] m-2" aria-live="polite">0</div>
                <button id="further1" class="flex justify-center items-center bg-gray-200 border border-gray-400 text-gray-500 md:text-[17px] lg:text-[20px] h-5 w-5 md:h-7 md:w-7 lg:h-8 lg:w-8 rounded-sm cursor-pointer" aria-label="Increase children">+</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Location List -->
        <div id="listlocation" class="flex flex-col p-5">
          <ul class="hidden items-center text-[10px]" role="listbox"></ul>
        </div>

        <!-- Mobile Search Button -->
        <div class="flex lg:hidden justify-center items-center">
          <div id="searchMobile" class="absolute bottom-3 flex justify-center items-center bg-[#eb5757] text-white rounded-sm py-1 px-2 gap-1">
            <svg width="20px" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.7955 15.8111L21 21M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z" 
                stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            search
          </div>
        </div>
      </div>
    </div>
  `;
};