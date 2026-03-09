-- CreateTable
CREATE TABLE "compradores" (
    "id" SERIAL NOT NULL,
    "comprador" TEXT NOT NULL,
    "carro" TEXT NOT NULL,
    "cor" TEXT NOT NULL,
    "pagamento" TEXT NOT NULL,
    "valor" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "compradores_pkey" PRIMARY KEY ("id")
);
