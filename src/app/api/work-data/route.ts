import { NextResponse } from "next/server";
import { workData } from "@/data/work-data";

export const GET = async () => {
  return NextResponse.json({ workData });
};
