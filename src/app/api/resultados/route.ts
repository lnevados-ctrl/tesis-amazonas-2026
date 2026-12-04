import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const zona = typeof body?.zona === "string" ? body.zona.trim() : "No especificada";
    const entidad = typeof body?.entidad === "string" ? body.entidad.trim() : "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Por favor ingresa un correo electrónico válido." },
        { status: 400 }
      );
    }

    const record = {
      email,
      zona,
      entidad,
      registeredAt: new Date().toISOString(),
    };

    // En entorno local guarda en data/subscribers.json; en Vercel serverless continúa sin fallar
    try {
      const dataDir = path.join(process.cwd(), "data");
      const filePath = path.join(dataDir, "subscribers.json");
      await fs.mkdir(dataDir, { recursive: true });
      let existing: unknown[] = [];
      try {
        const raw = await fs.readFile(filePath, "utf-8");
        existing = JSON.parse(raw);
      } catch {
        existing = [];
      }
      existing.push(record);
      await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
    } catch {
      // Read-only filesystem en producción serverless: el registro queda en logs de Vercel
      console.log("[RESULTADOS_SUBSCRIBER]", JSON.stringify(record));
    }

    return NextResponse.json({
      ok: true,
      message:
        "¡Registro confirmado! Te enviaremos el Informe Ejecutivo de Resultados al culminar la tesis.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "No se pudo procesar tu solicitud. Intenta nuevamente." },
      { status: 500 }
    );
  }
}
