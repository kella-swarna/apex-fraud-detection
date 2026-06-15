import { PrismaClient } from '@prisma/client';
import { mockTransactions } from '../src/data/mockTransactions';
import { mockAlerts } from '../src/data/mockAlerts';
import { mockAccounts, mockEdges } from '../src/data/mockAccounts';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Database...');

  // 1. Transactions
  for (const txn of mockTransactions) {
    await prisma.transaction.upsert({
      where: { id: txn.id },
      update: {},
      create: {
        id: txn.id,
        customerId: txn.customerId,
        customerName: txn.customerName,
        amount: txn.amount,
        receiverAccount: txn.receiverAccount,
        receiverBank: txn.receiverBank,
        channel: txn.channel,
        timestamp: new Date(txn.timestamp),
        behavioralScore: txn.behavioralScore,
        networkScore: txn.networkScore,
        compositeRisk: txn.compositeRisk,
        status: txn.status,
        typology: txn.typology,
        flagReasons: JSON.stringify(txn.flagReasons),
        sessionId: txn.sessionId,
      },
    });
  }

  // 2. Alerts
  for (const alert of mockAlerts) {
    await prisma.alert.upsert({
      where: { id: alert.id },
      update: {},
      create: {
        id: alert.id,
        transactionId: alert.transactionId,
        customerId: alert.customerId,
        amount: alert.amount,
        riskScore: alert.riskScore,
        riskLevel: alert.riskLevel,
        timestamp: new Date(alert.timestamp),
        tag: alert.tag,
      },
    });
  }

  // 3. Accounts
  for (const account of mockAccounts) {
    await prisma.accountNode.upsert({
      where: { id: account.id },
      update: {},
      create: {
        id: account.id,
        label: account.label,
        riskLevel: account.riskLevel,
        transactionCount: account.transactionCount,
        totalVolume: account.totalVolume,
        daysActive: account.daysActive,
        linkedFlaggedCount: account.linkedFlaggedCount,
      },
    });
  }

  // 4. Edges
  for (const edge of mockEdges) {
    await prisma.graphEdge.upsert({
      where: { id: edge.id },
      update: {},
      create: {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        amount: edge.amount,
        timestamp: new Date(edge.timestamp),
        animated: edge.animated || false,
      },
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
