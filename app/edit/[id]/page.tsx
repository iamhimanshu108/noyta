import EditLoader from "@/components/EditLoader";

export const metadata = { title: "Edit invitation | Nyota", robots: { index: false } };

export default async function EditPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ token?: string }> }) {
  const { id } = await params;
  const { token } = await searchParams;
  return <EditLoader id={id} token={token ?? ""} />;
}
