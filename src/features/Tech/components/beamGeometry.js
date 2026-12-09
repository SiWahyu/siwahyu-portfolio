/**
 * Geometry helpers for the Tech network beams.
 * Everything is measured against the stage's bounding box, so paths stay
 * attached to node edges at every viewport size.
 */

export function anchorFromElement(el, edge, containerRect) {
  if (!el || !containerRect) return null;

  const rect = el.getBoundingClientRect();
  const centerX = rect.left - containerRect.left + rect.width / 2;
  const centerY = rect.top - containerRect.top + rect.height / 2;

  // Use layout (untransformed) dimensions for the extents so entrance
  // scale transitions never bake a wrong edge length into the path.
  const width = el.offsetWidth || rect.width;
  const height = el.offsetHeight || rect.height;
  const left = centerX - width / 2;
  const top = centerY - height / 2;

  switch (edge) {
    case "left":
      return [left, centerY];
    case "right":
      return [left + width, centerY];
    case "top":
      return [centerX, top];
    case "bottom":
      return [centerX, top + height];
    default:
      return [centerX, centerY];
  }
}

/**
 * Layout-based box that ignores any transform / translate applied to the
 * element itself (used for nodes while their entrance transition runs).
 * offsetParent positions capture absolute placement, while offsetLeft/Top
 * capture the in-flow (flex) position relative to that offsetParent.
 */
export function layoutBox(el, containerRect) {
  if (!el || !containerRect) return null;

  const container = el.closest?.(".tn-stage");
  if (!container) return null;

  // Collect the offsetParent chain up to the stage. The highest element
  // below the stage is used for its rect (it captures absolute placement +
  // any `translate`), while offsets further down are layout-only and stay
  // unaffected by entrance transforms.
  const chain = [];
  let node = el;
  while (node && node !== container && node.offsetParent) {
    chain.push(node);
    node = node.offsetParent;
  }
  if (!chain.length) return null;

  const base = chain[chain.length - 1];
  const baseRect = base.getBoundingClientRect();

  let offsetX = 0;
  let offsetY = 0;
  for (let index = 0; index < chain.length - 1; index += 1) {
    offsetX += chain[index].offsetLeft;
    offsetY += chain[index].offsetTop;
  }

  return {
    left: baseRect.left - containerRect.left + offsetX,
    top: baseRect.top - containerRect.top + offsetY,
    width: el.offsetWidth,
    height: el.offsetHeight,
  };
}

export function anchorFromLayout(el, edge, containerRect) {
  const box = layoutBox(el, containerRect);
  if (!box) return null;

  const { left, top, width, height } = box;
  const centerX = left + width / 2;
  const centerY = top + height / 2;

  switch (edge) {
    case "left":
      return [left, centerY];
    case "right":
      return [left + width, centerY];
    case "top":
      return [centerX, top];
    case "bottom":
      return [centerX, top + height];
    default:
      return [centerX, centerY];
  }
}

export function layoutCenter(el, containerRect) {
  const box = layoutBox(el, containerRect);
  if (!box) return null;
  return [box.left + box.width / 2, box.top + box.height / 2];
}

export function roundedPolyline(points, radius) {
  if (!points.length) return "";
  if (points.length === 1) {
    return `M ${points[0][0]},${points[0][1]}`;
  }

  if (radius <= 0) {
    return points
      .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x},${y}`)
      .join(" ");
  }

  const segments = [`M ${points[0][0]},${points[0][1]}`];

  for (let i = 1; i < points.length - 1; i += 1) {
    const [prevX, prevY] = points[i - 1];
    const [currX, currY] = points[i];
    const [nextX, nextY] = points[i + 1];

    const inX = prevX - currX;
    const inY = prevY - currY;
    const inLength = Math.hypot(inX, inY) || 1;

    const outX = nextX - currX;
    const outY = nextY - currY;
    const outLength = Math.hypot(outX, outY) || 1;

    const corner = Math.min(radius, inLength / 2, outLength / 2);
    const beforeX = currX + (inX / inLength) * corner;
    const beforeY = currY + (inY / inLength) * corner;
    const afterX = currX + (outX / outLength) * corner;
    const afterY = currY + (outY / outLength) * corner;

    segments.push(`L ${beforeX},${beforeY}`);
    segments.push(`Q ${currX},${currY} ${afterX},${afterY}`);
  }

  const [lastX, lastY] = points[points.length - 1];
  segments.push(`L ${lastX},${lastY}`);

  return segments.join(" ");
}

export function buildPath({ shape, start, end, via }, cornerRadius = 14) {
  if (!start || !end) return "";

  const [startX, startY] = start;
  const [endX, endY] = end;

  if (shape === "line") {
    return `M ${startX},${startY} L ${endX},${endY}`;
  }

  if (shape === "elbowH") {
    const midX = (startX + endX) / 2;
    return roundedPolyline(
      [start, [midX, startY], [midX, endY], end],
      cornerRadius,
    );
  }

  if (shape === "elbowV") {
    const midY = (startY + endY) / 2;
    return roundedPolyline(
      [start, [startX, midY], [endX, midY], end],
      cornerRadius,
    );
  }

  if (shape === "rail" && via) {
    const [railX, railY] = via;
    return roundedPolyline(
      [start, [startX, railY], [railX, railY], end],
      cornerRadius,
    );
  }

  if (shape === "feed" && via) {
    const [, railY] = via;
    return roundedPolyline([start, [startX, railY], via, end], cornerRadius);
  }

  return `M ${startX},${startY} L ${endX},${endY}`;
}
