export const brandMarkPath = "/images/sai-zhao-logo.png";
export const brandSharePath = "/images/sai-zhao-social-preview.jpg";

export const laboratoryPhoto = {
  src: "/images/facility/fragrance-laboratory.webp",
  alt: "Sai Zhao laboratory technicians working at fragrance development benches",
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
