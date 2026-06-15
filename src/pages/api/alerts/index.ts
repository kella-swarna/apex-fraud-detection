import type { NextApiRequest, NextApiResponse } from 'next';
import { mockAlerts } from '@/data/mockAlerts';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const sorted = [...mockAlerts].sort((a, b) => b.riskScore - a.riskScore);
    res.status(200).json(sorted);
  } else {
    res.status(405).end();
  }
}
