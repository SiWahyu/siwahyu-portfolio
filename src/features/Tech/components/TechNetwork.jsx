import DesktopNetwork from "./DesktopNetwork";
import MobileNetwork from "./MobileNetwork";
import { useMediaQuery } from "./hooks";

export default function TechNetwork() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  return isDesktop ? <DesktopNetwork /> : <MobileNetwork />;
}
