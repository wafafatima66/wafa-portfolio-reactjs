import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { FaArrowLeft } from "react-icons/fa6";
import { apiGet, unwrap } from "../utils/api";
import { formatDate } from "./Blog";

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [state, setState] = useState("loading"); // loading | ready | missing | error

  useEffect(() => {
    const controller = new AbortController();
    setState("loading");
    apiGet(`/posts/${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then((json) => {
        const data = unwrap(json);
        setPost(data);
        setState(data ? "ready" : "missing");
      })
      .catch((e) => {
        if (e.name === "AbortError") return;
        setState(e.status === 404 ? "missing" : "error");
      });
    return () => controller.abort();
  }, [slug]);

  const back = (
    <Link to="/blog" className="mb-10 inline-flex items-center gap-2 text-sm text-[var(--h-muted)] transition-colors hover:text-[var(--h-ink)]">
      <FaArrowLeft className="text-xs" /> All posts
    </Link>
  );

  if (state === "loading") return <div>{back}<p className="py-16 text-[var(--h-muted)]">Loading...</p></div>;

  if (state !== "ready") {
    return (
      <div>
        {back}
        <h1 className="f-thin text-4xl">{state === "missing" ? "Post not found" : "Could not load this post"}</h1>
        <p className="mt-4 text-[var(--h-muted)]">
          {state === "missing" ? "It may have been moved or unpublished." : "Please try again in a moment."}
        </p>
      </div>
    );
  }

  const cover = post.cover_image || post.cover_image_url || post.image;
  const body = post.content || post.body || "";

  return (
    <article>
      {back}

      <div className="gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:items-end">
        <p className="label mb-4 md:mb-3">{formatDate(post.published_at || post.created_at)}</p>
        <h1 className="f-thin text-[clamp(2.4rem,5.6vw,4.8rem)] leading-[1]">{post.title}</h1>
      </div>

      {cover && (
        <div className="mt-12 overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(31,33,33,0.1)]">
          <img src={cover} alt={post.title} className="h-auto w-full" />
        </div>
      )}

      <div className="mt-12 gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr]">
        <div />
        <div
          className="max-w-[68ch] text-[1.1rem] leading-[1.8] text-[var(--h-ink)]/85
            [&_a]:text-[#d9480f] [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-[#ff5a1f] [&_blockquote]:pl-5 [&_blockquote]:text-[var(--h-muted)]
            [&_code]:rounded [&_code]:bg-[#f4f3f0] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.9em] [&_h2]:f-thin [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:text-3xl
            [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-medium [&_img]:my-8 [&_img]:rounded-2xl [&_li]:mb-2 [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6
            [&_p]:mb-5 [&_pre]:my-6 [&_pre]:overflow-x-auto [&_pre]:rounded-2xl [&_pre]:bg-[#1f2121] [&_pre]:p-5 [&_pre]:text-[0.85rem] [&_pre]:text-white/85
            [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6"
        >
          <ReactMarkdown>{body}</ReactMarkdown>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;
