/* Elyra Technologies logo (public/assets/brand), always on a transparent background.
   elyra-logo-original.webp is the untouched file as supplied. Made from it:
   - elyra-logo.webp        the logo as supplied, dark lettering, for light backgrounds
   - elyra-logo-white.webp  the same with white lettering, for dark backgrounds
   - elyra-mark.webp        just the mark */
const BRAND = "/assets/brand";

/** Just the mark, cropped from the logo. */
export function LogoMark() {
  return <img className="logo-mark" src={`${BRAND}/elyra-mark.webp`} width={657} height={652} alt="" />;
}

/**
 * The full logo: mark, ELYRA and TECHNOLOGIES.
 * tone="auto" carries both versions and CSS shows the right one (the header switches to the light
 * one over dark sections); "light" is for surfaces that are always dark, such as the preloader.
 */
export function Logo({ tone = "auto" }: { tone?: "auto" | "dark" | "light" }) {
  const img = (v: "dark" | "light") => (
    <img
      className={`logo-img logo-img-${v}`}
      src={`${BRAND}/${v === "light" ? "elyra-logo-white" : "elyra-logo"}.webp`}
      width={1867}
      height={652}
      alt={v === "light" && tone === "auto" ? "" : "Elyra Technologies"}
    />
  );
  return (
    <span className="logo-lockup">
      {tone !== "light" && img("dark")}
      {tone !== "dark" && img("light")}
    </span>
  );
}

export function Chev() {
  return <i className="chev" />;
}
