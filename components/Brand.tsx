/* Elyra Technologies logo (public/assets/brand), always on a transparent background.
   elyra-logo-source.png is the file as supplied (off-white background). Cut out from it:
   - elyra-logo.webp        dark lettering, for light backgrounds
   - elyra-logo-light.webp  white lettering and no drop shadow, for dark backgrounds
   - elyra-mark.webp        just the mark */
const BRAND = "/assets/brand";

/** Just the mark, cropped from the logo. */
export function LogoMark() {
  return <img className="logo-mark" src={`${BRAND}/elyra-mark.webp`} width={232} height={253} alt="" />;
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
      src={`${BRAND}/${v === "light" ? "elyra-logo-light" : "elyra-logo"}.webp`}
      width={600}
      height={253}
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
