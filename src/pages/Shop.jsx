import { useEffect, useRef, useState } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories, products } from '../data/products';
import ProductCard from '../components/product/ProductCard';

const priceRanges = [
  { value: 'under-10', label: 'Under $10', min: 0, max: 10 },
  { value: '10-to-20', label: '$10 to under $20', min: 10, max: 20 },
  { value: '20-to-30', label: '$20 to under $30', min: 20, max: 30 },
  { value: '30-and-up', label: '$30 and up', min: 30, max: Infinity },
];

const categoryFilterLabels = {
  Diapers: 'Diaper size',
  'Baby Wipes': 'Wipes per pack',
  'Baby Bath': 'Bath product type',
  'Baby Skincare': 'Skincare format',
  'Gift Sets': 'Gift set type',
};

const categoryOptions = Object.fromEntries(categories.map(category => [
  category,
  [...new Set(products.filter(product => product.category === category).map(product => product.filterOption))]
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true })),
]));

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'low', label: 'Price: Low to high' },
  { value: 'high', label: 'Price: High to low' },
];
const emptyFilters = { category: '', q: '', price: [], option: [], sort: 'featured' };

function MobileFilterGroup({ label, name, value, choices, onChange }) {
  const multiple = Array.isArray(value);
  const selected = multiple ? (value.length ? value.length + ' selected' : 'Any') : choices.find(choice => choice.value === value)?.label;
  return (
    <details className="mobile-filter-group">
      <summary>
        <span>{label}</span>
        <span className="flex min-w-0 items-center gap-2 text-right text-sm text-plum">
          <span>{selected}</span><ChevronDown className="shrink-0" size={17} aria-hidden="true" />
        </span>
      </summary>
      <fieldset className="grid gap-1 pb-3">
        <legend className="sr-only">{label}</legend>
        {choices.map(choice => (
          <label key={choice.value} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 hover:bg-white">
            <input className="accent-plum" type={multiple ? "checkbox" : "radio"} name={name} checked={multiple ? value.includes(choice.value) : value === choice.value} onChange={() => onChange(multiple ? toggleChoice(value, choice.value) : choice.value)} />
            {choice.label}
          </label>
        ))}
      </fieldset>
    </details>
  );
}

function MobileFilters({ count, applied, onApply }) {
  const dialog = useRef(null);
  const [draft, setDraft] = useState(applied);
  const options = Object.hasOwn(categoryOptions, draft.category) ? categoryOptions[draft.category] : [];

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = event => { if (event.matches) dialog.current?.close(); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  function open() {
    setDraft(applied);
    dialog.current.showModal();
  }

  function update(name, value) {
    setDraft(previous => ({ ...previous, ...(name === 'category' ? { option: [] } : {}), [name]: value }));
  }

  return (
    <div className="mobile-filter-bar md:hidden">
      <div className="flex items-center justify-between gap-3 px-5">
        <button type="button" className="flex min-h-14 items-center gap-2.5 text-left font-semibold text-plum" aria-haspopup="dialog" onClick={open}>
          <SlidersHorizontal size={19} aria-hidden="true" /> Filter and sort
        </button>
        <p className="shrink-0 text-sm font-semibold text-plum" role="status">{count}</p>
      </div>
      <dialog ref={dialog} className="mobile-filter-drawer" aria-labelledby="mobile-filter-title"
        onClick={event => { if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) dialog.current.close(); }}>
        <form className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto]" onSubmit={event => {
          event.preventDefault();
          onApply(draft);
          dialog.current.close();
        }}>
          <div className="flex items-center justify-between gap-2 border-b border-plum/15 px-5 py-2">
            <h2 id="mobile-filter-title" className="text-2xl">Filter and sort</h2>
            <button type="button" className="icon-button" aria-label="Close filters" autoFocus onClick={() => dialog.current.close()}><X size={21} /></button>
          </div>
          <div className="mobile-filter-body overflow-y-auto overscroll-contain px-5">
            <MobileFilterGroup label="Category" name="mobile-category" value={draft.category}
              choices={[{ value: '', label: 'All products' }, ...categories.map(category => ({ value: category, label: category }))]}
              onChange={value => update('category', value)} />
            {options.length > 0 && (
              <MobileFilterGroup label={categoryFilterLabels[draft.category]} name="mobile-option" value={draft.option}
                choices={options.map(option => ({ value: option, label: option }))}
                onChange={value => update('option', value)} />
            )}
            <MobileFilterGroup label="Price range" name="mobile-price" value={draft.price}
              choices={priceRanges} onChange={value => update('price', value)} />
            <label className="flex min-h-16 items-center justify-between gap-3 border-b border-plum/15 font-semibold">Sort by
              <select className="w-[57%] border-transparent bg-transparent px-2 text-sm font-medium" value={draft.sort} onChange={event => update('sort', event.target.value)}>
                {sortOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
            <label className="field py-4">Search
              <input type="search" placeholder="Search products" value={draft.q} onChange={event => update('q', event.target.value)} />
            </label>
          </div>
          <div className="mobile-filter-actions grid grid-cols-2 gap-2 border-t border-plum/15 bg-[#faf8f3] px-4 pt-4">
            <button type="button" className="min-h-11 text-sm font-semibold underline underline-offset-4" onClick={() => setDraft(emptyFilters)}>Remove all</button>
            <button className="btn" type="submit">Apply</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}

