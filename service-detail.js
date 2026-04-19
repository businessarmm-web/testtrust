(function () {
  const detail = document.querySelector("[data-service-detail]");
  if (!detail || !window.SERVICES) return;

  const slug = detail.dataset.serviceDetail;
  const service = window.SERVICES.find((item) => item.slug === slug);
  if (!service) return;

  document.title = service.title + " | Sandeep Singh";
  const title = detail.querySelector("[data-service-title]");
  const category = detail.querySelector("[data-service-category]");
  const summary = detail.querySelector("[data-service-summary]");
  const reasons = detail.querySelector("[data-service-reasons]");

  if (title) title.textContent = service.title;
  if (category) category.textContent = service.category;
  if (summary) summary.textContent = service.summary;
  if (reasons) {
    reasons.innerHTML = "";
    service.reasons.forEach((reason) => {
      const li = document.createElement("li");
      li.textContent = reason;
      reasons.appendChild(li);
    });
  }
})();
