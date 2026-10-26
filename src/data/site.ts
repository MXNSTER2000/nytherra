import vtuberCover1 from "../assets/art/vtuber-cover-1.webp";
import vtuberCover2 from "../assets/art/vtuber-cover-2.webp";
import vtuberCover3 from "../assets/art/vtuber-cover-3.webp";
import vtuberCover4 from "../assets/art/vtuber-cover-4.webp";
import vtuberCover5 from "../assets/art/vtuber-cover-5.webp";
import vtuberCover6 from "../assets/art/vtuber-cover-6.webp";
import riggingCover1 from "../assets/art/rigging-cover-1.webp";
import riggingCover2 from "../assets/art/rigging-cover-2.webp";
import riggingCover3 from "../assets/art/rigging-cover-3.webp";
import riggingCover4 from "../assets/art/rigging-cover-4.webp";
import riggingCover5 from "../assets/art/rigging-cover-5.webp";
import riggingCover6 from "../assets/art/rigging-cover-6.webp";
import debutCover from "../assets/art/debut-cover.webp";
import ychSummer1 from "../assets/art/ych-summer-1.webp";
import ychSummer2 from "../assets/art/ych-summer-2.webp";
import ychSummer3 from "../assets/art/ych-summer-3.webp";
import emotesCover1 from "../assets/art/emotes-cover-1.webp";
import emotesCover2 from "../assets/art/emotes-cover-2.webp";
import emotesCover3 from "../assets/art/emotes-cover-3.webp";
import emotesExample from "../assets/art/emotes-example.webp";
import emoteBigPink from "../assets/art/emote-big-pink.webp";
import iconSample from "../assets/art/icon-sample.webp";
import skebSample from "../assets/art/skeb-sample.webp";
import halfbodySample from "../assets/art/halfbody-sample.webp";
import fullbodyCover1 from "../assets/art/fullbody-cover-1.webp";
import fullbodyTraveler from "../assets/art/fullbody-traveler.webp";
import fullbodyCover2 from "../assets/art/fullbody-cover-2.webp";
import fullbodyDemon from "../assets/art/fullbody-demon.webp";
import sketch1 from "../assets/art/sketch-1.webp";
import sketch2 from "../assets/art/sketch-2.webp";
import sketch3 from "../assets/art/sketch-3.webp";
import sketch4 from "../assets/art/sketch-4.webp";
import charsheetCover from "../assets/art/charsheet-cover.webp";
import featuredFace from "../assets/art/featured-face.webp";
import featuredBlonde from "../assets/art/featured-blonde.webp";
import featuredMale from "../assets/art/featured-male.webp";
import featuredDarkangel from "../assets/art/featured-darkangel.webp";
import featuredStage from "../assets/art/featured-stage.webp";
import featuredHand from "../assets/art/featured-hand.webp";
import avatar from "../assets/art/avatar.webp";

export const links = {
  vgen: "https://vgen.co/houseofnytherra",
  twitter: "https://x.com/HouseofNytherra",
  youtube: "https://youtube.com/@houseofnytherra",
};

export const avatarImg = avatar;

export const heroImages = {
  main: featuredBlonde,
  small1: featuredDarkangel,
  small2: featuredFace,
};

export type GalleryCategory =
  | "VTuber"
  | "Illustration"
  | "Emotes"
  | "YCH"
  | "Sketches";

export interface GalleryItem {
  src: ImageMetadata;
  alt: string;
  category: GalleryCategory;
  tall?: boolean;
}

