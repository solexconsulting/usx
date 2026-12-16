export function appendElement<K extends keyof HTMLElementTagNameMap>(
  parent: HTMLElement,
  tag: K,
  className: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const child = parent.ownerDocument.createElement(tag);
  child.className = className;
  if (text !== undefined) child.textContent = text;
  parent.append(child);
  return child;
}
