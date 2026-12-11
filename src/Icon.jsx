const paths = {
  arrow: 'M5 12h14m-6-6 6 6-6 6', external: 'M6 18 18 6M6 6h12v12',
  home: 'm3 10 9-7 9 7v10H3V10Zm6 10v-7h6v7',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 8 0 0 1 16 0v2',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  terminal: 'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',
  network: 'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16',
  chart: 'M3 3v18h18M7 16v-4m5 4V7m5 9v-6',
  file: 'M14 2H4v20h16V8l-6-6Zm0 0v6h6M8 12h8m-8 4h6',
  briefcase: 'M3 7h18v14H3zM8 7V3h8v4M3 12c6 3 12 3 18 0M10 13h4',
  mail: 'M3 5h18v14H3zM3 5l9 8 9-8',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  pin: 'M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0ZM14 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  menu: 'M4 6h16M4 12h16M4 18h16', close: 'm6 6 12 12M6 18 18 6', check: 'm5 12 4 4L19 6',
};
export default function Icon({ name = 'arrow', size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] || paths.arrow}/></svg>;
}
