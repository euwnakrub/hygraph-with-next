import { Graffle } from "graffle";

const hygraphClient = Graffle.create().transport({
  url: process.env.HYGRAPH_ENDPOINT,
});

export const QUERIES = {
  aboutPage: hygraphClient.gql(`
    query AboutPage {
      page(where: {slug: "about"}) {
        title
        content {
          raw
        }
      }
    }
  `),
  posts: hygraphClient.gql(`
    query Posts($cursor: String) {
      postsConnection(
        first: 4
        orderBy: publishedAt_DESC
        after: $cursor
      ) {
        pageInfo {
          endCursor
          hasNextPage
        }
        posts: edges {
          post: node {
            slug
            summary
            title
            thumbnail {
              url
            }
          }
        }
      }
    }
  `),
  postBySlug: hygraphClient.gql(`
    query PostBySlug($slug: String!) {
      post(where: {slug: $slug}) {
        title
        summary
        content {
          raw
        }
        createdBy {
          name
        }
      }
    }
  `),
  // String! with ! means must not be null
  postsByAuthor: hygraphClient.gql(`
    query PostsByAuthor($name: String!) {
      posts(where: {createdBy: {name: $name}}) {
        slug
        title
      }
    }
    `),
};
