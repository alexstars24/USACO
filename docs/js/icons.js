const paths={
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2a16 16 0 0 0 0 20 16 16 0 0 0 0-20Z',
  menu:'M3 5h18M3 12h18M3 19h18', close:'m5 5 14 14M5 19 19 5',
  arrow:'M3 12h17m-7-7 7 7-7 7', back:'M21 12H4m7-7-7 7 7 7',
  moon:'M20 15.5A9 9 0 018.5 4 9 9 0 1020 15.5Z',
  sun:'M17 12a5 5 0 11-10 0 5 5 0 0110 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4m11.2-11.2L19 5',
  check:'m4 12 5 5L20 6', play:'M6 4v16l13-8Z',stop:'M5 5h14v14H5Z',
  external:'M13 3h8v8M21 3 10 14m0-10H4v16h16v-6',
  more:'M5 12h.1M12 12h.1M19 12h.1',
};
export const icon=(name,size=17)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name==='more'?3:1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
