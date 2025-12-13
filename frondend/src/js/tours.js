document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  const destinationFilter = document.getElementById('destinationFilter');
  const categoryFilter = document.getElementById('categoryFilter');
  const monthFilter = document.getElementById('monthFilter');
  const resetFilters = document.getElementById('resetFilters');
  const toursGrid = document.getElementById('toursGrid');

  const allTours = Array.from(toursGrid.querySelectorAll('.tour-card'));

  function filterTours() {
    const searchTerm = searchInput.value.toLowerCase();
    const destination = destinationFilter.value.toLowerCase();
    const category = categoryFilter.value.toLowerCase();
    const month = monthFilter.value.toLowerCase();

    allTours.forEach(tour => {
      const title = tour.querySelector('.tour-title').textContent.toLowerCase();
      const tourDestination = tour.querySelector('.tour-meta span').textContent.toLowerCase();
      
      const matchesSearch = title.includes(searchTerm) || tourDestination.includes(searchTerm);
      const matchesDestination = !destination || tourDestination.includes(destination);
      const matchesCategory = !category;
      const matchesMonth = !month;

      if (matchesSearch && matchesDestination && matchesCategory && matchesMonth) {
        tour.style.display = 'block';
      } else {
        tour.style.display = 'none';
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterTours);
  }

  if (destinationFilter) {
    destinationFilter.addEventListener('change', filterTours);
  }

  if (categoryFilter) {
    categoryFilter.addEventListener('change', filterTours);
  }

  if (monthFilter) {
    monthFilter.addEventListener('change', filterTours);
  }

  if (resetFilters) {
    resetFilters.addEventListener('click', function() {
      if (searchInput) searchInput.value = '';
      if (destinationFilter) destinationFilter.value = '';
      if (categoryFilter) categoryFilter.value = '';
      if (monthFilter) monthFilter.value = '';
      filterTours();
    });
  }
});
