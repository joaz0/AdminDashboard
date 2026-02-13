import { PrismaClient } from '@prisma/client';

// Instância única do Prisma Client (Singleton)
const prisma = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

// Conecta ao banco na inicialização
prisma.$connect()
    .then(() => console.log('✅ Database connected'))
    .catch((error) => console.error('❌ Database connection failed:', error));

export default prisma;
