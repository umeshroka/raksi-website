import { renderSocialImage, SOCIAL_IMAGE_SIZE } from "@/lib/social-image";

export const size = SOCIAL_IMAGE_SIZE;
export const contentType = "image/png";
export const alt = "RAKSI — a spirit from the Himalayan valleys";

export default function OpengraphImage() {
  return renderSocialImage();
}
