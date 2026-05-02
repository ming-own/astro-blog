export function setOverlayState(open: boolean) {
  const overlay = document.getElementById("overlay");
  overlay?.setAttribute("data-state", open ? "open" : "closed");
}
