export function getAlternateLinks(path) {
    return {
        alternates: {
            languages: {
                en: `/en${path}`,
                ar: `/ar${path}`,
            },
        },
    };
}
