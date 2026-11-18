import instagramIcon from "@data/assets/icons/instagram.svg";
import whatsappIcon from "@data/assets/icons/whatsapp.svg";
import heroBg from "@data/assets/old-site/hero-bg.png";
import logoBadge from "@data/assets/old-site/logo-badge-soft.svg";
import hts from "@data/assets/old-site/members/hts.jpg";
import ien from "@data/assets/old-site/members/ien.jpg";
import mkh from "@data/assets/old-site/members/mkh.jpeg";
import sod from "@data/assets/old-site/members/sod.png";
import wac from "@data/assets/old-site/members/wac.jpg";
import whm from "@data/assets/old-site/members/whm.jpg";
import posterSemnas from "@data/assets/old-site/poster-semnas.png";
import posterTelemedicine from "@data/assets/old-site/poster-telemedicine.png";
import posterUsg from "@data/assets/old-site/poster-usg.png";
import teluBlue from "@data/assets/old-site/telu-mark-blue.png";
import telu from "@data/assets/old-site/telu-white.png";
import ipegeri from "@data/assets/partners/domestic/ipegeri.png";
import itb from "@data/assets/partners/domestic/Logo ITB_COLOR_2026_SVG.svg";
import unpad from "@data/assets/partners/domestic/logo-unpad1.png";
import rshs from "@data/assets/partners/domestic/rshs.png";
import utm from "@data/assets/partners/international/LOGO UTM.png";
import umpsa from "@data/assets/partners/international/umpsa.png";
import uow from "@data/assets/partners/international/uow.svg";
import type { StaticImageData } from "next/image";

// File names in data/content/*.json point at these imports. Add an image here to make it usable from the content files.
export const images: Record<string, StaticImageData> = {
  "hero-bg.png": heroBg,
  "logo-badge-soft.svg": logoBadge,
  "telu.png": telu,
  "poster-semnas.png": posterSemnas,
  "poster-usg.png": posterUsg,
  "poster-telemedicine.png": posterTelemedicine,
  "wac.jpg": wac,
  "mkh.jpeg": mkh,
  "hts.jpg": hts,
  "sod.png": sod,
  "ien.jpg": ien,
  "whm.jpg": whm,
};

export const brandIcons = {
  instagram: instagramIcon,
  whatsapp: whatsappIcon,
  university: teluBlue,
};

export type PartnerLogo = {
  name: string;
  image: StaticImageData;
  group: "domestic" | "international";
};

// Partners sorted into rows by what kind of organization they are. Each row moves on its own in the partners block.
export const partnerRows: {
  id: "universities" | "hospitals";
  logos: PartnerLogo[];
}[] = [
  {
    id: "universities",
    logos: [
      { name: "Universitas Padjadjaran", image: unpad, group: "domestic" },
      { name: "Institut Teknologi Bandung", image: itb, group: "domestic" },
      {
        name: "Universiti Teknologi Malaysia",
        image: utm,
        group: "international",
      },
      {
        name: "University of Wollongong Australia",
        image: uow,
        group: "international",
      },
      {
        name: "Universiti Malaysia Pahang Al-Sultan Abdullah",
        image: umpsa,
        group: "international",
      },
    ],
  },
  {
    id: "hospitals",
    logos: [
      {
        name: "RSUP Dr. Hasan Sadikin Bandung",
        image: rshs,
        group: "domestic",
      },
      {
        name: "Ikatan Perawat Gerontik Indonesia (IPEGERI)",
        image: ipegeri,
        group: "domestic",
      },
    ],
  },
];
