import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from './Input';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
  className?: string;
}

export function SearchBar({ 
  placeholder = 'Cari...', 
  value = '', 
  onChange, 
  onClear,
  className 
}: SearchBarProps) {
  const [searchValue, setSearchValue] = useState(value);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchValue(newValue);
    onChange?.(newValue);
  };
  
  const handleClear = () => {
    setSearchValue('');
    onChange?.('');
    onClear?.();
  };
  
  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      <Input
        placeholder={placeholder}
        value={searchValue}
        onChange={handleChange}
        className="pl-10 pr-10"
      />
      {searchValue && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      )}
    </div>
  );
}