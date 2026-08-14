export function navigate(path) {
  if (window.location.pathname !== path) {
    history.pushState(null, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
}

export function getRoute() {
  const path = window.location.pathname;

  if (path === "/" || path === "/index.html") {
    return { page: "home" };
  }

  if (path === "/products") {
    return { page: "products" };
  }

  if (path.startsWith("/product/")) {
    const parts = path.split("/");
    const id = Number(parts[2]);
    return { page: "product", id: !isNaN(id) ? id : null };
  }

  if (path === "/cart") {
    return { page: "cart" };
  }

  return { page: "404" };
}