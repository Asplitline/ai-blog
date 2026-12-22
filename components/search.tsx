'use client';

import { topicForPath } from '@/lib/topics';
import { usePathname } from 'next/navigation';
import { useDocsSearch } from 'fumadocs-core/search/client';
import { staticClient } from 'fumadocs-core/search/client/orama-static';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';

export default function StaticSearchDialog(props: SharedProps) {
  const path = usePathname();
  const scope = path.replace(/\/$/, '') === '/topics' ? 'all' : topicForPath(path)?.id;
  const from = scope ? `/api/topic-search/${scope}` : '/api/search';
  return <ScopedSearch key={from} from={from} {...props} />;
}

function ScopedSearch({ from, ...props }: SharedProps & { from: string }) {
  const { search, setSearch, query } = useDocsSearch({
    client: staticClient({ from }),
  });

  return (
    <SearchDialog
      search={search}
      onSearchChange={setSearch}
      isLoading={query.isLoading}
      {...props}
    >
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList items={query.data !== 'empty' ? query.data : null} />
      </SearchDialogContent>
    </SearchDialog>
  );
}
