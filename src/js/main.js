document.addEventListener("DOMContentLoaded", () => {
  const rangeMin = document.getElementById("rangeMin");
  const rangeMax = document.getElementById("rangeMax");
  const priceMin = document.getElementById("price-min");
  const priceMax = document.getElementById("price-max");
  const rangeTrack = document.getElementById("range-track");

  if (!rangeMin || !rangeMax || !priceMin || !priceMax || !rangeTrack) {
    return;
  }

  const MIN_VALUE = 6000000;
  const MAX_VALUE = 60000000;

  const formatToman = (value) =>
    parseInt(value, 10).toLocaleString("fa-IR") + " تومان";

  const updateSlider = () => {
    const minVal = parseInt(rangeMin.value, 10);
    const maxVal = parseInt(rangeMax.value, 10);

    priceMin.innerText = "از " + formatToman(minVal);
    priceMax.innerText = "تا " + formatToman(maxVal);

    const percent1 = ((minVal - MIN_VALUE) / (MAX_VALUE - MIN_VALUE)) * 100;
    const percent2 = ((maxVal - MIN_VALUE) / (MAX_VALUE - MIN_VALUE)) * 100;

    rangeTrack.style.right = percent1 + "%";
    rangeTrack.style.width = percent2 - percent1 + "%";
  };

  const handleMinInput = () => {
    let minVal = parseInt(rangeMin.value, 10);
    const maxVal = parseInt(rangeMax.value, 10);

    if (minVal > maxVal) {
      minVal = maxVal;
      rangeMin.value = String(minVal);
    }

    updateSlider();
  };

  const handleMaxInput = () => {
    const minVal = parseInt(rangeMin.value, 10);
    let maxVal = parseInt(rangeMax.value, 10);

    if (maxVal < minVal) {
      maxVal = minVal;
      rangeMax.value = String(maxVal);
    }

    updateSlider();
  };

  rangeMin.addEventListener("input", handleMinInput);
  rangeMax.addEventListener("input", handleMaxInput);

  updateSlider();
});
