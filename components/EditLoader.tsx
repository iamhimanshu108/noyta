"use client";

import { useEffect, useState } from "react";
import Editor from "./Editor";
import { useLang } from "./LangProvider";
import type { InviteData } from "@/lib/types";

export default function EditLoader({ id, token }: { id: string; token: string }) {
  const { t } = useLang();
  const [state, setState] = useState<{ data: InviteData; code: string } | "loading" | "error">("loading");
  useEffect(() => {
    fetch(`/api/invites/${id}`, { headers: { "x-edit-token": token } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => setState({ data: j.data, code: j.code }))
      .catch(() => setState("error"));
  }, [id, token]);
  if (state === "loading") return <div className="container">{t("preparing")}</div>;
  if (state === "error") return <div className="container"><h2>{t("notFound")}</h2></div>;
  return <Editor initial={state.data} editId={id} editToken={token} editCode={state.code} />;
}
