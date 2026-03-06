export function createCardsSection() {
  var template = `
    <main>
      <div class="flex relative justify-between items-center w-full h-10 p-6">
        <h2 class="text-xl"><strong>Stays in Finland</strong></h2>
        <h4 id="cardsCantidad" class="text-sm md:text-[16px] lg:text-[18px] text-gray-500"></h4>
      </div>
      <section id="cards-content" class="grid justify-center grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6"></section>
    </main>`;
  return template;
};