export function createLinkFinder<File>(
  notes: { file: File; name: string; aliases: string[] }[],
): (name: string, source: File) => File | undefined {
  const filesByName = new Map<string, File>();
  const names: [string, File][] = [
    ...notes.map(({ name, file }): [string, File] => [name, file]),
    ...notes.flatMap(({ aliases, file }) => aliases.map((alias): [string, File] => [alias, file])),
  ];

  for (const [name, file] of names) {
    const key = name.toLowerCase();

    if (!filesByName.has(key)) filesByName.set(key, file);
  }

  return (name, source) => {
    const file = filesByName.get(name.toLowerCase());

    return file === source ? undefined : file;
  };
}
