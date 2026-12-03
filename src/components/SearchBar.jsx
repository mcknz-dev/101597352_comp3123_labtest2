import { useEffect, useRef, useState } from 'react';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

// Search input with a debounced RxJS observable: typing pauses for 500 ms
// before the parent is asked to search, so we never fire a request per keystroke.
export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState('');
  const searchSubject = useRef(null);

  useEffect(() => {
    const subject = new Subject();
    searchSubject.current = subject;
    const subscription = subject
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe((value) => {
        const trimmed = value.trim();
        if (trimmed.length >= 2) onSearch(trimmed);
      });
    return () => {
      subscription.unsubscribe();
      subject.complete();
    };
    // onSearch is stable (useCallback in App) - subscribe once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    searchSubject.current?.next(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim().length >= 2) onSearch(query.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search a city... (e.g. Toronto, London, Tokyo)"
        aria-label="Search for a city"
        disabled={loading}
      />
      <button type="submit" disabled={loading || query.trim().length < 2}>
        {loading ? 'Loading...' : 'Search'}
      </button>
    </form>
  );
}
