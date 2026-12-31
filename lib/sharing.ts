export type SharePage = {
  path: string;
  title: string;
  url: string;
};

// Encode each value separately so a title can never change the target URL.
export function shareLinks({ title, url }: SharePage) {
  const link = encodeURIComponent(url);
  const text = encodeURIComponent(title);

  return [
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${link}`,
    },
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${text}%0A${link}`,
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?text=${text}&url=${link}`,
    },
  ];
}
