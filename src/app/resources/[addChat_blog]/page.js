import React from "react";
import Blog from "@/app/components/blogs_items/blog/page";

// Only the paths generateStaticParams lists exist; anything else is a 404 (static export).
export const dynamicParams = false;

export async function generateStaticParams() {
  const addChat_blog = [
    "blog",


  ];
  return addChat_blog.map((addChat_blog) => ({ addChat_blog }));
}

export default async function AddChatBlogPage({ params }) {
  const resolvedParams = await Promise.resolve(params);
  const { addChat_blog } = resolvedParams;

  const featureComponents = {
    "blog": <Blog />,

  };

  const Component = featureComponents[addChat_blog];
  if (!Component) return <h1>Feature not found</h1>;

  return Component;
}
