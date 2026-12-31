{
  const PLACES = {
    office: {
      name: "Office Address",
      query: "No. 184, Shwegondaing Road, Bahan Township, Yangon, Myanmar"
    },
    factory: {
    name: "Factory Address",
    query: "16.894381700056712,96.22023842185659"
    }
  };

  // Google Maps Search URL (used on phones)
  function getGoogleMapsUrl(place) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`;
  }

  // Google Maps Directions URL
  function getDirectionsUrl(place) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.query)}&travelmode=driving`;
  }

  const map = document.getElementById("sh-map");
  const directions = document.getElementById("sh-directions");

  function show(key) {
    const q = encodeURIComponent(PLACES[key].query);
    const url = `https://www.google.com/maps?q=${q}&z=15&output=embed`;
    if (map.getAttribute("src") !== url) map.src = url;
    directions.href = getDirectionsUrl(PLACES[key]);
    document.getElementById("sh-showing").textContent = PLACES[key].name;
    document.querySelectorAll("[data-show]").forEach(b => b.classList.toggle("is-active", b.dataset.show === key));
  }

  document.querySelectorAll("[data-show]").forEach(b => b.addEventListener("click", () => show(b.dataset.show)));
  // Click an address (or its "View on Map") to show it on the map
  document.querySelectorAll("[data-view]").forEach(link => {
    const key = link.dataset.view;
    const box = link.closest(".sh-item");
    link.href = getGoogleMapsUrl(PLACES[key]);
    box.style.cursor = "pointer";

    box.addEventListener("click", event => {
      show(key);
      // On a computer, stay on this page. On a phone the map is hidden, so the link opens Google Maps.
      if (map.getClientRects().length) event.preventDefault();
    });
  });
  show("office");
}