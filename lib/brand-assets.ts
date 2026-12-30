export const brandMarkPath = "/images/sai-zhao-logo.png";
export const brandSharePath = "/images/sai-zhao-social-preview.jpg";

export type SitePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const fragrancePhoto = {
  src: "/images/hero-fragrance-still-life.jpg",
  alt: "Amber fragrance bottles, aromatic botanicals and citrus in a warm studio",
  width: 1586,
  height: 992,
};

export const campusPhoto = {
  src: "/images/facility/factory-campus.jpg",
  alt: "Sai Zhao factory campus",
  width: 1376,
  height: 586,
};

export const entrancePhoto = {
  src: "/images/sai-zhao-factory-gate.jpg",
  alt: "Entrance to the Sai Zhao factory",
  width: 2432,
  height: 1600,
};

export const officePhoto = {
  src: "/images/facility/office-panorama.jpg",
  alt: "Sai Zhao office and project coordination team",
  width: 2560,
  height: 1280,
};

export const workshopPhoto = {
  src: "/images/facility/workshop-panorama.jpg",
  alt: "Panoramic view of the Sai Zhao production workshop",
  width: 2560,
  height: 1280,
};

export const exhibitionPhoto = {
  src: "/images/facility/trade-show-03.jpg",
  alt: "Sai Zhao team meeting visitors at a trade show",
  width: 1020,
  height: 752,
};

export const laboratoryPhoto = {
  src: "/images/facility/fragrance-laboratory.webp",
  alt: "Sai Zhao laboratory technicians working at fragrance development benches",
  width: 1200,
  height: 900,
};

export const officialPackagingImage = {
  url: "/images/retail/sai-zhao-packaging-options.webp",
  alt: "Sai Zhao packaging options: 25 kg iron drum, 25 kg plastic drum, 5 kg white plastic pail, 1 kg aluminum bottle and 10 ml sample bottle",
  width: 800,
  height: 800,
};

export const samplingGuideImage = {
  url: "/images/retail/fragrance-sampling-guide.webp",
  alt: "Sai Zhao fragrance samples, bulk supply options and custom fragrance development",
  width: 1200,
  height: 1200,
};

export function isLocalProductArtwork(url: string) {
  return url === officialPackagingImage.url || url === samplingGuideImage.url;
}
