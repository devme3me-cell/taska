import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("submissions")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ submissions: data || [] });
  } catch (error) {
    console.error("Error fetching submissions:", error);
    return NextResponse.json({ error: "Failed to fetch submissions" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("POST /api/submissions called");
    const body = await request.json();
    console.log("Request body:", {
      username: body.username,
      mission_id: body.mission_id,
      mission_title: body.mission_title,
      mission_type: body.mission_type,
      photos_count: body.photos_count,
      week: body.week,
      year: body.year,
    });

    const {
      username,
      mission_id,
      mission_title,
      mission_type,
      photos,
      photos_count,
      week,
      year,
    } = body;

    const insertData = {
      username,
      mission_id,
      mission_title,
      mission_type,
      photos: photos || [],
      photos_count: photos_count || 0,
      week,
      year,
    };

    console.log("Inserting submission...");
    const { data, error } = await supabase
      .from("submissions")
      .insert([insertData])
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      throw error;
    }

    console.log("Submission created successfully:", data?.id);
    return NextResponse.json({ submission: data });
  } catch (error) {
    console.error("Error creating submission:", error);
    return NextResponse.json({
      error: "Failed to create submission",
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 });
  }
}
