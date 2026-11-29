import { resolvers as helloResolvers } from "./hello.resolver.js";
import { resolvers as bookResolvers } from "./book.resolver.js";
import { resolvers as authorResolvers } from "./author.resolver.js";
import { resolvers as authResolvers } from "./auth.resolver.js";

const resolvers = {
  Query: {
    ...bookResolvers.Query,
    ...helloResolvers.Query,
    ...authorResolvers.Query,
    ...authResolvers.Query,
  },
  Mutation: {
    ...bookResolvers.Mutation,
    ...helloResolvers.Mutation,
    ...authorResolvers.Mutation,
  },
};

export { resolvers };
