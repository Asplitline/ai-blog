// Match existing URLs so older links and annotation keys remain valid.
export const topics = [
  {
    id: 'nsh',
    title: 'NSH',
    description: '从真实开发场景出发，保留 Native Shell 的提问、追问与回答原文。',
    prefix: '/nsh/',
  },
  {
    id: 'weekly',
    title: '学习周报',
    description: '按周追踪 Agent 工程项目、工具更新与实践，整理下一周的学习计划。',
    prefix: '/posts/agent-engineering-weekly-',
  },
  {
    id: 'reading',
    title: '优质文章收藏',
    description: '收录值得反复阅读的外部文章，保留原文出处、核心观点与实践思考。',
    prefix: '/posts/reading-',
  },
];

export type Topic = (typeof topics)[number];

export function topicForPath(path: string) {
  const url = path.replace(/\/$/, '');
  return topics.find(({ id, prefix }) => url === `/topics/${id}` || url.startsWith(prefix));
}
