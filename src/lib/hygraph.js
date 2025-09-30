import { Graffle } from 'graffle'

const hygraphClient = Graffle
  .create()
  .transport({ url: process.env.HYGRAPH_ENDPOINT })

export const QUERIES = {
  postsByAuthor: hygraphClient.gql`
    query PostsByAuthor($name: String!) {
      posts(where: {createdBy: {name: $name}}) {
        slug
        title
      }
    }
  `,
  postBySlug: hygraphClient.gql`
    query PostBySlug($slug: String!) {
      post(where: {slug: $slug}) {
        title
        summary
        content {
          raw
          html
        }
        createdBy {
          name
        }
      }
    }
  `,
  posts: hygraphClient.gql`
    query Posts($cursor: String) {
      postsConnection(orderBy: publishedAt_DESC, first: 3, after: $cursor) {
        posts: edges {
          cursor
          post: node {
            slug
            summary
            title
            thumbnail {
              altText
              url
            }
            content {
              html
            }
          }
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  `,
  aboutPage: hygraphClient.gql`
    query AboutPage {
      page(where: {slug: "about"}) {
        content {
          html
          raw
        }
        title
        summary
      }
    }
  `
}