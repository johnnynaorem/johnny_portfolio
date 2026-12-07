import { useState } from "react";
import { personal } from "../data/portfolio";

// Profile photo with a fallback to initials if the image is missing or fails to load.
export default function Avatar({ alt = personal.name }) {
  const [failed, setFailed] = useState(false);
  if (!personal.photo || failed) return <span>{personal.initials}</span>;
  return <img src={personal.photo} alt={alt} onError={() => setFailed(true)} />;
}
