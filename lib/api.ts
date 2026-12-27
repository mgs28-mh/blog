import { getCategorySlugs } from "@/lib/categories";
export interface ContentfulSys {
  id: string;
}

export interface ContentfulAsset {
  sys: ContentfulSys;
  url: string;
  description?: string;
}

export interface ContentfulRichText {
  json: any;
  links?: {
    assets?: {
      block?: ContentfulAsset[];
    };
  };
}

export interface Article {
  sys: {
    id: string;
    /** Kapan entri terakhir diterbitkan di Contentful, termasuk saat diperbarui. */
    publishedAt?: string;
  };
  author: string;
  title: string;
  slug: string;
  excerpt: string;
  details: ContentfulRichText;
  date: string | null;
  image?: {
    url: string;
  } | null;
  featured: boolean;
  category?: string;
}

export interface ArticleCollection {
  items: Article[];
  total?: number;
  skip?: number;
  limit?: number;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  itemsPerPage: number;
}

export interface PaginatedArticles {
  articles: Article[];
  pagination: PaginationInfo;
}

export interface GraphQLResponse {
  errors: any;
  data?: {
    artikelPostCollection?: ArticleCollection;
  };
}

/** Batas item per query di Contentful. */
export const MAX_ITEMS = 1000;

// Set a variable that contains all the fields needed for articles when a fetch for
// content is performed
const ARTICLE_GRAPHQL_FIELDS = `
    sys {
      id
      publishedAt
    }
    title
    slug
    excerpt
    details {
      json
      links {
        assets {
          block {
            sys {
              id
            }
            url
            description
          }
        }
      }
    }
    date
    image {
      url
    }
    featured
    category
  `;

const ARTICLE_GRAPHQL_HOMEPAGE = `
    sys {
      id
      publishedAt
    }
    title
    slug
    excerpt
    date
    image {
      url
    }
    featured
    category
`;

async function fetchGraphQL(
  query: string,
  preview = false,
  variables: Record<string, unknown> = {}
): Promise<GraphQLResponse> {
  return fetch(
    `https://graphql.contentful.com/content/v1/spaces/${process.env.CONTENTFUL_SPACE_ID}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Switch the Bearer token depending on whether the fetch is supposed to retrieve live
        // Contentful content or draft content
        Authorization: `Bearer ${
          preview
            ? process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN
            : process.env.CONTENTFUL_ACCESS_TOKEN
        }`,
      },
      body: JSON.stringify({ query, variables }),
      // Associate all fetches for articles with an "articles" cache tag so content can
      // be revalidated or updated from Contentful on publish
      next: { tags: ["articles"] },
    }
  ).then((response) => response.json());
}

function extractArticleEntries(fetchResponse: GraphQLResponse): Article[] {
  return fetchResponse?.data?.artikelPostCollection?.items || [];
}

export async function getAllArticles(
  // For this demo set the default limit to always return 3 articles.
  limit = 6,
  // By default this function will return published content but will provide an option to
  // return draft content for reviewing articles before they are live
  isDraftMode = false
): Promise<Article[]> {
  const articles = await fetchGraphQL(
    `query {
          artikelPostCollection(where:{slug_exists: true}, order: date_DESC, limit: ${limit}, preview: ${
            isDraftMode ? "true" : "false"
          }) {
            items {
              ${ARTICLE_GRAPHQL_FIELDS}
            }
          }
        }`,
    isDraftMode
  );
  return extractArticleEntries(articles);
}

export async function getArticlesPreview(
  // For this demo set the default limit to always return 3 articles.
  limit = 6,
  // By default this function will return published content but will provide an option to
  // return draft content for reviewing articles before they are live
  isDraftMode = false
): Promise<Article[]> {
  const articles = await fetchGraphQL(
    `query {
          artikelPostCollection(where:{slug_exists: true}, order: date_DESC, limit: ${limit}, preview: ${
            isDraftMode ? "true" : "false"
          }) {
            items {
              ${ARTICLE_GRAPHQL_HOMEPAGE}
            }
          }
        }`,
    isDraftMode
  );
  return extractArticleEntries(articles);
}

export async function getArticle(
  slug: string,
  isDraftMode = false
): Promise<Article | undefined> {
  const query = `
    query ($slug: String!) {
      artikelPostCollection(where:{slug: $slug}, limit: 1, preview: ${
        isDraftMode ? "true" : "false"
      }) {
        items {
          ${ARTICLE_GRAPHQL_FIELDS}
        }
      }
    }`;

  const response = await fetchGraphQL(query, isDraftMode, { slug });
  return extractArticleEntries(response)[0];
}

export async function getAllArticleSitemap(
  limit = MAX_ITEMS,
  isDraftMode = false
): Promise<Article[]> {
  try {
    const query = `query {
      artikelPostCollection(
        where: {slug_exists: true}, 
        order: date_DESC, 
        limit: ${limit},
        preview: ${isDraftMode ? "true" : "false"}
      ) {
        items {
          sys {
            id
            publishedAt
          }
          slug
          date
          featured
        }
      }
    }`;

    const response = await fetchGraphQL(query, isDraftMode);

    if (response.errors) {
      return [];
    }

    const items = response?.data?.artikelPostCollection?.items || [];

    return items.map(item => ({
      sys: { id: item.sys?.id || '', publishedAt: item.sys?.publishedAt },
      slug: item.slug || '',
      date: item.date || new Date().toISOString(),
      featured: item.featured || false,
      author: '',
      title: '',
      excerpt: '',
      details: { json: {} },
      image: { url: '' },
      category: ''
    }));
    
  } catch {
    return [];
  }
}

async function fetchArticlePage(
  where: Record<string, unknown>,
  page: number,
  itemsPerPage: number
): Promise<PaginatedArticles> {
  const query = `
    query ($where: ArtikelPostFilter, $limit: Int, $skip: Int) {
      artikelPostCollection(
        where: $where,
        order: [date_DESC, sys_id_DESC],
        limit: $limit,
        skip: $skip
      ) {
        total
        items {
          ${ARTICLE_GRAPHQL_HOMEPAGE}
        }
      }
    }`;

  const response = await fetchGraphQL(query, false, {
    where: { slug_exists: true, ...where },
    limit: itemsPerPage,
    skip: (page - 1) * itemsPerPage,
  });

  // Tanpa ini, kegagalan Contentful tampil sebagai "belum ada artikel".
  if (response.errors || !response.data?.artikelPostCollection) {
    throw new Error(`Contentful: ${JSON.stringify(response.errors)}`);
  }

  const collection = response.data.artikelPostCollection;
  const totalItems = collection.total || 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return {
    articles: collection.items,
    pagination: {
      currentPage: page,
      totalPages,
      totalItems,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
      itemsPerPage,
    },
  };
}

/** Artikel terbaru dengan pagination. Tanpa `category`, semua kategori ikut. */
export async function getArticlePage(
  category: string | undefined,
  page = 1,
  itemsPerPage = 6
): Promise<PaginatedArticles> {
  return fetchArticlePage(
    category ? { category_in: getCategorySlugs(category) } : {},
    page,
    itemsPerPage
  );
}

export async function searchArticles(
  keyword: string,
  limit = 30
): Promise<PaginatedArticles> {
  return fetchArticlePage(
    { OR: [{ title_contains: keyword }, { excerpt_contains: keyword }] },
    1,
    limit
  );
}
