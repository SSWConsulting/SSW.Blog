import { MegaMenuLayout, type NavMenuGroup } from "ssw.megamenu";
import "ssw.megamenu/style.css";

export default function Header({ menuGroups }: { menuGroups: NavMenuGroup[] }) {
  return <MegaMenuLayout title="Blog" url="https://www.ssw.com.au" menuBarItems={menuGroups} />;
}
