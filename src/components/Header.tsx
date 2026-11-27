import { MegaMenuLayout, type NavMenuGroup } from "ssw.megamenu";
import "ssw.megamenu/style.css";
import HeaderActions from "./HeaderActions";

export default function Header({ menuGroups }: { menuGroups: NavMenuGroup[] }) {
  return (
    <MegaMenuLayout
      title="Blog"
      url="https://www.ssw.com.au"
      menuBarItems={menuGroups}
      isFlagVisible={false}
      rightSideActionsOverride={() => <HeaderActions />}
    />
  );
}
