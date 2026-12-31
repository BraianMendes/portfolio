export function CollectionTopics({ topics }: { topics: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-blue-300">
      {topics.map((topic) => (
        <li key={topic} className="first:font-semibold">
          {topic}
        </li>
      ))}
    </ul>
  );
}
