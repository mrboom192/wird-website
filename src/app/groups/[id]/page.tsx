import AppStoreButton from "@/components/app-store-button";
import QRCode from "@/components/qr-code";
import Image from "next/image";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  const title = "Group Invitation";
  const description =
    "Join my group on Wird and stay connected with me and other members.";

  const baseUrl = "https://thewirdapp.com";

  return {
    metadataBase: new URL(baseUrl),

    title,
    description,

    openGraph: {
      title,
      description,
      type: "website",
      url: `/groups/${id}`,
      images: [
        {
          url: "/og/group-invite.jpg",
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center flex-col gap-12 px-6 py-20">
      <Image
        src="/wird-logo-text.png"
        alt="Wird Logo"
        width={128}
        height={128}
      />
      <QRCode value={`https://thewirdapp.com/groups/${id}`} />
      <div className="text-center max-w-md mt-8">
        <AppStoreButton />
      </div>
    </div>
  );
}
