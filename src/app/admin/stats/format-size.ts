export function formatSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    let i = Math.max(0, Math.floor(Math.log(bytes) / Math.log(k)));
    let size = parseFloat((bytes / Math.pow(k, i)).toFixed(2));
    if (size >= k && i < sizes.length - 1) {
        i += 1;
        size = parseFloat((bytes / Math.pow(k, i)).toFixed(2));
    }
    return size + ' ' + sizes[i];
}
