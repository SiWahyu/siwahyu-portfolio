const interactionHandlers = (handlers) => ({
  onPointerEnter: handlers?.onEnter,
  onPointerLeave: handlers?.onLeave,
  onFocus: handlers?.onFocus,
  onBlur: handlers?.onBlur,
});

export default function TechNode({
  tech,
  categoryLabel,
  accent,
  variant = "tile",
  anchorRef,
  active = false,
  dim = false,
  entranceDelay = 0,
  handlers,
}) {
  const Icon = tech.icon;
  const style = {
    "--tn-accent": accent,
    "--tn-in-delay": `${entranceDelay}s`,
  };

  if (variant === "card") {
    return (
      <button
        ref={anchorRef}
        type="button"
        className="tn-node tn-node--card"
        data-active={active ? "true" : undefined}
        data-dim={dim ? "true" : undefined}
        aria-label={`${tech.name} — ${categoryLabel}`}
        style={style}
        {...interactionHandlers(handlers)}
      >
        <span className="tn-node__tile" aria-hidden="true">
          <span className="tn-node__icon">
            <Icon />
          </span>
          <span className="tn-node__pulse" />
        </span>
        <span className="tn-node__label">{tech.name}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className="tn-node tn-node--tile"
      data-active={active ? "true" : undefined}
      data-dim={dim ? "true" : undefined}
      aria-label={`${tech.name} — ${categoryLabel}`}
      style={style}
      {...interactionHandlers(handlers)}
    >
      <span ref={anchorRef} className="tn-node__tile" aria-hidden="true">
        <span className="tn-node__icon">
          <Icon />
        </span>
        <span className="tn-node__pulse" />
      </span>
      <span className="tn-node__label">{tech.name}</span>
    </button>
  );
}
