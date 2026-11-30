import { BadgeCheck, BookOpen, Coffee, FlaskConical, Sprout, Truck } from "lucide-react";

export const getServices = (t) => [
  {
    icon: Sprout,
    title: t("service1.title"),
    desc: t("service1.desc"),
  },
  {
    icon: FlaskConical,
    title: t("service2.title"),
    desc: t("service2.desc"),
  },
  {
    icon: Truck,
    title: t("service3.title"),
    desc: t("service3.desc"),
  },
  {
    icon: BookOpen,
    title: t("service4.title"),
    desc: t("service4.desc"),
  },
  {
    icon: Coffee,
    title: t("service5.title"),
    desc: t("service5.desc"),
  },
  {
    icon: BadgeCheck,
    title: t("service6.title"),
    desc: t("service6.desc"),
  },
];

export const services = [
  {
    icon: Sprout,
    title: "Layanan Agronomi",
    desc: "Konsultasi budidaya, pemilihan varietas, dan pendampingan teknis bagi petani kopi.",
  },
  {
    icon: FlaskConical,
    title: "Cupping dan Quality Control",
    desc: "Penilaian SCA, lab QC, dan sertifikasi mutu green beans sebelum masuk katalog.",
  },
  {
    icon: Truck,
    title: "Logistik dan Distribusi",
    desc: "Jaringan distribusi terintegrasi dari kebun ke roastery mitra di seluruh Indonesia.",
  },
  {
    icon: BookOpen,
    title: "Edukasi dan Riset",
    desc: "Publikasi jurnal, workshop barista, dan kelas Q grader bersertifikasi.",
  },
  {
    icon: Coffee,
    title: "Roastery Partnership",
    desc: "Kemitraan supply green beans premium untuk roastery dengan harga transparan.",
  },
  {
    icon: BadgeCheck,
    title: "Sertifikasi Mitra",
    desc: "Program sertifikasi outlet dan roastery ICC untuk menjaga standar pelayanan.",
  },
];