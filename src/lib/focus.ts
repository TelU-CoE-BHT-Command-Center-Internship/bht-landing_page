// Ref for a repeated carousel item: it stays clickable with a pointer but leaves the keyboard tab order, because screen readers do not see it
export function removeFromTabOrder(element: HTMLElement | null) {
  for (const node of element?.querySelectorAll<HTMLElement>(
    "a[href], button, input, [tabindex]",
  ) ?? []) {
    node.tabIndex = -1;
  }
}
