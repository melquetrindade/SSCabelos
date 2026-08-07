const dotenv = require("dotenv");
dotenv.config();

const { PrismaClient } = require("@prisma/client");
const { PrismaNeon } = require("@prisma/adapter-neon");

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const adminEmail = "mtsystemssscabelos123@gmail.com";

  const administradorExistente = await prisma.administrador.findUnique({
    where: {
      email: adminEmail,
    },
  });

  if (administradorExistente) {
    console.log("Seed já executada anteriormente.");
    return;
  }

  await prisma.barbearia.create({
    data: {
      nome: "SS Sónia Santos",
      endereco: "Panamirim/RN, Emaus, Rua Aeroporto de Congonhas 81",
      imgURL: "https://res.cloudinary.com/pf0xry3q/image/upload/v1786136280/logo_marca_lala_msvbkc.jpg",
      administradores: {
        create: {
          nome: "SS Sónia Santos",
          email: adminEmail,
          role: "OWNER"
        },
      },
    },
  });

  console.log("✅ Seed executada com sucesso!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
