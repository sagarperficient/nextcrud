// components/Card.tsx

import React from "react";

type CardProps = {
  image?: string;
  title: string;
  description: string;
  link?: string;
};

export default function Card({ image, title, description, link }: CardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-md mx-auto border border-gray-200">
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <h2 className="text-lg font-semibold mb-2">{title}</h2>
        <p className="text-gray-600 mb-4">{description}</p>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Learn More
          </a>
        )}
      </div>
    </div>
  );
}
