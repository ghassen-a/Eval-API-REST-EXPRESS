// Configuration unique de Prisma Client                                                                                                                                                
// Cette instance est utilisée dans toute l'application pour garantir une seule connexion                                                                                               

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;