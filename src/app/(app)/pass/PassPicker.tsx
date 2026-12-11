"use client";

import { useState } from "react";

const NUMS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

// 공유 시트(모바일)로 파일 저장, 안 되면 내려받기 링크로
async function save(url: string, name: string) {
  let file: File | null = null;
  try {
    const blob = await (await fetch(url)).blob();
    file = new File([blob], name, { type: blob.type });
  } catch {}
  if (file && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file] }).catch(() => {});
    return;
  }
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
}

export function PassPicker() {
  const [n, setN] = useState<string | null>(null);
  const btn = "rounded-full font-bold transition active:scale-95";

  return (
    <div className="min-h-screen bg-[#EFEEEA] text-[#16171A] px-6 py-14">
      <div className="mx-auto max-w-md text-center">
        <p className="text-xs font-bold tracking-[0.22em] text-[#76746D]">STUDIO HAETAE</p>

        {n === null ? (
          <>
            <h1 className="mt-4 text-3xl font-black leading-tight">당신은 몇 번 누르나요?</h1>
            <p className="mt-3 text-[#76746D]">하루에 「5분만 더」를 누르는 횟수를 고르면<br />내 지각 면제권이 나와요.</p>
            <div className="mt-10 grid grid-cols-5 gap-3">
              {NUMS.map((k) => (
                <button key={k} onClick={() => setN(k)}
                  className={`${btn} aspect-square bg-[#FAFAF8] text-2xl shadow-[0_10px_24px_rgba(40,38,30,0.10)] hover:bg-[#2F4DFF] hover:text-white`}>
                  {k}
                </button>
              ))}
            </div>
            <button onClick={() => setN("x")} className="mt-5 text-sm text-[#76746D] underline underline-offset-4">
              0번이거나 11번 이상이에요
            </button>
          </>
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/pass/pass_${n}.png`} alt="지각 면제권 카드" width={1080} height={1920}
              className="mt-6 w-full rounded-3xl" />
            <div className="mt-6 flex flex-col gap-3">
              <button onClick={() => save(`/pass/pass_${n}.png`, `지각면제권_${n}.png`)}
                className={`${btn} bg-[#2F4DFF] py-4 text-white`}>카드 저장</button>
              <button onClick={() => save(`/pass/pass_${n}.mp4`, `지각면제권_${n}.mp4`)}
                className={`${btn} bg-[#FAFAF8] py-4 shadow-[0_10px_24px_rgba(40,38,30,0.08)]`}>움직이는 카드(영상) 저장</button>
              <button onClick={() => setN(null)} className="py-2 text-sm text-[#76746D] underline underline-offset-4">
                다시 고르기
              </button>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[#76746D]">
              저장이 안 되면 카드를 길게 눌러 저장하세요.<br />스토리에 올릴 땐 @studiohaetae 를 태그해 주세요.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
