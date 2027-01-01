import styles from "./ui.module.css";

export function CollectionTopics({ topics }: { topics: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {topics.map((topic) => (
        <li
          key={topic}
          className={`${styles.tag} max-w-full break-words px-1.5 py-0.5 text-xs`}
        >
          {topic}
        </li>
      ))}
    </ul>
  );
}
