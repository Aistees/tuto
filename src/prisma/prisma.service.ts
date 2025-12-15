// src/prisma/prisma.service.ts

import 'dotenv/config';
import { OnModuleInit, Injectable } from '@nestjs/common';
import { PrismaClient } from '../../prisma/generated/prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    // 1. Configure the connection
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      console.error('❌ DATABASE_URL is undefined! Check your .env file.');
    } else {
      console.log('✅ Connected to:', connectionString);
    }
    // 2. Create the Pool and Adapter
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
    const pool = new Pool({ connectionString });

    const adapter = new PrismaPg(pool);

    // 3. CRITICAL: Pass the adapter to the parent constructor

    super({ adapter } as any);
  }

  async onModuleInit() {
    await this.$connect();
  }
}
