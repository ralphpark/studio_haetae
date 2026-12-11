import type { Metadata } from "next";
import { PassPicker } from "./PassPicker";

export const metadata: Metadata = {
  title: "지각 면제권",
  description: "하루에 '5분만 더'를 몇 번 누르나요? 내 지각 면제권을 받아 가세요.",
  openGraph: {
    title: "지각 면제권 | Studio HaeTae",
    description: "하루에 '5분만 더'를 몇 번 누르나요? 내 지각 면제권을 받아 가세요.",
    images: [{ url: "https://haetae.studio/pass/pass_x.png", width: 1080, height: 1920 }],
  },
};

export default function PassPage() {
  return <PassPicker />;
}
