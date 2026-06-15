import type { NextApiRequest, NextApiResponse } from 'next';
import { mockTransactions } from '@/data/mockTransactions';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const transaction = mockTransactions.find(t => t.id === id);

  if (!transaction) {
    return res.status(404).json({ message: 'Transaction not found' });
  }

  if (req.method === 'GET') {
    res.status(200).json(transaction);
  } else if (req.method === 'PATCH') {
    const { status } = req.body;
    // In a real app, we'd update the DB here.
    res.status(200).json({ ...transaction, status });
  } else {
    res.status(405).end();
  }
}
