import type { NextApiRequest, NextApiResponse } from 'next';
import { mockAccounts, mockEdges } from '@/data/mockAccounts';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    res.status(200).json({ nodes: mockAccounts, edges: mockEdges });
  } else {
    res.status(405).end();
  }
}
