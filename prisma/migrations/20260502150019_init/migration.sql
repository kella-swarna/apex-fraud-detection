-- CreateTable
CREATE TABLE "Transaction" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "customerId" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "amount" REAL NOT NULL,
    "receiverAccount" TEXT NOT NULL,
    "receiverBank" TEXT NOT NULL,
    "channel" TEXT NOT NULL,
    "timestamp" DATETIME NOT NULL,
    "behavioralScore" REAL NOT NULL,
    "networkScore" REAL NOT NULL,
    "compositeRisk" REAL NOT NULL,
    "status" TEXT NOT NULL,
    "typology" TEXT NOT NULL,
    "flagReasons" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Alert" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "transactionId" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "amount" REAL NOT NULL,
    "riskScore" REAL NOT NULL,
    "riskLevel" TEXT NOT NULL,
    "timestamp" DATETIME NOT NULL,
    "tag" TEXT NOT NULL,
    CONSTRAINT "Alert_transactionId_fkey" FOREIGN KEY ("transactionId") REFERENCES "Transaction" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CaseAction" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "transactionId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "analystId" TEXT NOT NULL,
    "timestamp" DATETIME NOT NULL,
    "note" TEXT NOT NULL,
    CONSTRAINT "CaseAction_transactionId_fkey" FOREIGN KEY ("transactionId") REFERENCES "Transaction" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AccountNode" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "label" TEXT NOT NULL,
    "riskLevel" TEXT NOT NULL,
    "transactionCount" INTEGER NOT NULL,
    "totalVolume" REAL NOT NULL,
    "daysActive" INTEGER NOT NULL,
    "linkedFlaggedCount" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "GraphEdge" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "source" TEXT NOT NULL,
    "target" TEXT NOT NULL,
    "amount" REAL NOT NULL,
    "timestamp" DATETIME NOT NULL,
    "animated" BOOLEAN NOT NULL
);
