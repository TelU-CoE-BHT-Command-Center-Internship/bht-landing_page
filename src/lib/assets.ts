import logoBadge from "@data/assets/brand/logo-badge.svg";
import telu from "@data/assets/brand/university-logo-white.png";
import teluBlue from "@data/assets/brand/university-mark-blue.png";
import instagramIcon from "@data/assets/icons/instagram.svg";
import whatsappIcon from "@data/assets/icons/whatsapp.svg";
import hts from "@data/assets/members/hts.jpg";
import ien from "@data/assets/members/ien.jpg";
import mkh from "@data/assets/members/mkh.jpeg";
import sod from "@data/assets/members/sod.png";
import wac from "@data/assets/members/wac.jpg";
import whm from "@data/assets/members/whm.jpg";
import ipegeri from "@data/assets/partners/domestic/ipegeri.png";
import itb from "@data/assets/partners/domestic/itb.svg";
import rshs from "@data/assets/partners/domestic/rshs.png";
import unpad from "@data/assets/partners/domestic/unpad.png";
import umpsa from "@data/assets/partners/international/umpsa.png";
import uow from "@data/assets/partners/international/uow.svg";
import utm from "@data/assets/partners/international/utm.png";
import posterSemnas from "@data/assets/posters/national-seminar.png";
import posterTelemedicine from "@data/assets/posters/telemedicine-course.png";
import posterUsg from "@data/assets/posters/ultrasound-training.png";
import assistiveNavigation from "@data/assets/stock/assistive-navigation.webp";
import elderRehabilitation from "@data/assets/stock/elder-rehabilitation.webp";
import healthyAgeing from "@data/assets/stock/healthy-ageing.webp";
import labHero from "@data/assets/stock/lab-hero.jpg";
import medicalTraining from "@data/assets/stock/medical-training.webp";
import researchCollaboration from "@data/assets/stock/research-collaboration.webp";
import tideEye from "@data/assets/stock/tide-eye.webp";
import type { StaticImageData } from "next/image";

// File names in data/content/*.json and data/layout/*.json point at these imports. Add an image here to make it usable from the content files.
export const images: Record<string, StaticImageData> = {
  "lab-hero.jpg": labHero,
  "medical-training.webp": medicalTraining,
  "research-collaboration.webp": researchCollaboration,
  "tide-eye.webp": tideEye,
  "healthy-ageing.webp": healthyAgeing,
  "assistive-navigation.webp": assistiveNavigation,
  "elder-rehabilitation.webp": elderRehabilitation,
  "logo-badge.svg": logoBadge,
  "national-seminar.png": posterSemnas,
  "ultrasound-training.png": posterUsg,
  "telemedicine-course.png": posterTelemedicine,
  "wac.jpg": wac,
  "mkh.jpeg": mkh,
  "hts.jpg": hts,
  "sod.png": sod,
  "ien.jpg": ien,
  "whm.jpg": whm,
  "university-logo-white.png": telu,
  "unpad.png": unpad,
  "itb.svg": itb,
  "utm.png": utm,
  "uow.svg": uow,
  "umpsa.png": umpsa,
  "rshs.png": rshs,
  "ipegeri.png": ipegeri,
};

export const brandIcons = {
  instagram: instagramIcon,
  whatsapp: whatsappIcon,
  university: teluBlue,
};
