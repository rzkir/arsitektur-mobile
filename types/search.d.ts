interface SearchInputProps {
  searchQuery: string;
  onSearch: (text: string) => void;
  onClear: () => void;
  isDark: boolean;
  showSearch: boolean;
}
