import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(req){
  const {name,email,password} = await req.json();
  const hash = await bcrypt.hash(password,10);
  const user = await prisma.user.create({data:{name,email,password:hash}});
  return NextResponse.json(user);
}