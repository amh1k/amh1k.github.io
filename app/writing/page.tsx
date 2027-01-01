import type { Metadata } from "next";
import { Figure } from "@/components/figure";
import { WorkDrawing, drawingLabel } from "@/components/work-drawing";
import { posts } from "@/lib/portfolio-data";

export const metadata: Metadata = { title: "writing" };

export default function WritingPage() {
  return (
    <>
      <h1>Writing</h1>
      <ul className="posts">
        {posts.map((post) => (
          <li key={post.url}>
            <div>
              <p>
                <time dateTime={post.date}>{post.date}</time>
              </p>
              <p className="post-title">
                <a href={post.url}>{post.title}</a>
              </p>
              <p>~ on {post.venue}</p>
              <p>{post.summary}</p>
            </div>
            <Figure number={7} caption={`${drawingLabel(post.drawing)}.`}>
              <WorkDrawing name={post.drawing} />
            </Figure>
          </li>
        ))}
      </ul>
      <p className="comment">more when I write it.</p>
    </>
  );
}
