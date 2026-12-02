import { Globe2, Leaf, Target, Users } from "lucide-react";

export const getValues = (t) => [
  {
    icon: Leaf,
    title: t("value1.title"),
    desc: t("value1.desc"),
  },
  {
    icon: Globe2,
    title: t("value2.title"),
    desc: t("value2.desc"),
  },
  {
    icon: Users,
    title: t("value3.title"),
    desc: t("value3.desc"),
  },
  {
    icon: Target,
    title: t("value4.title"),
    desc: t("value4.desc"),
  },
];