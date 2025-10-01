import { Graffle } from 'graffle'

const hygraphClient = Graffle
  .create()
  .transport({ url: process.env.HYGRAPH_ENDPOINT })

export const QUERIES = {
  posts: hygraphClient.gql`
    query Posts {
      posts(orderBy: publishedAt_DESC) {
        slug
        summary
        title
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