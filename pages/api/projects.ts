import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Return mock projects
  const projects = [
    {
      id: 'project_001',
      name: 'Papiatma Main',
      url: 'https://papiatma-7203f-default-rtdb.firebaseio.com',
      apiKey: '***',
      active: true,
    },
  ];

  res.status(200).json({
    projects,
    activeProject: projects[0],
  });
}
