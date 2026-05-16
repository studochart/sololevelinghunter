import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'src/data/quests.json');
    const fileData = fs.readFileSync(filePath, 'utf8');
    const quests = JSON.parse(fileData);
    return NextResponse.json(quests);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch quests' }, { status: 500 });
  }
}
