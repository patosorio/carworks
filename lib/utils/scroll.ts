export function scrollToAnchor(anchor: string) {
  const id = anchor.startsWith("#") ? anchor : `#${anchor}`
  const element = document.querySelector(id)

  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}
