export default function ArticleBody({ content }: { content: string }) {
  return (
    <div
      className="prose-article"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}
