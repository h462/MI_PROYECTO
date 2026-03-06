export function autoStayCounter() {
  var staysContainer = document.getElementById("cards-content");
  var staysCount = document.getElementById("cardsCantidad");

  if (staysContainer == null || staysCount == null) {
    return;
  }

  const update = () => {
    //visible
    const total = Array.from(staysContainer.children).filter(
      (el) => el.offsetParent !== null
    ).length;

    // Conteo
    staysCount.textContent = `${total} stays found`;
  };

  // Cambios del contendor
  new MutationObserver(update).observe(staysContainer, { childList: true });

  update();
}