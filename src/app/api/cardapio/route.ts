import { cardapio } from "@/lib/cardapio";
import { NextResponse } from "next/server";

export function GET() {
    return NextResponse.json({ itens: cardapio });
}