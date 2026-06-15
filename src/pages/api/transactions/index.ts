import type { NextApiRequest, NextApiResponse } from 'next';
import { mockTransactions } from '@/data/mockTransactions';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const { status, riskLevel, page = 1, limit = 10 } = req.query;
    let filtered = [...mockTransactions];

    if (status) {
      filtered = filtered.filter(t => t.status === status);
    }

    const start = (Number(page) - 1) * Number(limit);
    const end = start + Number(limit);
    
    res.status(200).json({
      data: filtered.slice(start, end),
      total: filtered.length,
      page: Number(page)
    });
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
