import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { type, data } = await request.json();
    let fileName = '';

    if (type === 'config') fileName = 'system-config.json';
    else if (type === 'quests') fileName = 'quests.json';
    else return NextResponse.json({ error: 'Invalid update type' }, { status: 400 });

    const filePath = path.join(process.cwd(), 'src/data', fileName);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update data' }, { status: 500 });
  }
}
