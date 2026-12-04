import { useAuthor } from '../hooks/useUser';
import './AuthorBadge.scss';

function AuthorBadge({ authorId }: { authorId: number }) {
  const author = useAuthor(authorId);

  if (author.isPending) {
    return <span className="author-badge author-badge--muted">Автор: завантаження...</span>;
  }

  if (author.isError) {
    return (
      <span className="author-badge author-badge--muted">
        Автора не вдалося завантажити.{' '}
        <button type="button" className="author-badge__retry" onClick={() => author.refetch()}>
          Повторити
        </button>
      </span>
    );
  }

  return (
    <span className="author-badge">
      <img className="author-badge__avatar" src={author.data.imageUrl} alt="" width={28} height={28} />
      Автор: {author.data.displayName}
    </span>
  );
}

export default AuthorBadge;
