import React from 'react';

interface BulletListProps {
  items: string[];
}

const BulletList: React.FC<BulletListProps> = ({ items }) => (
  <ul className="list-disc pl-5 space-y-1 mb-3 marker:text-blue-500 dark:marker:text-blue-400 print:marker:text-black">
    {items.map((item, idx) => (
      <li key={idx} dangerouslySetInnerHTML={{__html: item}} />
    ))}
  </ul>
);

export default BulletList;