function toggleChoice(values, choice) {
  return values.includes(choice) ? values.filter(value => value !== choice) : [...values, choice];
}

function writeFilter(params, name, value) {
  params.delete(name);
  const values = Array.isArray(value) ? value : [value];
  values.filter(Boolean).forEach(entry => params.append(name, entry));
}

function DesktopFilters({ count, filters, query, sort, hasFilters, updateFilter, setSort, clear }) {
  const bar = useRef(null);
  const [open, setOpen] = useState('');

  useEffect(() => {
    if (!open) return;

    function closeOutside(event) {
      if (!bar.current?.contains(event.target)) setOpen('');
    }

    function closeOnEscape(event) {
      if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
      const trigger = bar.current?.querySelector('[aria-expanded="true"]');
      if (trigger?.getClientRects().length) trigger.focus();
      setOpen('');
    }

    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [open]);

  return (
    <div className="desktop-filter-bar" ref={bar}>
      <div className="flex flex-wrap items-center gap-x-1">
        <span className="mr-1 font-semibold">Filter</span>
        {filters.map(({ name, label, choices, selected }) => (
          <div className="relative" key={name}>
            <button type="button" className="desktop-filter-trigger" aria-expanded={open === name}
              aria-controls={'desktop-filter-' + name} onClick={() => setOpen(open === name ? '' : name)}>
              {label}{selected.length > 0 && <span className="rounded-full bg-white px-1.5 text-xs">{selected.length}</span>}
              <ChevronDown size={15} aria-hidden="true" />
            </button>
            <div id={'desktop-filter-' + name} className="desktop-filter-panel" hidden={open !== name}>
              {open === name && (
                <>
                  <div className="flex items-center justify-between gap-3 border-b border-plum/15 px-4 py-2">
                    <span className="text-sm" aria-live="polite">{selected.length} selected</span>
                    <button type="button" className="min-h-10 text-sm font-semibold underline underline-offset-4 disabled:opacity-40" disabled={!selected.length} onClick={() => updateFilter(name, [])}>Reset</button>
                  </div>
                  <fieldset className="grid gap-1 p-3">
                    <legend className="sr-only">{label}</legend>
                    {choices.map(({ value, label: choiceLabel, count: choiceCount }) => (
                      <label key={value} className="flex min-h-11 items-center gap-2.5 rounded-lg px-2 hover:bg-white/65">
                        <input type="checkbox" className="h-4 w-4 shrink-0 accent-plum" checked={selected.includes(value)}
                          onChange={() => updateFilter(name, toggleChoice(selected, value))} />
                        <span>{choiceLabel} <span className="text-plum/75">({choiceCount})</span></span>
                      </label>
                    ))}
                  </fieldset>
                </>
              )}
            </div>
          </div>
        ))}
        {hasFilters && <button type="button" className="min-h-11 rounded-full px-2 text-sm underline underline-offset-4" onClick={() => { clear(); setOpen(''); }}>Clear filters</button>}
      </div>
      <div className="desktop-filter-tools">
        <input className="desktop-filter-search" type="search" aria-label="Search products" placeholder="Search products" value={query} onFocus={() => setOpen('')}
          onChange={event => updateFilter('q', event.target.value, true)} />
        <label className="flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold">Sort by
          <select className="desktop-filter-sort" value={sort} onFocus={() => setOpen('')} onChange={event => setSort(event.target.value)}>
            {sortOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <p className="shrink-0 whitespace-nowrap text-sm font-semibold text-plum" role="status">{count}</p>
      </div>
    </div>
  );
}

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState('featured');
  const category = params.get('category') || '';
  const query = params.get('q') || '';
  const search = query.trim().toLowerCase();
  const prices = params.getAll('price');
  const ranges = priceRanges.filter(range => prices.includes(range.value));
  const options = Object.hasOwn(categoryOptions, category) ? categoryOptions[category] : [];
  const requestedOptions = params.getAll('option');
  const selectedOptions = options.filter(option => requestedOptions.includes(option));
  const matchesRange = (product, range) => product.price >= range.min && product.price < range.max;
  const matchesPrice = product => !ranges.length || ranges.some(range => matchesRange(product, range));
  const matchesOption = product => !selectedOptions.length || selectedOptions.includes(product.filterOption);
  const baseItems = products.filter(product => (
    (!category || product.category === category) &&
    [product.name, product.category, product.keywords].join(' ').toLowerCase().includes(search)
  ));
  const items = baseItems.filter(product => matchesPrice(product) && matchesOption(product));
  const filters = [{
    name: 'price',
    label: 'Price range',
    selected: ranges.map(range => range.value),
    choices: priceRanges.map(range => ({ ...range, count: baseItems.filter(product => matchesOption(product) && matchesRange(product, range)).length })),
  }];

  if (options.length) {
    filters.unshift({
      name: 'option',
      label: categoryFilterLabels[category],
      selected: selectedOptions,
      choices: options.map(option => ({ value: option, label: option, count: baseItems.filter(product => matchesPrice(product) && product.filterOption === option).length })),
    });
  }

  if (sort === 'low') items.sort((a, b) => a.price - b.price);
  if (sort === 'high') items.sort((a, b) => b.price - a.price);

  function updateFilter(name, value, replace = false) {
    const next = new URLSearchParams(params);
    writeFilter(next, name, value);
    if (name === 'category' && value !== category) next.delete('option');
    setParams(next, { replace });
  }

  const hasFilters = Boolean(category || query || ranges.length || selectedOptions.length);
  const title = category || (search ? 'Search results' : 'Shop baby care');
  const count = items.length + (items.length === 1 ? ' product' : ' products');

  function applyMobileFilters({ sort: nextSort, ...filters }) {
    const next = new URLSearchParams(params);
    Object.entries(filters).forEach(([name, value]) => writeFilter(next, name, value));
    setSort(nextSort);
    setParams(next);
  }

  return (
    <>
      <div className="bg-cream md:bg-sage">
        <div className="section space-y-4">
          <h1 className="text-center text-5xl sm:text-6xl md:text-left">{title}</h1>
          <nav className="flex flex-wrap items-center gap-2 pt-4 text-sm md:hidden" aria-label="Breadcrumb"><Link to="/" className="underline-offset-2 hover:underline">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-semibold">{title}</span></nav>
          <div className="hidden flex-wrap gap-2 md:flex" role="group" aria-label="Categories">
            {['', ...categories].map(label => (
              <button type="button" key={label} aria-pressed={label === category} className={label === category ? 'btn' : 'outline-btn bg-white/55'} onClick={() => updateFilter('category', label)}>{label || 'All products'}</button>
            ))}
          </div>
        </div>
      </div>
      <MobileFilters count={count} applied={{ category, q: query, price: ranges.map(range => range.value), option: selectedOptions, sort }} onApply={applyMobileFilters} />
      <section className="section max-md:pt-5">
        <DesktopFilters count={count} filters={filters} query={query} sort={sort} hasFilters={hasFilters} updateFilter={updateFilter} setSort={setSort} clear={() => setParams({})} />
        {items.length ? (
          <div className="product-grid reveal-grid grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {items.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="rounded-3xl bg-cream p-6">
            <h2 className="text-2xl">No products match your filters</h2>
            <p className="mt-2 text-sm text-plum">Try a different search or price range.</p>
            {hasFilters && <button type="button" className="outline-btn mt-4" onClick={() => setParams({})}>Clear filters</button>}
          </div>
        )}
      </section>
    </>
  );
}





