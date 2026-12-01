import { Sun, User, Mountain, SlidersHorizontal, Aperture, Camera } from "lucide-react";
export const categoryIcon = (name) =>
  ({ "إضاءة": Sun, "بورتريه": User, "مناظر طبيعية": Mountain, "تقنيات": SlidersHorizontal, "معدات": Aperture }[name] || Camera);
