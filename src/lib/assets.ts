import instagramIcon from "@data/assets/icons/instagram.svg";
import whatsappIcon from "@data/assets/icons/whatsapp.svg";
import logoBadge from "@data/assets/old-site/logo-badge-hex.svg";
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
import assistiveNavigation from "@data/assets/stock/assistive-navigation.webp";
import elderRehabilitation from "@data/assets/stock/elder-rehabilitation.webp";
import healthyAgeing from "@data/assets/stock/healthy-ageing.webp";
import labHero from "@data/assets/stock/lab-hero.jpg";
import medicalTraining from "@data/assets/stock/medical-training.webp";
import researchCollaboration from "@data/assets/stock/research-collaboration.webp";
import tideEye from "@data/assets/stock/tide-eye.webp";
import type { StaticImageData } from "next/image";

// File names in data/content/*.json point at these imports. Add an image here to make it usable from the content files.
export const images: Record<string, StaticImageData> = {
  "lab-hero.jpg": labHero,
  "medical-training.webp": medicalTraining,
  "research-collaboration.webp": researchCollaboration,
  "tide-eye.webp": tideEye,
  "healthy-ageing.webp": healthyAgeing,
  "assistive-navigation.webp": assistiveNavigation,
  "elder-rehabilitation.webp": elderRehabilitation,
  "logo-badge-hex.svg": logoBadge,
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

export type PartnerLogo = { name: string; image: StaticImageData };

// Partner logos in the order they appear in the band: universities first, then the hospital and the association.
export const partnerLogos: PartnerLogo[] = [
  { name: "Universitas Padjadjaran", image: unpad },
  { name: "Institut Teknologi Bandung", image: itb },
  { name: "Universiti Teknologi Malaysia", image: utm },
  { name: "University of Wollongong Australia", image: uow },
  { name: "Universiti Malaysia Pahang Al-Sultan Abdullah", image: umpsa },
  { name: "RSUP Dr. Hasan Sadikin Bandung", image: rshs },
  { name: "Ikatan Perawat Gerontik Indonesia (IPEGERI)", image: ipegeri },
];
