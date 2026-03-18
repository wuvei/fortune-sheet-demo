import dynamic from "next/dynamic";

const SpreadsheetEditor = dynamic(
  () => import("@/components/SpreadsheetEditor"),
  { ssr: false }
);

export default function Home() {
  return <SpreadsheetEditor />;
}