export const galleryItems: GalleryItem[] = [
  { src: featuredBlonde, alt: "Live2D model showcase — blonde character", category: "VTuber" },
  { src: featuredDarkangel, alt: "Dark angel VTuber model art", category: "VTuber" },
  { src: featuredMale, alt: "Male VTuber model character sheet", category: "VTuber" },
  { src: vtuberCover3, alt: "Live2D showcase — model with green outfit", category: "VTuber" },
  { src: vtuberCover5, alt: "Live2D showcase — wolf girl model", category: "VTuber" },
  { src: featuredFace, alt: "Close-up anime portrait", category: "Illustration", tall: true },
  { src: halfbodySample, alt: "Half body illustration — white haired girl", category: "Illustration", tall: true },
  { src: fullbodyTraveler, alt: "Full body illustration — traveler outfit", category: "Illustration" },
  { src: fullbodyDemon, alt: "Full body illustration — demon girl in floral dress", category: "Illustration", tall: true },
  { src: skebSample, alt: "Skeb style illustration — dark knight", category: "Illustration" },
  { src: featuredHand, alt: "Illustration — character covering the camera", category: "Illustration" },
  { src: featuredStage, alt: "Live2D stage showcase", category: "VTuber" },
  { src: emoteBigPink, alt: "Cute tongue-out emote", category: "Emotes", tall: true },
  { src: iconSample, alt: "Silly tongue-out chibi emote", category: "Emotes" },
  { src: emotesExample, alt: "Emote pack example", category: "Emotes" },
  { src: emotesCover1, alt: "Emote pack — rage, love and laugh set", category: "Emotes" },
  { src: ychSummer1, alt: "Summer beach chibi YCH", category: "YCH" },
  { src: ychSummer2, alt: "Summer beach date YCH", category: "YCH" },
  { src: ychSummer3, alt: "Summer pool floatie YCH", category: "YCH" },
  { src: sketch1, alt: "Anime sketch — knight bust", category: "Sketches", tall: true },
  { src: sketch2, alt: "Sketch — hand reaching over face", category: "Sketches", tall: true },
  { src: sketch3, alt: "Sketch — ponytail bust", category: "Sketches", tall: true },
  { src: sketch4, alt: "Sketch — face study lineart", category: "Sketches", tall: true },
];

export type ServiceCategory = "vtuber" | "illustration" | "ych";

export interface Service {
  category: ServiceCategory;
  cover: ImageMetadata;
  title: string;
  priceFrom: string;
  tagline: string;
  points: string[];
}

export const serviceCategories: { id: ServiceCategory; label: string }[] = [
  { id: "vtuber", label: "VTuber Models" },
  { id: "illustration", label: "Illustrations" },
  { id: "ych", label: "YCH & Emotes" },
];

