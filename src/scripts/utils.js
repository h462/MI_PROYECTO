/**
 * Módulo de funciones utilitarias.
 * Este archivo contiene funciones auxiliares que serán utilizadas y llamadas
 * desde el archivo principal para realizar varias operaciones.
 */export function getTotalGuests(adultos, niños) {
  var total = adultos + niños;
  return total;
}

export function updateGuestCount(adultos, niños, displayElement) {
  var total = getTotalGuests(adultos, niños);
  var text = total + " guests";
  displayElement.innerText = text;
  return text;
}

export function toggleSearchModal() {
  var modal = document.getElementById('modalSearch');
  if(modal.classList.contains('hidden')) {
    modal.classList.remove('hidden');
  } else {
    modal.classList.add('hidden');
  }
}
// Crear Card
export function createFilteredCard({photo = "None", type = "N/A", rating = "qualify", beds = 0, title = "no title", superHost}) {
  //super
  if (superHost) {
    return `
    <div class="card flex flex-col rounded-2xl h-[272px] sm:h-[350px] lg:h-[450px]">
      <div class="rounded-2xl overflow-hidden">
        <img 
          class="object-cover w-full sm:h-[150] md:h-[200px] lg:h-[260px]"
          src="${photo}"
          alt="Stay photo"
        />
      </div>
      <div class="flex justify-between items-center p-2">
        <div class="flex justify-center items-center gap-1 text-[12px] md:text-[14px] lg:text-[18px] text-gray-500">
          <div class="text-[12px] md:text-[14px] lg:text-[18px] text-black border-black p-1 rounded-[10px] border">
            SUPER HOST
          </div> 
          <!-- Property type and beds -->
          ${type} · ${beds} beds
        </div>
        <!-- Rating section -->
        <div class="text-[12px] md:text-[14px] lg:text-[18px] text-gray-500 flex items-center">
          <!-- Star icon -->
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="" class="size-4 fill-[#eb5757]">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/>
          </svg>
          ${rating} 
        </div>
      </div>
      <!-- Property title -->
      <div class="flex justify-start items-center p-2 text-[12px] md:text-[16px] lg:text-[20px]">
        <strong>${title}</strong>
      </div>
    </div>`;
  } else {
    return `
    <div class="card flex flex-col rounded-2xl h-[271px] sm:h-[350px] lg:h-[450px]">
      <!-- Image section -->
      <div class="rounded-2xl overflow-hidden">
        <img 
          class="object-cover w-full sm:h-[150] md:h-[200px] lg:h-[260px]" 
          src="${photo}" 
          alt="Stay photo"
        />
      </div>
      <!-- Property details section -->
      <div class="flex justify-between items-center p-2">
        <!-- Property type and beds -->
        <div class="text-[12px] md:text-[14px] lg:text-[18px] text-gray-500">
          ${type} · ${beds} beds
        </div>
        <!-- Rating section -->
        <div class="text-[12px] md:text-[14px] lg:text-[18px] text-gray-500 flex items-center">
          <!-- Star icon -->
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="" class="size-4 fill-[#eb5757]">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/>
          </svg>
          ${rating} 
        </div>
      </div>
      <!-- Property title -->
      <div class="flex justify-start items-center p-2 text-[12px] md:text-[14px] lg:text-[18px]">
        <strong>${title}</strong>
      </div>
    </div>`;
  }
}