import menu from "../../data/menu.json";

// The SSW header re-fetches menu data from /api/get-megamenu on SSW hosts.
export const GET = () => Response.json(menu);