export const services: Service[] = [
  {
    category: "vtuber",
    cover: vtuberCover1,
    title: "Live2D Model Art",
    priceFrom: "$145",
    tagline: "Bust $145 · Half $280 · Full $355",
    points: [
      "PSD file ready to rig, 12K × 8K resolution",
      "Free basic expressions (sad, mad, blush)",
      "Clean layered lineart for smooth movement",
      "Unlimited revisions during sketch phase",
      "Commercial use included",
    ],
  },
  {
    category: "vtuber",
    cover: riggingCover3,
    title: "Live2D Rigging",
    priceFrom: "$250",
    tagline: "Bust $250 · Half $300 · Full $350",
    points: [
      "Best quality rigging, breathing motion included",
      "VBridger premium rigging available (+$200)",
      "Free basic expressions (sad, mad, blush)",
      "Expression toggles & smooth physics",
      "Friendly progress updates along the way",
    ],
  },
  {
    category: "vtuber",
    cover: vtuberCover4,
    title: "Live2D Art + Rigging",
    priceFrom: "$145",
    tagline: "One artist, model to finished rig",
    points: [
      "Art from $145 + rigging from $350",
      "VBridger rigging from $550",
      "Everything in the art & rigging tiers",
      "One point of contact from start to debut",
      "Prices negotiable — let's discuss!",
    ],
  },
  {
    category: "vtuber",
    cover: debutCover,
    title: "VTuber Debut Package",
    priceFrom: "$1,655",
    tagline: "The all-in-one debut bundle",
    points: [
      "Full body Live2D model + advanced rigging",
      "PFP headshot, character sheet & eye banner",
      "Full body chibi illustration",
      "6 custom emotes (3 static + 3 animated)",
      "1 custom overlay + showcase design",
    ],
  },
  {
    category: "illustration",
    cover: iconSample,
    title: "Icon / Headshot",
    priceFrom: "$50",
    tagline: "Perfect for avatars & PFPs",
    points: [
      "Up to 3000 × 3000 px, PNG + JPG",
      "Fully colored with clean rendering",
      "Commercial use included",
      "Unlimited revisions during sketch phase",
      "Add-ons: backgrounds, outfit variations",
    ],
  },
  {
    category: "illustration",
    cover: halfbodySample,
    title: "Half Body Illustration",
    priceFrom: "$79",
    tagline: "Half body with clean rendering",
    points: [
      "Up to 3000 × 3000 px, PNG + JPG",
      "Fully colored with clean rendering",
      "Commercial use included",
      "Unlimited revisions during sketch phase",
      "Add-ons: props, expressions, alt versions",
    ],
  },
  {
    category: "illustration",
    cover: fullbodyCover2,
    title: "Full Body Illustration",
    priceFrom: "$95",
    tagline: "Full body, fully rendered",
    points: [
      "Up to 3000 × 3000 px, PNG + JPG",
      "Fully colored with clean rendering",
      "Commercial use included",
      "Unlimited revisions during sketch phase",
      "Add-ons: backgrounds, outfit variations",
    ],
  },
  {
    category: "illustration",
    cover: sketch4,
    title: "Anime Sketch",
    priceFrom: "$15",
    tagline: "Bust $15 · Half $22 · Knee $31 · Full $35",
    points: [
      "Expressive anime-style sketch",
      "Extra characters from +$10",
      "Props & accessories from +$5",
      "Minimalist background from +$20",
      "Friendly progress updates",
    ],
  },
  {
    category: "illustration",
    cover: skebSample,
    title: "Surprise Me! (SKEB)",
    priceFrom: "$58",
    tagline: "One-shot half body illustration",
    points: [
      "Up to 3000 × 3000 px, PNG + JPG",
      "Fully colored with clean rendering",
      "No WIPs or revisions — one-shot delivery",
      "Commercial use included",
      "Missed details gladly added",
    ],
  },
  {
    category: "illustration",
    cover: charsheetCover,
    title: "Character Sheet",
    priceFrom: "$100",
    tagline: "2 views $190 · 3 views $250",
    points: [
      "Rendered full body character, front view",
      "High resolution, PNG + JPEG included",
      "Extra expression +$35",
      "Additional asset +$50, extra outfit +$90",
      "Commercial use included",
    ],
  },
  {
    category: "ych",
    cover: ychSummer1,
    title: "Summer Chibi YCH",
    priceFrom: "$77",
    tagline: "Beach date for 1 or 2 characters",
    points: [
      "Full color, clean lineart, summer shading",
      "Custom floaties, snacks & held items",
      "Free color match for floatie & umbrella",
      "High-res PNG (with & without background)",
      "Personal use — ask for commercial",
    ],
  },
  {
    category: "ych",
    cover: emotesCover1,
    title: "YCH Emotes",
    priceFrom: "$20",
    tagline: "3 for $50 · 6 for $100 · 10 for $190",
    points: [
      "Static or animated (animated +$10 each)",
      "Style matched to your model & branding",
      "Transparent PNGs, ready to upload",
      "Silly, love, laugh & cry sets available",
      "Minor revisions included",
    ],
  },
  {
    category: "ych",
    cover: emotesCover2,
    title: "Animated Emotes",
    priceFrom: "$30",
    tagline: "3 for $75 · 6 for $170 · 10 for $280",
    points: [
      "Fully animated, stream-ready",
      "Style matched to your model & branding",
      "Transparent PNGs, ready to upload",
      "Guaranteed to make chat go 'AWW'",
      "Minor revisions included",
    ],
  },
];

export const extras = [
  { label: "Extra pet", price: "+$90" },
  { label: "Extra expression", price: "+$35" },
  { label: "Extra outfit", price: "+$100" },
  { label: "Extra assets", price: "+$50" },
];
