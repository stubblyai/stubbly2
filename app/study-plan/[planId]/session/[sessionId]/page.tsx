"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import SessionPage from "@/components/sessions/SessionPage";

export default function SessionRoute() {
  const params = useParams();
  const planId = params.planId as string;
  const sessionId = params.sessionId as string;

  return <SessionPage planId={planId} sessionId={sessionId} />;
}
