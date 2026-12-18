import { useEffect, useRef } from "react";

const MagneticButton = ({
  children,
  className = "",
  strength = 0.22,
  onClick,
  type = "button",
  ...props
}) => {
  const buttonRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e) => {
    const el = buttonRef.current;
    if (
      !el ||
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const { clientX, clientY } = e;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const relX = clientX - (rect.left + rect.width / 2);
      const relY = clientY - (rect.top + rect.height / 2);
      const x = Math.max(-10, Math.min(10, relX * strength));
      const y = Math.max(-8, Math.min(8, relY * strength));
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (buttonRef.current) {
      buttonRef.current.style.transform = "translate3d(0px, 0px, 0)";
    }
  };

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`transition-[transform,filter,box-shadow] duration-200 ease-out active:scale-[0.97] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default MagneticButton;
