"use client";

import { QRCode as ReactQRCode } from "react-qrcode-logo";

export default function QRCode({ value }: { value: string }) {
  return (
    <div className="p-1 bg-white flex items-center justify-center rounded-2xl shadow-lg">
      <ReactQRCode
        value={value}
        size={256}
        logoImage="/kufi.png"
        logoHeight={64}
        logoWidth={64}
      />
    </div>
  );
}
